const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT_DIR = __dirname;
const DEFAULT_PORT = Number(process.env.PORT || 4174);
const MAX_PORT_ATTEMPTS = 10;
const HOST = process.env.HOST || "0.0.0.0";
const API_BASE = "https://api.football-data.org/v4";
const CACHE_TTL_MS = 30_000;
const LIVE_STATUSES = new Set(["IN_PLAY", "PAUSED", "EXTRA_TIME", "PENALTY_SHOOTOUT", "LIVE"]);
const RESULT_STATUSES = new Set(["FINISHED", "AWARDED"]);
const UPCOMING_STATUSES = new Set(["SCHEDULED", "TIMED"]);
const GROUP_RANK = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").reduce((map, letter, index) => {
  map[`GROUP_${letter}`] = index;
  return map;
}, {});

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml"
};

const venueCities = {
  "Atlanta Stadium": "Atlanta",
  "BC Place Vancouver": "Vancouver",
  "Boston Stadium": "Boston",
  "Dallas Stadium": "Dallas",
  "Estadio Guadalajara": "Guadalajara",
  "Estadio Monterrey": "Monterrey",
  "Houston Stadium": "Houston",
  "Kansas City Stadium": "Kansas City",
  "Los Angeles Stadium": "Los Angeles",
  "Mexico City Stadium": "Mexico City",
  "Miami Stadium": "Miami",
  "New York New Jersey Stadium": "New York New Jersey",
  "Philadelphia Stadium": "Philadelphia",
  "San Francisco Bay Area Stadium": "San Francisco Bay Area",
  "Seattle Stadium": "Seattle",
  "Toronto Stadium": "Toronto"
};

const teamDisplayNames = {
  Algeria: "Cezayir",
  Argentina: "Arjantin",
  Australia: "Avustralya",
  Austria: "Avusturya",
  Belgium: "Belcika",
  "Bosnia and Herzegovina": "Bosna Hersek",
  "Bosnia-Herzegovina": "Bosna Hersek",
  Brazil: "Brezilya",
  Canada: "Kanada",
  "Cape Verde": "Cape Verde",
  "Cape Verde Islands": "Cape Verde",
  Colombia: "Kolombiya",
  "Congo DR": "Kongo DC",
  Croatia: "Hirvatistan",
  Curacao: "Curacao",
  "Curaçao": "Curacao",
  "CuraÃ§ao": "Curacao",
  Czechia: "Cekya",
  Ecuador: "Ekvador",
  Egypt: "Misir",
  England: "Ingiltere",
  France: "Fransa",
  Germany: "Almanya",
  Ghana: "Gana",
  Haiti: "Haiti",
  Iran: "Iran",
  "IR Iran": "Iran",
  Iraq: "Irak",
  "Ivory Coast": "Fildisi Sahili",
  "Cote d'Ivoire": "Fildisi Sahili",
  Japan: "Japonya",
  Jordan: "Urdun",
  "Korea Republic": "Guney Kore",
  "South Korea": "Guney Kore",
  Mexico: "Meksika",
  Morocco: "Fas",
  Netherlands: "Hollanda",
  "New Zealand": "Yeni Zelanda",
  Norway: "Norvec",
  Paraguay: "Paraguay",
  Portugal: "Portekiz",
  Qatar: "Katar",
  "Saudi Arabia": "Suudi Arabistan",
  Scotland: "Iskocya",
  Senegal: "Senegal",
  Spain: "Ispanya",
  "South Africa": "Guney Afrika",
  Sweden: "Isvec",
  Switzerland: "Isvicre",
  Tunisia: "Tunus",
  Turkey: "Turkiye",
  Uruguay: "Uruguay",
  "United States": "ABD",
  USA: "ABD",
  Uzbekistan: "Ozbekistan"
};

const teamFlagCodes = {
  ABD: "us",
  Almanya: "de",
  Arjantin: "ar",
  Avustralya: "au",
  Avusturya: "at",
  Belcika: "be",
  "Bosna Hersek": "ba",
  Brezilya: "br",
  "Cape Verde": "cv",
  Cekya: "cz",
  Cezayir: "dz",
  Curacao: "cw",
  Ekvador: "ec",
  Fas: "ma",
  "Fildisi Sahili": "ci",
  Fransa: "fr",
  Gana: "gh",
  Haiti: "ht",
  Hirvatistan: "hr",
  Hollanda: "nl",
  Ingiltere: "gb-eng",
  Irak: "iq",
  Iran: "ir",
  Ispanya: "es",
  Iskocya: "gb-sct",
  Isvec: "se",
  Isvicre: "ch",
  Japonya: "jp",
  Kanada: "ca",
  Katar: "qa",
  Kolombiya: "co",
  "Kongo DC": "cd",
  Meksika: "mx",
  Misir: "eg",
  Norvec: "no",
  Ozbekistan: "uz",
  Panama: "pa",
  Paraguay: "py",
  Portekiz: "pt",
  Senegal: "sn",
  "Suudi Arabistan": "sa",
  Tunus: "tn",
  Turkiye: "tr",
  Urdun: "jo",
  Uruguay: "uy",
  "Guney Afrika": "za",
  "Guney Kore": "kr",
  "Yeni Zelanda": "nz"
};

let cache = {
  expiresAt: 0,
  payload: null
};

loadEnvFile(path.join(ROOT_DIR, ".env"));

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return;
  }

  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const equalsIndex = trimmed.indexOf("=");

    if (equalsIndex === -1) {
      continue;
    }

    const key = trimmed.slice(0, equalsIndex).trim();
    const rawValue = trimmed.slice(equalsIndex + 1).trim();
    const value = rawValue.replace(/^['"]|['"]$/g, "");

    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(payload));
}

function serveStaticFile(requestPath, response) {
  const normalizedPath = requestPath === "/" ? "/index.html" : requestPath;
  const filePath = path.normalize(path.join(ROOT_DIR, normalizedPath));

  if (!filePath.startsWith(ROOT_DIR)) {
    sendJson(response, 403, { error: "Yasak yol." });
    return;
  }

  fs.readFile(filePath, (error, fileBuffer) => {
    if (error) {
      if (error.code === "ENOENT") {
        sendJson(response, 404, { error: "Dosya bulunamadi." });
        return;
      }

      sendJson(response, 500, { error: "Dosya okunamadi." });
      return;
    }

    const contentType = contentTypes[path.extname(filePath)] || "application/octet-stream";
    response.writeHead(200, { "Content-Type": contentType });
    response.end(fileBuffer);
  });
}

function translateTeamName(name) {
  return teamDisplayNames[name] || name;
}

function resolveFlagCode(name) {
  const translated = translateTeamName(name);
  return teamFlagCodes[translated] || null;
}

function formatStage(groupValue, stageValue) {
  if (groupValue && groupValue.startsWith("GROUP_")) {
    return `${groupValue.replace("GROUP_", "")} Grubu`;
  }

  const stageMap = {
    FINAL: "Final",
    THIRD_PLACE: "Ucunculuk Maci",
    SEMI_FINALS: "Yari Final",
    QUARTER_FINALS: "Ceyrek Final",
    LAST_16: "Son 16",
    LAST_32: "Son 32",
    GROUP_STAGE: "Grup Asamasi"
  };

  return stageMap[stageValue] || "Mac";
}

function formatLastUpdated(dateValue) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Europe/Istanbul"
  }).format(new Date(dateValue));
}

function getMatchScore(match) {
  const scoreNodes = [
    match.score && match.score.fullTime,
    match.score && match.score.regularTime,
    match.score && match.score.halfTime
  ].filter(Boolean);

  for (const node of scoreNodes) {
    if (typeof node.home === "number" && typeof node.away === "number") {
      return { home: node.home, away: node.away };
    }
  }

  const lastGoal = Array.isArray(match.goals) && match.goals.length ? match.goals[match.goals.length - 1] : null;

  if (lastGoal && lastGoal.score) {
    return {
      home: lastGoal.score.home || 0,
      away: lastGoal.score.away || 0
    };
  }

  return { home: 0, away: 0 };
}

function collectEventMoments(match) {
  const buckets = [match.goals, match.bookings, match.substitutions, match.penalties];
  return buckets
    .flatMap((bucket) => (Array.isArray(bucket) ? bucket : []))
    .filter((item) => typeof item.minute === "number")
    .map((item) => ({
      minute: item.minute,
      injuryTime: typeof item.injuryTime === "number" ? item.injuryTime : null
    }));
}

function formatMinute(moment) {
  if (!moment) {
    return null;
  }

  return moment.injuryTime ? `${moment.minute}+${moment.injuryTime}` : `${moment.minute}`;
}

function deriveLiveState(match) {
  const latestMoment = collectEventMoments(match).sort((left, right) => {
    if (left.minute !== right.minute) {
      return right.minute - left.minute;
    }

    return (right.injuryTime || 0) - (left.injuryTime || 0);
  })[0];

  if (match.status === "PAUSED") {
    return "Devre arasi";
  }

  if (match.status === "EXTRA_TIME") {
    return latestMoment ? `Uzatma ${formatMinute(latestMoment)}'` : "Uzatma";
  }

  if (match.status === "PENALTY_SHOOTOUT") {
    return "Penaltilar";
  }

  if (latestMoment) {
    return `${formatMinute(latestMoment)}'`;
  }

  return "Canli";
}

function buildNote(match, statusLabel) {
  if (LIVE_STATUSES.has(match.status)) {
    return `Canli durum: ${statusLabel}`;
  }

  if (RESULT_STATUSES.has(match.status)) {
    return null;
  }

  return "Canli veri ile guncellenen fikstur.";
}

function mapMatch(match) {
  const score = getMatchScore(match);
  const homeName = translateTeamName(match.homeTeam && match.homeTeam.name ? match.homeTeam.name : "Ev Sahibi");
  const awayName = translateTeamName(match.awayTeam && match.awayTeam.name ? match.awayTeam.name : "Konuk");
  const liveState = LIVE_STATUSES.has(match.status) ? deriveLiveState(match) : null;

  return {
    stage: formatStage(match.group, match.stage),
    date: match.utcDate,
    venue: match.venue || "Stadyum bilgisi bekleniyor",
    city: venueCities[match.venue] || null,
    homeTeam: homeName,
    awayTeam: awayName,
    homeFlagCode: resolveFlagCode(homeName),
    awayFlagCode: resolveFlagCode(awayName),
    homeScore: score.home,
    awayScore: score.away,
    liveState,
    note: buildNote(match, liveState)
  };
}

function createStandingTeam(teamName) {
  return {
    team: teamName,
    flagCode: resolveFlagCode(teamName),
    played: 0,
    won: 0,
    draw: 0,
    lost: 0,
    gf: 0,
    ga: 0,
    points: 0,
    form: []
  };
}

function sortStandingTeams(left, right) {
  if (right.points !== left.points) {
    return right.points - left.points;
  }

  const rightGoalDiff = right.gf - right.ga;
  const leftGoalDiff = left.gf - left.ga;

  if (rightGoalDiff !== leftGoalDiff) {
    return rightGoalDiff - leftGoalDiff;
  }

  if (right.gf !== left.gf) {
    return right.gf - left.gf;
  }

  return left.team.localeCompare(right.team, "tr");
}

function deriveGroupStandings(rawMatches) {
  const groups = new Map();

  for (const match of rawMatches) {
    if (!match.group || !match.group.startsWith("GROUP_")) {
      continue;
    }

    if (!groups.has(match.group)) {
      groups.set(match.group, new Map());
    }

    const groupTeams = groups.get(match.group);
    const homeName = translateTeamName(match.homeTeam && match.homeTeam.name ? match.homeTeam.name : "Ev Sahibi");
    const awayName = translateTeamName(match.awayTeam && match.awayTeam.name ? match.awayTeam.name : "Konuk");

    if (!groupTeams.has(homeName)) {
      groupTeams.set(homeName, createStandingTeam(homeName));
    }

    if (!groupTeams.has(awayName)) {
      groupTeams.set(awayName, createStandingTeam(awayName));
    }

    if (!RESULT_STATUSES.has(match.status)) {
      continue;
    }

    const score = getMatchScore(match);
    const home = groupTeams.get(homeName);
    const away = groupTeams.get(awayName);

    home.played += 1;
    away.played += 1;
    home.gf += score.home;
    home.ga += score.away;
    away.gf += score.away;
    away.ga += score.home;

    if (score.home > score.away) {
      home.won += 1;
      away.lost += 1;
      home.points += 3;
      home.form.push("W");
      away.form.push("L");
    } else if (score.home < score.away) {
      away.won += 1;
      home.lost += 1;
      away.points += 3;
      home.form.push("L");
      away.form.push("W");
    } else {
      home.draw += 1;
      away.draw += 1;
      home.points += 1;
      away.points += 1;
      home.form.push("D");
      away.form.push("D");
    }
  }

  return [...groups.entries()]
    .sort((left, right) => (GROUP_RANK[left[0]] ?? 99) - (GROUP_RANK[right[0]] ?? 99))
    .map(([groupKey, teamMap]) => ({
      group: formatStage(groupKey, "GROUP_STAGE"),
      teams: [...teamMap.values()]
        .map((team) => ({ ...team, form: team.form.slice(-5) }))
        .sort(sortStandingTeams)
    }));
}

async function fetchFromFootballData(resourcePath, headers = {}) {
  const token = process.env.FOOTBALL_DATA_API_KEY;

  if (!token) {
    throw new Error("FOOTBALL_DATA_API_KEY tanimli degil.");
  }

  const response = await fetch(`${API_BASE}${resourcePath}`, {
    headers: {
      "X-Auth-Token": token,
      ...headers
    }
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`football-data.org hatasi (${response.status}): ${body}`);
  }

  return response.json();
}

async function buildLivePayload() {
  const matchesPayload = await fetchFromFootballData("/competitions/WC/matches?season=2026", {
    "X-Unfold-Goals": "true",
    "X-Unfold-Bookings": "true",
    "X-Unfold-Subs": "true"
  });

  const rawMatches = matchesPayload.matches || [];
  const matches = rawMatches.map(mapMatch);

  const liveMatches = rawMatches
    .filter((match) => LIVE_STATUSES.has(match.status))
    .map(mapMatch)
    .sort((left, right) => new Date(right.date) - new Date(left.date));

  const results = rawMatches
    .filter((match) => RESULT_STATUSES.has(match.status))
    .map(mapMatch)
    .sort((left, right) => new Date(right.date) - new Date(left.date));

  const upcoming = rawMatches
    .filter((match) => UPCOMING_STATUSES.has(match.status))
    .map(mapMatch)
    .sort((left, right) => new Date(left.date) - new Date(right.date));

  if (!matches.length) {
    throw new Error("Canli veri kaynagindan Dunya Kupasi maclari donmedi.");
  }

  return {
    competition: "FIFA Dunya Kupasi 2026",
    lastUpdated: formatLastUpdated(new Date().toISOString()),
    sourceMode: "live",
    liveMatches,
    results,
    upcoming,
    standings: deriveGroupStandings(rawMatches)
  };
}

async function handleWorldCupApi(response) {
  if (cache.payload && Date.now() < cache.expiresAt) {
    sendJson(response, 200, cache.payload);
    return;
  }

  try {
    const payload = await buildLivePayload();
    cache = {
      expiresAt: Date.now() + CACHE_TTL_MS,
      payload
    };
    sendJson(response, 200, payload);
  } catch (error) {
    sendJson(response, 503, {
      error: error.message,
      hint: "FOOTBALL_DATA_API_KEY degerini .env dosyasina ekleyin."
    });
  }
}

const server = http.createServer(async (request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);

  if (requestUrl.pathname === "/api/world-cup") {
    await handleWorldCupApi(response);
    return;
  }

  serveStaticFile(requestUrl.pathname, response);
});

function listenWithFallback(startPort, attemptsLeft) {
  server
    .once("error", (error) => {
      if (error.code === "EADDRINUSE" && attemptsLeft > 0) {
        const nextPort = startPort + 1;
        console.warn(`Port ${startPort} kullanimda. ${nextPort} deneniyor...`);
        listenWithFallback(nextPort, attemptsLeft - 1);
        return;
      }

      throw error;
    })
    .listen(startPort, HOST, () => {
      const displayHost = HOST === "0.0.0.0" ? "localhost" : HOST;
      console.log(`World Cup merkezi hazir: http://${displayHost}:${startPort}`);
    });
}

listenWithFallback(DEFAULT_PORT, MAX_PORT_ATTEMPTS);
