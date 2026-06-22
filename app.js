const VISIBLE_MATCHES = 4;
const REFRESH_INTERVAL_MS = 60_000;

const fallbackWorldCupData = {
  competition: "FIFA Dunya Kupasi 2026",
  lastUpdated: "18 Haziran 2026 snapshot",
  sourceMode: "snapshot",
  liveMatches: [],
  results: [
    {
      stage: "A Grubu",
      date: "2026-06-11T13:00:00",
      displayDate: "11 Haz 2026",
      venue: "Mexico City Stadium",
      city: "Mexico City",
      homeTeam: "Meksika",
      awayTeam: "Guney Afrika",
      homeScore: 2,
      awayScore: 0,
      note: "Ev sahibi, acilis macinda oyunu erken kopardi."
    },
    {
      stage: "A Grubu",
      date: "2026-06-11T20:00:00",
      displayDate: "11 Haz 2026",
      venue: "Estadio Guadalajara",
      city: "Guadalajara",
      homeTeam: "Guney Kore",
      awayTeam: "Cekya",
      homeScore: 2,
      awayScore: 1,
      note: "Guney Kore ilk macini bir gol farkla kazandi."
    },
    {
      stage: "B Grubu",
      date: "2026-06-12T15:00:00",
      displayDate: "12 Haz 2026",
      venue: "Toronto Stadium",
      city: "Toronto",
      homeTeam: "Kanada",
      awayTeam: "Bosna Hersek",
      homeScore: 1,
      awayScore: 1,
      note: "B Grubu, iki dengeli beraberlikle basladi."
    },
    {
      stage: "B Grubu",
      date: "2026-06-12T21:00:00",
      displayDate: "12 Haz 2026",
      venue: "San Francisco Bay Area Stadium",
      city: "San Francisco Bay Area",
      homeTeam: "Katar",
      awayTeam: "Isvicre",
      homeScore: 1,
      awayScore: 1,
      note: "Isvicre ile Katar birbirine ustunluk kuramadi."
    },
    {
      stage: "C Grubu",
      date: "2026-06-13T15:00:00",
      displayDate: "13 Haz 2026",
      venue: "Boston Stadium",
      city: "Boston",
      homeTeam: "Haiti",
      awayTeam: "Iskocya",
      homeScore: 0,
      awayScore: 1,
      note: "Iskocya savunma disiplinini koruyup uc puani aldi."
    },
    {
      stage: "C Grubu",
      date: "2026-06-13T21:00:00",
      displayDate: "13 Haz 2026",
      venue: "New York New Jersey Stadium",
      city: "New York New Jersey",
      homeTeam: "Brezilya",
      awayTeam: "Fas",
      homeScore: 1,
      awayScore: 1,
      note: "Grubun favorileri ilk randevuda yenisemedi."
    },
    {
      stage: "D Grubu",
      date: "2026-06-12T21:30:00",
      displayDate: "12 Haz 2026",
      venue: "Los Angeles Stadium",
      city: "Los Angeles",
      homeTeam: "ABD",
      awayTeam: "Paraguay",
      homeScore: 4,
      awayScore: 1,
      note: "ABD hizli baslayip farki erkenden acti."
    },
    {
      stage: "D Grubu",
      date: "2026-06-13T18:00:00",
      displayDate: "13 Haz 2026",
      venue: "BC Place Vancouver",
      city: "Vancouver",
      homeTeam: "Avustralya",
      awayTeam: "Turkiye",
      homeScore: 2,
      awayScore: 0,
      note: "Avustralya gecis oyununda daha etkiliydi."
    },
    {
      stage: "E Grubu",
      date: "2026-06-14T12:00:00",
      displayDate: "14 Haz 2026",
      venue: "Houston Stadium",
      city: "Houston",
      homeTeam: "Almanya",
      awayTeam: "Curacao",
      homeScore: 7,
      awayScore: 1,
      note: "Almanya turnuvanin en gollu acilisini yapti."
    },
    {
      stage: "E Grubu",
      date: "2026-06-14T18:00:00",
      displayDate: "14 Haz 2026",
      venue: "Philadelphia Stadium",
      city: "Philadelphia",
      homeTeam: "Fildisi Sahili",
      awayTeam: "Ekvador",
      homeScore: 1,
      awayScore: 0,
      note: "Tek gol, dengeli macin kaderini belirledi."
    },
    {
      stage: "F Grubu",
      date: "2026-06-14T18:00:00",
      displayDate: "14 Haz 2026",
      venue: "Dallas Stadium",
      city: "Dallas",
      homeTeam: "Hollanda",
      awayTeam: "Japonya",
      homeScore: 2,
      awayScore: 2,
      note: "Iki ekip de acik oyunda skor uretmeyi basardi."
    },
    {
      stage: "F Grubu",
      date: "2026-06-14T21:00:00",
      displayDate: "14 Haz 2026",
      venue: "Estadio Monterrey",
      city: "Monterrey",
      homeTeam: "Isvec",
      awayTeam: "Tunus",
      homeScore: 5,
      awayScore: 1,
      note: "Isvec, grubun ilk haftasinda liderlige firladi."
    },
    {
      stage: "G Grubu",
      date: "2026-06-15T12:00:00",
      displayDate: "15 Haz 2026",
      venue: "Seattle Stadium",
      city: "Seattle",
      homeTeam: "Belcika",
      awayTeam: "Misir",
      homeScore: 1,
      awayScore: 1,
      note: "Belcika son bolumde beraberligi kurtarabildi."
    },
    {
      stage: "G Grubu",
      date: "2026-06-15T18:00:00",
      displayDate: "15 Haz 2026",
      venue: "Los Angeles Stadium",
      city: "Los Angeles",
      homeTeam: "Iran",
      awayTeam: "Yeni Zelanda",
      homeScore: 2,
      awayScore: 2,
      note: "Yeni Zelanda surpriz bir puan cikardi."
    },
    {
      stage: "H Grubu",
      date: "2026-06-15T15:00:00",
      displayDate: "15 Haz 2026",
      venue: "Atlanta Stadium",
      city: "Atlanta",
      homeTeam: "Ispanya",
      awayTeam: "Cape Verde",
      homeScore: 0,
      awayScore: 0,
      note: "Ispanya topa sahip oldu ama kilidi acamadi."
    },
    {
      stage: "H Grubu",
      date: "2026-06-15T21:00:00",
      displayDate: "15 Haz 2026",
      venue: "Miami Stadium",
      city: "Miami",
      homeTeam: "Suudi Arabistan",
      awayTeam: "Uruguay",
      homeScore: 1,
      awayScore: 1,
      note: "Uruguay beklenen ustunlugu kuramadi."
    },
    {
      stage: "I Grubu",
      date: "2026-06-16T15:00:00",
      displayDate: "16 Haz 2026",
      venue: "New York New Jersey Stadium",
      city: "New York New Jersey",
      homeTeam: "Fransa",
      awayTeam: "Senegal",
      homeScore: 3,
      awayScore: 1,
      note: "Fransa bireysel kalite farkiyla acilisi kazandi."
    },
    {
      stage: "I Grubu",
      date: "2026-06-16T21:00:00",
      displayDate: "16 Haz 2026",
      venue: "Boston Stadium",
      city: "Boston",
      homeTeam: "Irak",
      awayTeam: "Norvec",
      homeScore: 1,
      awayScore: 4,
      note: "Norvec hucumda cok net bir baslangic yapti."
    },
    {
      stage: "J Grubu",
      date: "2026-06-16T18:00:00",
      displayDate: "16 Haz 2026",
      venue: "Kansas City Stadium",
      city: "Kansas City",
      homeTeam: "Arjantin",
      awayTeam: "Cezayir",
      homeScore: 3,
      awayScore: 0,
      note: "Arjantin kontrolu tamamen elinde tuttu."
    },
    {
      stage: "J Grubu",
      date: "2026-06-16T21:00:00",
      displayDate: "16 Haz 2026",
      venue: "San Francisco Bay Area Stadium",
      city: "San Francisco Bay Area",
      homeTeam: "Avusturya",
      awayTeam: "Urdun",
      homeScore: 3,
      awayScore: 1,
      note: "Avusturya ikinci yari temposuyla farka gitti."
    },
    {
      stage: "K Grubu",
      date: "2026-06-17T15:00:00",
      displayDate: "17 Haz 2026",
      venue: "Houston Stadium",
      city: "Houston",
      homeTeam: "Portekiz",
      awayTeam: "Kongo DC",
      homeScore: 1,
      awayScore: 1,
      note: "Portekiz beklediginden daha sert bir direnc buldu."
    },
    {
      stage: "K Grubu",
      date: "2026-06-17T21:00:00",
      displayDate: "17 Haz 2026",
      venue: "Mexico City Stadium",
      city: "Mexico City",
      homeTeam: "Ozbekistan",
      awayTeam: "Kolombiya",
      homeScore: 1,
      awayScore: 3,
      note: "Kolombiya ikinci yari cevabiyla acilisi kazandi."
    },
    {
      stage: "L Grubu",
      date: "2026-06-17T18:00:00",
      displayDate: "17 Haz 2026",
      venue: "Toronto Stadium",
      city: "Toronto",
      homeTeam: "Gana",
      awayTeam: "Panama",
      homeScore: 1,
      awayScore: 0,
      note: "Gana uzatmalarda buldugu golle kritik galibiyete ulasti."
    },
    {
      stage: "L Grubu",
      date: "2026-06-17T21:00:00",
      displayDate: "17 Haz 2026",
      venue: "Dallas Stadium",
      city: "Dallas",
      homeTeam: "Ingiltere",
      awayTeam: "Hirvatistan",
      homeScore: 4,
      awayScore: 2,
      note: "Ingiltere tempolu bir mac sonunda liderligi aldi."
    }
  ],
  upcoming: [
    {
      stage: "A Grubu",
      date: "2026-06-18T12:00:00-04:00",
      displayDate: "18 Haz 2026",
      venue: "Atlanta Stadium",
      city: "Atlanta",
      homeTeam: "Cekya",
      awayTeam: "Guney Afrika",
      note: "Iki ekip de ilk puanlarini almak icin sahada olacak."
    },
    {
      stage: "B Grubu",
      date: "2026-06-18T12:00:00-07:00",
      displayDate: "18 Haz 2026",
      venue: "Los Angeles Stadium",
      city: "Los Angeles",
      homeTeam: "Isvicre",
      awayTeam: "Bosna Hersek",
      note: "B Grubu'nda dengeleri bozabilecek ikinci mac."
    },
    {
      stage: "B Grubu",
      date: "2026-06-18T15:00:00-07:00",
      displayDate: "18 Haz 2026",
      venue: "BC Place Vancouver",
      city: "Vancouver",
      homeTeam: "Kanada",
      awayTeam: "Katar",
      note: "Ev sahibi Kanada, grupta ilk galibiyetini ariyor."
    },
    {
      stage: "A Grubu",
      date: "2026-06-18T19:00:00-06:00",
      displayDate: "18 Haz 2026",
      venue: "Estadio Guadalajara",
      city: "Guadalajara",
      homeTeam: "Meksika",
      awayTeam: "Guney Kore",
      featured: true,
      note: "Gun sonunda liderlik yarisi icin en belirleyici randevu."
    },
    {
      stage: "C Grubu",
      date: "2026-06-19T20:30:00-04:00",
      displayDate: "19 Haz 2026",
      venue: "Philadelphia Stadium",
      city: "Philadelphia",
      homeTeam: "Brezilya",
      awayTeam: "Haiti",
      note: "Brezilya, acilis beraberliginin ardindan cevap vermek istiyor."
    },
    {
      stage: "C Grubu",
      date: "2026-06-19T18:00:00-04:00",
      displayDate: "19 Haz 2026",
      venue: "Boston Stadium",
      city: "Boston",
      homeTeam: "Iskocya",
      awayTeam: "Fas",
      note: "Ilk haftayi puanla gecen iki ekip karsi karsiya."
    },
    {
      stage: "D Grubu",
      date: "2026-06-19T20:00:00-07:00",
      displayDate: "19 Haz 2026",
      venue: "San Francisco Bay Area Stadium",
      city: "San Francisco Bay Area",
      homeTeam: "Turkiye",
      awayTeam: "Paraguay",
      note: "Ilk yenilgilerin ardindan telafi baskisi yuksek."
    },
    {
      stage: "D Grubu",
      date: "2026-06-19T12:00:00-07:00",
      displayDate: "19 Haz 2026",
      venue: "Seattle Stadium",
      city: "Seattle",
      homeTeam: "ABD",
      awayTeam: "Avustralya",
      note: "D Grubu liderligi icin dogrudan zirve maci."
    },
    {
      stage: "E Grubu",
      date: "2026-06-20T16:00:00-04:00",
      displayDate: "20 Haz 2026",
      venue: "Toronto Stadium",
      city: "Toronto",
      homeTeam: "Almanya",
      awayTeam: "Fildisi Sahili",
      note: "Iki galip ekip, erken eleme biletinin pesinde."
    },
    {
      stage: "E Grubu",
      date: "2026-06-20T19:00:00-05:00",
      displayDate: "20 Haz 2026",
      venue: "Kansas City Stadium",
      city: "Kansas City",
      homeTeam: "Ekvador",
      awayTeam: "Curacao",
      note: "Ilk puan icin baskili bir hayatta kalma eslesmesi."
    },
    {
      stage: "F Grubu",
      date: "2026-06-20T12:00:00-05:00",
      displayDate: "20 Haz 2026",
      venue: "Houston Stadium",
      city: "Houston",
      homeTeam: "Hollanda",
      awayTeam: "Isvec",
      note: "F Grubu'nda haftanin en guclu kapismalarindan biri."
    },
    {
      stage: "F Grubu",
      date: "2026-06-20T22:00:00-06:00",
      displayDate: "20 Haz 2026",
      venue: "Estadio Monterrey",
      city: "Monterrey",
      homeTeam: "Tunus",
      awayTeam: "Japonya",
      note: "Tunus kaybi telafi etmek, Japonya ust siraya tutunmak istiyor."
    }
  ],
  standings: [
    {
      group: "A Grubu",
      teams: [
        { team: "Meksika", played: 1, won: 1, draw: 0, lost: 0, gf: 2, ga: 0, points: 3, form: ["W"] },
        { team: "Guney Kore", played: 1, won: 1, draw: 0, lost: 0, gf: 2, ga: 1, points: 3, form: ["W"] },
        { team: "Cekya", played: 1, won: 0, draw: 0, lost: 1, gf: 1, ga: 2, points: 0, form: ["L"] },
        { team: "Guney Afrika", played: 1, won: 0, draw: 0, lost: 1, gf: 0, ga: 2, points: 0, form: ["L"] }
      ]
    },
    {
      group: "B Grubu",
      teams: [
        { team: "Isvicre", played: 1, won: 0, draw: 1, lost: 0, gf: 1, ga: 1, points: 1, form: ["D"] },
        { team: "Kanada", played: 1, won: 0, draw: 1, lost: 0, gf: 1, ga: 1, points: 1, form: ["D"] },
        { team: "Katar", played: 1, won: 0, draw: 1, lost: 0, gf: 1, ga: 1, points: 1, form: ["D"] },
        { team: "Bosna Hersek", played: 1, won: 0, draw: 1, lost: 0, gf: 1, ga: 1, points: 1, form: ["D"] }
      ]
    },
    {
      group: "C Grubu",
      teams: [
        { team: "Iskocya", played: 1, won: 1, draw: 0, lost: 0, gf: 1, ga: 0, points: 3, form: ["W"] },
        { team: "Fas", played: 1, won: 0, draw: 1, lost: 0, gf: 1, ga: 1, points: 1, form: ["D"] },
        { team: "Brezilya", played: 1, won: 0, draw: 1, lost: 0, gf: 1, ga: 1, points: 1, form: ["D"] },
        { team: "Haiti", played: 1, won: 0, draw: 0, lost: 1, gf: 0, ga: 1, points: 0, form: ["L"] }
      ]
    },
    {
      group: "D Grubu",
      teams: [
        { team: "ABD", played: 1, won: 1, draw: 0, lost: 0, gf: 4, ga: 1, points: 3, form: ["W"] },
        { team: "Avustralya", played: 1, won: 1, draw: 0, lost: 0, gf: 2, ga: 0, points: 3, form: ["W"] },
        { team: "Turkiye", played: 1, won: 0, draw: 0, lost: 1, gf: 0, ga: 2, points: 0, form: ["L"] },
        { team: "Paraguay", played: 1, won: 0, draw: 0, lost: 1, gf: 1, ga: 4, points: 0, form: ["L"] }
      ]
    },
    {
      group: "E Grubu",
      teams: [
        { team: "Almanya", played: 1, won: 1, draw: 0, lost: 0, gf: 7, ga: 1, points: 3, form: ["W"] },
        { team: "Fildisi Sahili", played: 1, won: 1, draw: 0, lost: 0, gf: 1, ga: 0, points: 3, form: ["W"] },
        { team: "Ekvador", played: 1, won: 0, draw: 0, lost: 1, gf: 0, ga: 1, points: 0, form: ["L"] },
        { team: "Curacao", played: 1, won: 0, draw: 0, lost: 1, gf: 1, ga: 7, points: 0, form: ["L"] }
      ]
    },
    {
      group: "F Grubu",
      teams: [
        { team: "Isvec", played: 1, won: 1, draw: 0, lost: 0, gf: 5, ga: 1, points: 3, form: ["W"] },
        { team: "Japonya", played: 1, won: 0, draw: 1, lost: 0, gf: 2, ga: 2, points: 1, form: ["D"] },
        { team: "Hollanda", played: 1, won: 0, draw: 1, lost: 0, gf: 2, ga: 2, points: 1, form: ["D"] },
        { team: "Tunus", played: 1, won: 0, draw: 0, lost: 1, gf: 1, ga: 5, points: 0, form: ["L"] }
      ]
    },
    {
      group: "G Grubu",
      teams: [
        { team: "Yeni Zelanda", played: 1, won: 0, draw: 1, lost: 0, gf: 2, ga: 2, points: 1, form: ["D"] },
        { team: "Iran", played: 1, won: 0, draw: 1, lost: 0, gf: 2, ga: 2, points: 1, form: ["D"] },
        { team: "Belcika", played: 1, won: 0, draw: 1, lost: 0, gf: 1, ga: 1, points: 1, form: ["D"] },
        { team: "Misir", played: 1, won: 0, draw: 1, lost: 0, gf: 1, ga: 1, points: 1, form: ["D"] }
      ]
    },
    {
      group: "H Grubu",
      teams: [
        { team: "Uruguay", played: 1, won: 0, draw: 1, lost: 0, gf: 1, ga: 1, points: 1, form: ["D"] },
        { team: "Suudi Arabistan", played: 1, won: 0, draw: 1, lost: 0, gf: 1, ga: 1, points: 1, form: ["D"] },
        { team: "Ispanya", played: 1, won: 0, draw: 1, lost: 0, gf: 0, ga: 0, points: 1, form: ["D"] },
        { team: "Cape Verde", played: 1, won: 0, draw: 1, lost: 0, gf: 0, ga: 0, points: 1, form: ["D"] }
      ]
    },
    {
      group: "I Grubu",
      teams: [
        { team: "Norvec", played: 1, won: 1, draw: 0, lost: 0, gf: 4, ga: 1, points: 3, form: ["W"] },
        { team: "Fransa", played: 1, won: 1, draw: 0, lost: 0, gf: 3, ga: 1, points: 3, form: ["W"] },
        { team: "Senegal", played: 1, won: 0, draw: 0, lost: 1, gf: 1, ga: 3, points: 0, form: ["L"] },
        { team: "Irak", played: 1, won: 0, draw: 0, lost: 1, gf: 1, ga: 4, points: 0, form: ["L"] }
      ]
    },
    {
      group: "J Grubu",
      teams: [
        { team: "Arjantin", played: 1, won: 1, draw: 0, lost: 0, gf: 3, ga: 0, points: 3, form: ["W"] },
        { team: "Avusturya", played: 1, won: 1, draw: 0, lost: 0, gf: 3, ga: 1, points: 3, form: ["W"] },
        { team: "Urdun", played: 1, won: 0, draw: 0, lost: 1, gf: 1, ga: 3, points: 0, form: ["L"] },
        { team: "Cezayir", played: 1, won: 0, draw: 0, lost: 1, gf: 0, ga: 3, points: 0, form: ["L"] }
      ]
    },
    {
      group: "K Grubu",
      teams: [
        { team: "Kolombiya", played: 1, won: 1, draw: 0, lost: 0, gf: 3, ga: 1, points: 3, form: ["W"] },
        { team: "Kongo DC", played: 1, won: 0, draw: 1, lost: 0, gf: 1, ga: 1, points: 1, form: ["D"] },
        { team: "Portekiz", played: 1, won: 0, draw: 1, lost: 0, gf: 1, ga: 1, points: 1, form: ["D"] },
        { team: "Ozbekistan", played: 1, won: 0, draw: 0, lost: 1, gf: 1, ga: 3, points: 0, form: ["L"] }
      ]
    },
    {
      group: "L Grubu",
      teams: [
        { team: "Ingiltere", played: 1, won: 1, draw: 0, lost: 0, gf: 4, ga: 2, points: 3, form: ["W"] },
        { team: "Gana", played: 1, won: 1, draw: 0, lost: 0, gf: 1, ga: 0, points: 3, form: ["W"] },
        { team: "Panama", played: 1, won: 0, draw: 0, lost: 1, gf: 0, ga: 1, points: 0, form: ["L"] },
        { team: "Hirvatistan", played: 1, won: 0, draw: 0, lost: 1, gf: 2, ga: 4, points: 0, form: ["L"] }
      ]
    }
  ]
};

const teamFlagCodes = {
  ABD: "us",
  "United States": "us",
  Almanya: "de",
  Germany: "de",
  Arjantin: "ar",
  Argentina: "ar",
  Avustralya: "au",
  Australia: "au",
  Avusturya: "at",
  Austria: "at",
  Belcika: "be",
  Belgium: "be",
  Bosna: "ba",
  "Bosna Hersek": "ba",
  "Bosnia and Herzegovina": "ba",
  "Bosnia-Herzegovina": "ba",
  Brezilya: "br",
  Brazil: "br",
  "Cape Verde": "cv",
  "Cape Verde Islands": "cv",
  Cekya: "cz",
  Czechia: "cz",
  "Czech Republic": "cz",
  Cezayir: "dz",
  Algeria: "dz",
  Curacao: "cw",
  "Curaçao": "cw",
  Ekvador: "ec",
  Ecuador: "ec",
  Fas: "ma",
  Morocco: "ma",
  "Fildisi Sahili": "ci",
  "Ivory Coast": "ci",
  "Cote d'Ivoire": "ci",
  Fransa: "fr",
  France: "fr",
  Gana: "gh",
  Ghana: "gh",
  Haiti: "ht",
  Hirvatistan: "hr",
  Croatia: "hr",
  Hollanda: "nl",
  Netherlands: "nl",
  Ingiltere: "gb-eng",
  England: "gb-eng",
  Irak: "iq",
  Iraq: "iq",
  Iran: "ir",
  "IR Iran": "ir",
  Ispanya: "es",
  Spain: "es",
  Iskocya: "gb-sct",
  Scotland: "gb-sct",
  Isvec: "se",
  Sweden: "se",
  Isvicre: "ch",
  Switzerland: "ch",
  Japonya: "jp",
  Japan: "jp",
  Kanada: "ca",
  Canada: "ca",
  Katar: "qa",
  Qatar: "qa",
  Kolombiya: "co",
  Colombia: "co",
  "Kongo DC": "cd",
  "Congo DR": "cd",
  "DR Congo": "cd",
  Meksika: "mx",
  Mexico: "mx",
  Misir: "eg",
  Egypt: "eg",
  Norvec: "no",
  Norway: "no",
  Ozbekistan: "uz",
  Uzbekistan: "uz",
  Panama: "pa",
  Paraguay: "py",
  Portekiz: "pt",
  Portugal: "pt",
  Senegal: "sn",
  "Suudi Arabistan": "sa",
  "Saudi Arabia": "sa",
  Tunus: "tn",
  Tunisia: "tn",
  Turkiye: "tr",
  Turkey: "tr",
  "Turkiye ": "tr",
  "Korea Republic": "kr",
  "South Korea": "kr",
  "Guney Kore": "kr",
  Urdun: "jo",
  Jordan: "jo",
  Uruguay: "uy",
  "Guney Afrika": "za",
  "South Africa": "za",
  "Yeni Zelanda": "nz",
  "New Zealand": "nz"
};

const teamDisplayNames = {
  "United States": "ABD",
  Turkey: "Turkiye",
  "Korea Republic": "Guney Kore",
  "South Korea": "Guney Kore",
  Czechia: "Cekya",
  "Czech Republic": "Cekya",
  Switzerland: "Isvicre",
  "Bosnia and Herzegovina": "Bosna Hersek",
  "Bosnia-Herzegovina": "Bosna Hersek",
  Mexico: "Meksika",
  "South Africa": "Guney Afrika",
  Brazil: "Brezilya",
  Morocco: "Fas",
  Germany: "Almanya",
  "Ivory Coast": "Fildisi Sahili",
  "Cote d'Ivoire": "Fildisi Sahili",
  Netherlands: "Hollanda",
  Sweden: "Isvec",
  Tunisia: "Tunus",
  Belgium: "Belcika",
  Egypt: "Misir",
  "New Zealand": "Yeni Zelanda",
  Spain: "Ispanya",
  France: "Fransa",
  Norway: "Norvec",
  Argentina: "Arjantin",
  Austria: "Avusturya",
  Algeria: "Cezayir",
  Jordan: "Urdun",
  Portugal: "Portekiz",
  "DR Congo": "Kongo DC",
  "Congo DR": "Kongo DC",
  Colombia: "Kolombiya",
  England: "Ingiltere",
  Croatia: "Hirvatistan",
  Ghana: "Gana",
  "Saudi Arabia": "Suudi Arabistan",
  Ecuador: "Ekvador",
  "Curaçao": "Curacao",
  Curacao: "Curacao",
  Canada: "Kanada",
  Qatar: "Katar",
  Scotland: "Iskocya",
  Uruguay: "Uruguay",
  "Cape Verde Islands": "Cape Verde",
  Haiti: "Haiti",
  Iran: "Iran",
  "IR Iran": "Iran",
  Japan: "Japonya"
};

const state = {
  data: fallbackWorldCupData,
  selectedStage: "Tum Asamalar",
  query: "",
  resultsExpanded: false,
  upcomingExpanded: false,
  selectedLiveMatchId: null,
  syncMessage: "Canli veri baglantisi kontrol ediliyor...",
  syncMode: "loading",
  refreshTimer: null
};

const elements = {
  summaryGrid: document.querySelector("#summary-grid"),
  featuredMatch: document.querySelector("#featured-match"),
  syncStatus: document.querySelector("#sync-status"),
  liveNowBar: document.querySelector("#live-now-bar"),
  liveNowContent: document.querySelector("#live-now-content"),
  liveNowAction: document.querySelector("#live-now-action"),
  livePanel: document.querySelector("#live-panel"),
  liveList: document.querySelector("#live-list"),
  liveCount: document.querySelector("#live-count"),
  stageChips: document.querySelector("#stage-chips"),
  teamSearch: document.querySelector("#team-search"),
  resultsList: document.querySelector("#results-list"),
  upcomingList: document.querySelector("#upcoming-list"),
  resultsActions: document.querySelector("#results-actions"),
  upcomingActions: document.querySelector("#upcoming-actions"),
  standingsGrid: document.querySelector("#standings-grid"),
  resultsCount: document.querySelector("#results-count"),
  upcomingCount: document.querySelector("#upcoming-count"),
  standingsCount: document.querySelector("#standings-count"),
  liveDetailModal: document.querySelector("#live-detail-modal"),
  liveDetailBackdrop: document.querySelector("#live-detail-backdrop"),
  liveDetailContent: document.querySelector("#live-detail-content"),
  liveDetailClose: document.querySelector("#live-detail-close")
};

const liveStatuses = new Set(["IN_PLAY", "PAUSED", "EXTRA_TIME", "PENALTY_SHOOTOUT", "LIVE"]);
const knockoutStageOrder = {
  "Grup Asamasi": 100,
  "Son 32": 101,
  "Son 16": 102,
  "Ceyrek Final": 103,
  "Yari Final": 104,
  "Ucunculuk Maci": 105,
  Final: 106
};

function getData() {
  return state.data;
}

function getMatchId(match) {
  return String(match.id || `${match.stage}-${match.homeTeam}-${match.awayTeam}-${match.date}`);
}

function getLiveMatches() {
  return getData().liveMatches || [];
}

function getLiveMatchById(matchId) {
  return getLiveMatches().find((match) => getMatchId(match) === matchId) || null;
}

function getNextUpcomingMatch() {
  return [...getData().upcoming].sort((left, right) => new Date(left.date) - new Date(right.date))[0] || null;
}

function getStageSortKey(stage) {
  const groupMatch = /^([A-Z]) Grubu$/.exec(stage);

  if (groupMatch) {
    return groupMatch[1].charCodeAt(0) - 65;
  }

  if (stage in knockoutStageOrder) {
    return knockoutStageOrder[stage];
  }

  return 999;
}

function getAllStages() {
  const data = getData();
  return [
    "Tum Asamalar",
    ...[...new Set(
      [
        ...data.results.map((match) => match.stage),
        ...data.upcoming.map((match) => match.stage),
        ...data.liveMatches.map((match) => match.stage),
        ...data.standings.map((group) => group.group)
      ].filter(Boolean)
    )].sort((left, right) => {
      const keyDelta = getStageSortKey(left) - getStageSortKey(right);

      if (keyDelta !== 0) {
        return keyDelta;
      }

      return left.localeCompare(right, "tr");
    })
  ];
}

function normalize(value) {
  return value.toLocaleLowerCase("tr");
}

function displayTeamName(teamName) {
  return teamDisplayNames[teamName] || teamName;
}

function formatDate(dateValue) {
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "long"
  }).format(new Date(dateValue));
}

function formatDateTime(dateValue) {
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(dateValue));
}

function formatMatchDate(match, includeTime = false) {
  if (match.displayDate) {
    return match.displayDate;
  }

  return includeTime ? formatDateTime(match.date) : formatDate(match.date);
}

function formatTurkeyTime(dateValue) {
  const parts = new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Europe/Istanbul"
  }).formatToParts(new Date(dateValue));

  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.day} ${values.month} ${values.hour}:${values.minute}`;
}

function getDaysUntil(dateValue) {
  const now = new Date();
  const matchDate = new Date(dateValue);
  const diff = matchDate.getTime() - now.getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  if (days <= 0) {
    return "Bugun";
  }

  if (days === 1) {
    return "1 gun kaldi";
  }

  return `${days} gun kaldi`;
}

function getFlagCode(teamName, explicitCode) {
  if (explicitCode) {
    return explicitCode.toLowerCase();
  }

  const displayName = displayTeamName(teamName);
  return teamFlagCodes[teamName] || teamFlagCodes[displayName] || null;
}

function renderTeamLabel(teamName, emphasize = false, flagCodeOverride = null) {
  const textTag = emphasize ? "strong" : "span";
  const displayName = displayTeamName(teamName);
  const flagCode = getFlagCode(teamName, flagCodeOverride);
  const flagMarkup = flagCode
    ? `<img class="team-flag" src="https://flagcdn.com/24x18/${flagCode}.png" srcset="https://flagcdn.com/48x36/${flagCode}.png 2x" alt="" loading="lazy" decoding="async" />`
    : `<span class="team-flag team-flag-fallback" aria-hidden="true">?</span>`;

  return `
    <span class="team-inline">
      ${flagMarkup}
      <${textTag} class="team-inline-name">${displayName}</${textTag}>
    </span>
  `;
}

function matchesSearch(match) {
  if (!state.query) {
    return true;
  }

  const searchSpace = `${match.homeTeam} ${match.awayTeam} ${match.stage} ${match.venue} ${match.city || ""} ${match.note || ""}`;
  return normalize(searchSpace).includes(state.query);
}

function matchesStage(match) {
  return state.selectedStage === "Tum Asamalar" || match.stage === state.selectedStage;
}

function getFilteredResults() {
  return [...getData().results]
    .filter((match) => matchesStage(match) && matchesSearch(match))
    .sort((left, right) => new Date(right.date) - new Date(left.date));
}

function getFilteredUpcoming() {
  return [...getData().upcoming]
    .filter((match) => matchesStage(match) && matchesSearch(match))
    .sort((left, right) => new Date(left.date) - new Date(right.date));
}

function getFilteredLiveMatches() {
  return [...getData().liveMatches]
    .filter((match) => matchesStage(match) && matchesSearch(match))
    .sort((left, right) => new Date(left.date) - new Date(right.date));
}

function getFilteredStandings() {
  return getData().standings
    .filter((group) => state.selectedStage === "Tum Asamalar" || group.group === state.selectedStage)
    .map((group) => {
      const teams = state.query
        ? group.teams.filter((team) => normalize(`${group.group} ${team.team}`).includes(state.query))
        : group.teams;

      return { ...group, teams };
    })
    .filter((group) => group.teams.length > 0)
    .sort((left, right) => {
      const keyDelta = getStageSortKey(left.group) - getStageSortKey(right.group);

      if (keyDelta !== 0) {
        return keyDelta;
      }

      return left.group.localeCompare(right.group, "tr");
    });
}

function getGoalDifference(team) {
  return team.gf - team.ga;
}

function getLeader() {
  return getData().standings
    .flatMap((group) => group.teams.map((team) => ({ ...team, group: group.group })))
    .sort((left, right) => {
      if (right.points !== left.points) {
        return right.points - left.points;
      }

      return getGoalDifference(right) - getGoalDifference(left);
    })[0];
}

function getMatchStandingContext(match) {
  const standingsGroup = getData().standings.find((group) => group.group === match.stage);

  if (!standingsGroup) {
    return null;
  }

  return {
    ...standingsGroup,
    teams: standingsGroup.teams.map((team, index) => ({
      ...team,
      position: index + 1,
      isMatchTeam: team.team === match.homeTeam || team.team === match.awayTeam
    }))
  };
}

function formatLiveWindowTitle(match) {
  return `${displayTeamName(match.homeTeam)} - ${displayTeamName(match.awayTeam)}`;
}

function renderNote(note, className) {
  if (!note) {
    return "";
  }

  return `<p class="${className}">${note}</p>`;
}

function renderSummary() {
  const data = getData();
  const totalGoals = data.results.reduce((sum, match) => sum + match.homeScore + match.awayScore, 0);
  const leader = getLeader();
  const featuredMatch =
    data.liveMatches[0] ||
    data.upcoming.find((match) => match.featured) ||
    [...data.upcoming].sort((left, right) => new Date(left.date) - new Date(right.date))[0];

  const summaries = [
    {
      label: "Canli mac",
      value: data.liveMatches.length,
      note: data.liveMatches.length ? "Su anda oynaniyor" : "Aktif karsilasma yok"
    },
    {
      label: "Tamamlanan mac",
      value: data.results.length,
      note: `${data.lastUpdated} verisi`
    },
    {
      label: "Yaklasan fikstur",
      value: data.upcoming.length,
      note: "Siradaki grup maclari"
    },
    {
      label: "Lider takim",
      value: leader.team,
      note: `${leader.group} | ${leader.points} puan`
    }
  ];

  elements.summaryGrid.innerHTML = summaries
    .map(
      (summary) => `
        <article class="summary-card">
          <div class="summary-label">${summary.label}</div>
          <div class="summary-value">${summary.value}</div>
          <div class="summary-note">${summary.note}</div>
        </article>
      `
    )
    .join("");

  if (!featuredMatch) {
    elements.featuredMatch.innerHTML = `
      <div class="empty-state">
        Su an vitrin kartina yerlestirilecek mac bilgisi bulunamadi.
      </div>
    `;
    return;
  }

  const isLiveMatch = Boolean(featuredMatch.liveState);
  const centerBadge = isLiveMatch
    ? `<div class="featured-live-state">${featuredMatch.liveState}</div>`
    : `<div class="featured-countdown">${getDaysUntil(featuredMatch.date)}</div>`;
  const liveScore = isLiveMatch
    ? `<div class="featured-score">${featuredMatch.homeScore} - ${featuredMatch.awayScore}</div>`
    : "";

  elements.featuredMatch.innerHTML = `
    <span class="featured-stage">${featuredMatch.stage}</span>
    <p class="featured-date">${formatMatchDate(featuredMatch, true)} | ${featuredMatch.city || featuredMatch.venue}</p>
    <div class="featured-turkey-time">Turkiye saati: ${formatTurkeyTime(featuredMatch.date)}</div>
    <div class="featured-teams">
      <div class="team-row">
        ${renderTeamLabel(featuredMatch.homeTeam, false, featuredMatch.homeFlagCode)}
        <span class="team-tag">Ev sahibi</span>
      </div>
      ${liveScore}
      <div class="team-row">
        ${renderTeamLabel(featuredMatch.awayTeam, false, featuredMatch.awayFlagCode)}
        <span class="team-tag">Konuk</span>
      </div>
    </div>
    ${centerBadge}
    <p class="panel-note">${featuredMatch.venue}${featuredMatch.note ? ` | ${featuredMatch.note}` : ""}</p>
  `;
}

function renderLiveNowBar() {
  const liveMatches = [...getLiveMatches()].sort((left, right) => new Date(left.date) - new Date(right.date));
  const primaryLiveMatch = liveMatches[0];

  if (primaryLiveMatch) {
    elements.liveNowBar.dataset.state = "live";
    elements.liveNowContent.innerHTML = `
      <span class="live-now-label">Canli simdi</span>
      <h2 class="live-now-title">${formatLiveWindowTitle(primaryLiveMatch)}</h2>
      <div class="live-now-meta">
        ${primaryLiveMatch.stage} | ${primaryLiveMatch.liveState || "Canli"} | Skor ${primaryLiveMatch.homeScore} - ${primaryLiveMatch.awayScore}
      </div>
      <div class="live-now-note">
        ${liveMatches.length > 1 ? `${liveMatches.length} canli mac var.` : "Su anda sahadaki tek canli mac bu."}
      </div>
    `;
    elements.liveNowAction.hidden = false;
    elements.liveNowAction.dataset.matchId = getMatchId(primaryLiveMatch);
    return;
  }

  const nextUpcomingMatch = getNextUpcomingMatch();
  elements.liveNowBar.dataset.state = "idle";

  if (!nextUpcomingMatch) {
    elements.liveNowContent.innerHTML = `
      <span class="live-now-label">Canli simdi</span>
      <h2 class="live-now-title">Su an canli ya da siradaki mac bilgisi yok</h2>
      <div class="live-now-note">Veri geldikce bu alan otomatik guncellenir.</div>
    `;
    elements.liveNowAction.hidden = true;
    delete elements.liveNowAction.dataset.matchId;
    return;
  }

  elements.liveNowContent.innerHTML = `
    <span class="live-now-label">Canli simdi</span>
    <h2 class="live-now-title">Su an canli mac yok</h2>
    <div class="live-now-meta">
      Siradaki mac: ${formatLiveWindowTitle(nextUpcomingMatch)} | ${nextUpcomingMatch.stage}
    </div>
    <div class="live-now-note">
      TSI ${formatTurkeyTime(nextUpcomingMatch.date)} | ${nextUpcomingMatch.city || nextUpcomingMatch.venue}
    </div>
  `;
  elements.liveNowAction.hidden = true;
  delete elements.liveNowAction.dataset.matchId;
}

function closeLiveDetail() {
  state.selectedLiveMatchId = null;
  elements.liveDetailModal.hidden = true;
  document.body.style.overflow = "";
}

function openLiveDetail(matchId) {
  if (!matchId) {
    return;
  }

  state.selectedLiveMatchId = matchId;
  renderLiveDetailModal();
  elements.liveDetailModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function renderLiveDetailModal() {
  const selectedMatch = getLiveMatchById(state.selectedLiveMatchId);

  if (!selectedMatch) {
    elements.liveDetailModal.hidden = true;
    document.body.style.overflow = "";
    return;
  }

  const standingsContext = getMatchStandingContext(selectedMatch);
  const otherLiveMatches = getLiveMatches().filter((match) => getMatchId(match) !== getMatchId(selectedMatch));
  const standingsMarkup = standingsContext
    ? `
      <table class="live-detail-standings">
        <thead>
          <tr>
            <th>#</th>
            <th>Takim</th>
            <th>O</th>
            <th>AV</th>
            <th>P</th>
          </tr>
        </thead>
        <tbody>
          ${standingsContext.teams
            .map(
              (team) => `
                <tr>
                  <td>${team.position}</td>
                  <td><strong>${team.isMatchTeam ? "• " : ""}${team.team}</strong></td>
                  <td>${team.played}</td>
                  <td>${getGoalDifference(team)}</td>
                  <td>${team.points}</td>
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
    `
    : `<div class="empty-state">Bu mac icin grup tablosu henuz hazir degil.</div>`;

  const otherMatchesMarkup = otherLiveMatches.length
    ? `
      <section class="live-detail-card">
        <h3>Diger canli maclar</h3>
        <div class="live-detail-list">
          ${otherLiveMatches
            .map(
              (match) => `
                <button class="live-detail-trigger" type="button" data-switch-live-id="${getMatchId(match)}">
                  ${formatLiveWindowTitle(match)} | ${match.liveState || "Canli"} | ${match.homeScore} - ${match.awayScore}
                </button>
              `
            )
            .join("")}
        </div>
      </section>
    `
    : "";

  elements.liveDetailContent.innerHTML = `
    <section class="live-detail-hero">
      <div class="live-detail-topline">
        <span class="featured-stage">${selectedMatch.stage}</span>
        <span class="live-state-badge">${selectedMatch.liveState || "Canli"}</span>
      </div>
      <h2 id="live-detail-title" class="live-detail-title">${formatLiveWindowTitle(selectedMatch)}</h2>
      <div class="live-detail-score">${selectedMatch.homeScore} - ${selectedMatch.awayScore}</div>
      <div class="live-now-note">
        ${selectedMatch.city || selectedMatch.venue} | TSI ${formatTurkeyTime(selectedMatch.date)}
      </div>
    </section>
    <section class="live-detail-grid">
      <article class="live-detail-card">
        <h3>Mac ozeti</h3>
        <div class="live-detail-facts">
          <div class="live-detail-fact"><span>Durum</span><strong>${selectedMatch.liveState || "Canli"}</strong></div>
          <div class="live-detail-fact"><span>Asama</span><strong>${selectedMatch.stage}</strong></div>
          <div class="live-detail-fact"><span>Baslangic</span><strong>${formatMatchDate(selectedMatch, true)}</strong></div>
          <div class="live-detail-fact"><span>Turkiye saati</span><strong>${formatTurkeyTime(selectedMatch.date)}</strong></div>
          <div class="live-detail-fact"><span>Stadyum</span><strong>${selectedMatch.venue}</strong></div>
          <div class="live-detail-fact"><span>Son senkron</span><strong>${getData().lastUpdated}</strong></div>
        </div>
        ${renderNote(selectedMatch.note || "Canli veri bu pencereye 60 saniyede bir tekrar yansir.", "match-note")}
      </article>
      <article class="live-detail-card">
        <h3>Grup nabzi</h3>
        ${standingsMarkup}
      </article>
    </section>
    ${otherMatchesMarkup}
  `;

  elements.liveDetailContent.querySelectorAll("[data-switch-live-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedLiveMatchId = button.dataset.switchLiveId;
      renderLiveDetailModal();
    });
  });
}

function renderSyncStatus() {
  if (!elements.syncStatus) {
    return;
  }

  elements.syncStatus.textContent = state.syncMessage;
  elements.syncStatus.dataset.mode = state.syncMode;
}

function renderStageChips() {
  const stages = getAllStages();

  if (!stages.includes(state.selectedStage)) {
    state.selectedStage = "Tum Asamalar";
  }

  elements.stageChips.innerHTML = stages
    .map(
      (stage) => `
        <button class="chip ${stage === state.selectedStage ? "is-active" : ""}" type="button" data-stage="${stage}">
          ${stage}
        </button>
      `
    )
    .join("");

  elements.stageChips.querySelectorAll("[data-stage]").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.selectedStage = chip.dataset.stage;
      state.resultsExpanded = false;
      state.upcomingExpanded = false;
      render();
    });
  });
}

function renderExpandableAction(container, totalCount, isExpanded, onClick) {
  if (totalCount <= VISIBLE_MATCHES) {
    container.innerHTML = "";
    return;
  }

  const hiddenCount = totalCount - VISIBLE_MATCHES;

  container.innerHTML = `
    <button class="expand-button" type="button">
      ${isExpanded ? "Daha az goster" : `Daha fazlasi (${hiddenCount})`}
    </button>
  `;

  container.querySelector("button").addEventListener("click", onClick);
}

function renderLiveMatches() {
  const liveMatches = getFilteredLiveMatches();
  elements.liveCount.textContent = `${liveMatches.length} mac`;

  if (!liveMatches.length) {
    elements.liveList.innerHTML = `
      <div class="empty-state">
        Su anda canli mac yok. Arayuz her 60 saniyede bir yeni canli durumlari kontrol eder.
      </div>
    `;
    return;
  }

  elements.liveList.innerHTML = liveMatches
    .map(
      (match) => `
        <article class="match-card live-card" data-live-match-id="${getMatchId(match)}">
          <div class="match-meta">
            <span>${match.stage}</span>
            <span>${match.venue}</span>
            <span class="live-state-badge">${match.liveState || "Canli"}</span>
          </div>
          <div class="match-body compact-body">
            <div class="score-line">
              <div class="team-side">
                ${renderTeamLabel(match.homeTeam, true, match.homeFlagCode)}
              </div>
              <span class="score-pill">${match.homeScore} - ${match.awayScore}</span>
              <div class="team-side team-side-right">
                ${renderTeamLabel(match.awayTeam, true, match.awayFlagCode)}
              </div>
            </div>
            ${renderNote(match.note, "match-note")}
            <div class="live-card-actions">
              <button class="live-detail-trigger" type="button" data-live-match-id="${getMatchId(match)}">
                Canli detayi ac
              </button>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  elements.liveList.querySelectorAll(".live-card").forEach((card) => {
    card.addEventListener("click", () => {
      openLiveDetail(card.dataset.liveMatchId);
    });
  });

  elements.liveList.querySelectorAll(".live-detail-trigger[data-live-match-id]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      openLiveDetail(button.dataset.liveMatchId);
    });
  });
}

function renderResults() {
  const results = getFilteredResults();
  const visibleResults = state.resultsExpanded ? results : results.slice(0, VISIBLE_MATCHES);
  elements.resultsCount.textContent = `${results.length} mac`;

  if (!results.length) {
    elements.resultsList.innerHTML = `
      <div class="empty-state">
        Secili filtrelerde sonuc bulunamadi. Takim adini temizleyip farkli bir grup deneyebilirsiniz.
      </div>
    `;
    elements.resultsActions.innerHTML = "";
    return;
  }

  elements.resultsList.innerHTML = visibleResults
    .map((match) => `
      <article class="match-card">
        <div class="match-meta">
          <span>${match.stage}</span>
          <span>${formatMatchDate(match)}</span>
          <span>${match.venue}</span>
        </div>
        <div class="match-body compact-body">
          <div class="score-line">
            <div class="team-side">
              ${renderTeamLabel(match.homeTeam, true, match.homeFlagCode)}
            </div>
            <span class="score-pill">${match.homeScore} - ${match.awayScore}${match.penalties ? ` | ${match.penalties}` : ""}</span>
            <div class="team-side team-side-right">
              ${renderTeamLabel(match.awayTeam, true, match.awayFlagCode)}
            </div>
          </div>
          ${renderNote(match.note, "match-note")}
        </div>
      </article>
    `)
    .join("");

  renderExpandableAction(elements.resultsActions, results.length, state.resultsExpanded, () => {
    state.resultsExpanded = !state.resultsExpanded;
    renderResults();
  });
}

function renderUpcoming() {
  const upcoming = getFilteredUpcoming();
  const visibleUpcoming = state.upcomingExpanded ? upcoming : upcoming.slice(0, VISIBLE_MATCHES);
  elements.upcomingCount.textContent = `${upcoming.length} mac`;

  if (!upcoming.length) {
    elements.upcomingList.innerHTML = `
      <div class="empty-state">
        Bu filtrelerle yaklasan mac gorunmuyor. Takim aramasini temizleyebilir ya da tum gruplara donebilirsiniz.
      </div>
    `;
    elements.upcomingActions.innerHTML = "";
    return;
  }

  elements.upcomingList.innerHTML = visibleUpcoming
    .map(
      (match) => `
        <article class="upcoming-card">
          <div class="upcoming-meta">
            <span>${match.stage}</span>
            <span>${formatMatchDate(match, true)}</span>
            <span>${match.venue}</span>
            <span class="turkey-time-badge">TSI ${formatTurkeyTime(match.date)}</span>
          </div>
          <div class="upcoming-body compact-body">
            <div class="score-line">
              <div class="team-side">
                ${renderTeamLabel(match.homeTeam, true, match.homeFlagCode)}
              </div>
              <span class="timeline-pill">${getDaysUntil(match.date)}</span>
              <div class="team-side team-side-right">
                ${renderTeamLabel(match.awayTeam, true, match.awayFlagCode)}
              </div>
            </div>
            ${renderNote(match.note, "upcoming-note")}
          </div>
        </article>
      `
    )
    .join("");

  renderExpandableAction(elements.upcomingActions, upcoming.length, state.upcomingExpanded, () => {
    state.upcomingExpanded = !state.upcomingExpanded;
    renderUpcoming();
  });
}

function renderStandings() {
  const standings = getFilteredStandings();
  elements.standingsCount.textContent = `${standings.length} grup`;

  if (!standings.length) {
    elements.standingsGrid.innerHTML = `
      <div class="empty-state">
        Arama filtresi grup tablolarinda eslesen takim bulamadi.
      </div>
    `;
    return;
  }

  elements.standingsGrid.innerHTML = standings
    .map((group) => `
      <article class="standings-card">
        <div class="standings-head">
          <h3>${group.group}</h3>
          <span class="count-badge">${group.teams.length} takim</span>
        </div>
        <table class="standings-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Takim</th>
              <th>O</th>
              <th>G</th>
              <th>B</th>
              <th>M</th>
              <th>AV</th>
              <th>P</th>
              <th>Form</th>
            </tr>
          </thead>
          <tbody>
            ${group.teams
              .map(
                (team, index) => `
                  <tr>
                    <td><span class="position-pill">${index + 1}</span></td>
                    <td class="team-cell">${renderTeamLabel(team.team, false, team.flagCode)}</td>
                    <td>${team.played}</td>
                    <td>${team.won}</td>
                    <td>${team.draw}</td>
                    <td>${team.lost}</td>
                    <td>${getGoalDifference(team)}</td>
                    <td><strong>${team.points}</strong></td>
                    <td>
                      <span class="team-form">
                        ${team.form
                          .map((result) => {
                            const label = result === "W" ? "G" : result === "D" ? "B" : "M";
                            const className = result === "W" ? "win" : result === "D" ? "draw" : "loss";
                            return `<span class="form-pill ${className}">${label}</span>`;
                          })
                          .join("")}
                      </span>
                    </td>
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </article>
    `)
    .join("");
}

function render() {
  renderSyncStatus();
  renderStageChips();
  renderLiveNowBar();
  renderLiveMatches();
  renderResults();
  renderUpcoming();
  renderStandings();
  renderLiveDetailModal();
}

function bindEvents() {
  elements.teamSearch.addEventListener("input", (event) => {
    state.query = normalize(event.target.value.trim());
    state.resultsExpanded = false;
    state.upcomingExpanded = false;
    render();
  });

  elements.liveNowAction.addEventListener("click", () => {
    openLiveDetail(elements.liveNowAction.dataset.matchId);
  });

  elements.liveDetailClose.addEventListener("click", closeLiveDetail);
  elements.liveDetailBackdrop.addEventListener("click", closeLiveDetail);

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !elements.liveDetailModal.hidden) {
      closeLiveDetail();
    }
  });
}

async function refreshLiveData() {
  clearTimeout(state.refreshTimer);

  try {
    const response = await fetch("/api/world-cup", { cache: "no-store" });
    const contentType = response.headers.get("content-type") || "";
    const isJson = contentType.includes("application/json");
    const payload = isJson ? await response.json() : null;

    if (!response.ok) {
      const error = new Error((payload && payload.error) || "Canli veri alinamadi.");
      error.status = response.status;
      error.hint = payload && payload.hint ? payload.hint : null;
      throw error;
    }

    if (!payload) {
      const error = new Error("Canli API beklenen JSON yanitini donmedi.");
      error.status = response.status;
      throw error;
    }

    state.data = payload;
    state.syncMode = payload.sourceMode === "live" ? "live" : "snapshot";
    state.syncMessage =
      payload.sourceMode === "live"
        ? `Canli veri bagli | Son senkron ${payload.lastUpdated}`
        : `Snapshot gosteriliyor | ${payload.lastUpdated}`;
  } catch (error) {
    state.syncMode = "warning";

    if (state.data.sourceMode === "live") {
      state.syncMessage = "Canli veri baglantisi kesildi | Son alinan veri korunuyor";
    } else {
      state.data = fallbackWorldCupData;

      if (error.status === 404) {
        state.syncMessage = "Canli API bulunamadi | Sayfayi npm start ile acin";
      } else if (error.status === 503) {
        state.syncMessage = error.hint
          ? "API anahtari eksik | .env icine FOOTBALL_DATA_API_KEY ekleyin"
          : "Canli API hazir degil | Snapshot veri gosteriliyor";
      } else {
        state.syncMessage = "Canli sunucuya ulasilamadi | Snapshot veri gosteriliyor";
      }
    }
  }

  renderSummary();
  render();
  state.refreshTimer = window.setTimeout(refreshLiveData, REFRESH_INTERVAL_MS);
}

renderSummary();
bindEvents();
render();
refreshLiveData();
