import type { FootballLaw, Lesson } from '../types';

// ============================================================
// IFAB Laws of the Game – structure definitions
// All 17 laws, divided into lessons of increasing difficulty
// ============================================================

export const LAWS: FootballLaw[] = [
  {
    id: 'law-1', number: 1,
    title: 'Pelikenttä',
    description: 'Kentän mitat, merkinnät ja vaatimukset.',
    emoji: '🏟️',
    color: 'bg-emerald-500',
    lessonIds: ['l1-1', 'l1-2'],
  },
  {
    id: 'law-2', number: 2,
    title: 'Pallo',
    description: 'Pallon koko, paino ja materiaalit.',
    emoji: '⚽',
    color: 'bg-blue-500',
    lessonIds: ['l2-1'],
  },
  {
    id: 'law-3', number: 3,
    title: 'Pelaajat',
    description: 'Joukkueiden kokoonpano ja vaihdot.',
    emoji: '👥',
    color: 'bg-violet-500',
    lessonIds: ['l3-1', 'l3-2'],
  },
  {
    id: 'law-4', number: 4,
    title: 'Pelaajien varusteet',
    description: 'Pakolliset varusteet ja kiellot.',
    emoji: '👕',
    color: 'bg-orange-500',
    lessonIds: ['l4-1'],
  },
  {
    id: 'law-5', number: 5,
    title: 'Tuomari',
    description: 'Tuomarin valtuudet ja tehtävät.',
    emoji: '🟨',
    color: 'bg-yellow-500',
    lessonIds: ['l5-1', 'l5-2'],
  },
  {
    id: 'law-6', number: 6,
    title: 'Muut otteluviranomaset',
    description: 'Apulaistuomarit ja neljäs tuomari.',
    emoji: '🚩',
    color: 'bg-red-400',
    lessonIds: ['l6-1'],
  },
  {
    id: 'law-7', number: 7,
    title: 'Ottelun kesto',
    description: 'Peliajat, tauko ja lisäaika.',
    emoji: '⏱️',
    color: 'bg-cyan-500',
    lessonIds: ['l7-1'],
  },
  {
    id: 'law-8', number: 8,
    title: 'Pelin aloitus ja jatkaminen',
    description: 'Alkupotku, uusintaottelu ja vapaa pudotuspallo.',
    emoji: '🔄',
    color: 'bg-teal-500',
    lessonIds: ['l8-1'],
  },
  {
    id: 'law-9', number: 9,
    title: 'Pallo pelissä ja poissa pelistä',
    description: 'Milloin pallo on pelissä tai ulkona.',
    emoji: '📏',
    color: 'bg-lime-500',
    lessonIds: ['l9-1'],
  },
  {
    id: 'law-10', number: 10,
    title: 'Ottelun lopputulos',
    description: 'Maalit, voittajat ja rangaistuspotkukilpailu.',
    emoji: '🥅',
    color: 'bg-green-600',
    lessonIds: ['l10-1'],
  },
  {
    id: 'law-11', number: 11,
    title: 'Paitsio',
    description: 'Paitsiosääntö tarkasti.',
    emoji: '🚩',
    color: 'bg-red-600',
    lessonIds: ['l11-1', 'l11-2'],
  },
  {
    id: 'law-12', number: 12,
    title: 'Rikkomukset ja epäurheilullinen käytös',
    description: 'Tuomittavat rikkomukset, keltaiset ja punaiset kortit.',
    emoji: '🟥',
    color: 'bg-rose-600',
    lessonIds: ['l12-1', 'l12-2', 'l12-3'],
  },
  {
    id: 'law-13', number: 13,
    title: 'Vapaapotkut',
    description: 'Suorat ja epäsuorat vapaapotkut.',
    emoji: '🦶',
    color: 'bg-indigo-500',
    lessonIds: ['l13-1'],
  },
  {
    id: 'law-14', number: 14,
    title: 'Rangaistuspotku',
    description: 'Kaikki rangaistuspotkusta.',
    emoji: '🎯',
    color: 'bg-pink-600',
    lessonIds: ['l14-1'],
  },
  {
    id: 'law-15', number: 15,
    title: 'Sisäänheitto',
    description: 'Sivurajan ylitys ja sisäänheiton säännöt.',
    emoji: '🤾',
    color: 'bg-sky-500',
    lessonIds: ['l15-1'],
  },
  {
    id: 'law-16', number: 16,
    title: 'Maalivieritys',
    description: 'Maalipotkun säännöt.',
    emoji: '🧤',
    color: 'bg-amber-600',
    lessonIds: ['l16-1'],
  },
  {
    id: 'law-17', number: 17,
    title: 'Kulmapotkut',
    description: 'Kulmapotkun suorittaminen.',
    emoji: '📐',
    color: 'bg-purple-600',
    lessonIds: ['l17-1'],
  },
  {
    id: 'law-18',
    number: 18,
    title: 'Sääntömuutokset',
    description: 'IFAB:n vuotuiset sääntöpäivitykset ja muutokset',
    emoji: '🆕',
    lessonIds: ['l18-1'],
    color: 'bg-purple-500',
    hidden: true,
  },
];

// ── Lessons ──────────────────────────────────────────────────

export const LESSONS: Lesson[] = [

  // ── LAW 1 ────────────────────────────────────────────────
  {
    id: 'l1-1', lawId: 'law-1', difficulty: 'easy', xpReward: 20, xpRequired: 0,
    emoji: '📐',
    title: 'Kentän mitat',
    description: 'Opi kentän perusmitat ja merkinnät.',
    questionIds: ['q1-1','q1-2','q1-3','q1-4','q1-5'],
    ruleText: `§ Pelikenttä – mitat (Sääntö 1)

Pelikenttä on suorakaiteen muotoinen. Pituus on 90–120 metriä ja leveys 45–90 metriä. Kenttä ei saa koskaan olla neliö – pituuden on aina oltava suurempi kuin leveyden.

§ Kansainväliset ottelut

Kansainvälisissä A-tason otteluissa pituus on 100–110 m ja leveys 64–75 m. Nämä mitat ovat tiukemmat kuin kansallisissa otteluissa.

§ Kenttämerkinnät

Kenttämerkinnät ovat osa kenttää. Niiden leveys saa olla enintään 12 cm. Merkinnät piirretään selvästi erottuvalla värillä (yleensä valkoinen).

§ Pintamateriaali

Pelikenttä voi koostua luonnonruohosta tai keinonurmesta, jos kilpailujärjestäjä niin hyväksyy ja materiaali täyttää IFAB-standardit.`,
  },
  {
    id: 'l1-2', lawId: 'law-1', difficulty: 'medium', xpReward: 30, xpRequired: 20,
    emoji: '🏟️',
    title: 'Maalialue ja rangaistusalue',
    description: 'Erikoisalueiden sijainti ja mitat.',
    questionIds: ['q1-6','q1-7','q1-8','q1-9','q1-10'],
    ruleText: `§ Maalialue (Sääntö 1)

Kumpaankin päähän merkitään maalialue. Maalin kummastakin pylväästä mitataan 5,5 metriä sivusuunnassa ja 5,5 metriä kentän sisälle. Nämä pisteet yhdistetään kentän suuntaisella viivalla.

§ Rangaistusalue

Maalin kummastakin pylväästä mitataan 16,5 metriä sivusuunnassa ja 16,5 metriä kentän sisälle. Nämä pisteet yhdistetään kentän suuntaisella viivalla. Maalivahdin käsipeli sallitaan vain tällä alueella.

§ Rangaistuspiste

Rangaistuspiste merkitään 11 metrin etäisyydelle maalin keskilinjasta.

§ Rangaistuskaari

Rangaistuskaari piirretään 9,15 m säteellä rangaistuspisteestä rangaistusalueen ulkopuolelle.

§ Maali

Maalin leveys on 7,32 metriä (sisämitta pylvästä pylvääseen) ja korkeus 2,44 metriä. Pylväiden ja poikkipuun leveys saa olla enintään 12 cm.`,
  },

  // ── LAW 2 ────────────────────────────────────────────────
  {
    id: 'l2-1', lawId: 'law-2', difficulty: 'easy', xpReward: 15, xpRequired: 0,
    emoji: '⚽',
    title: 'Pallon ominaisuudet',
    description: 'Koko, paino ja paine.',
    questionIds: ['q2-1','q2-2','q2-3','q2-4'],
    ruleText: `§ Pallon vaatimukset (Sääntö 2)

Virallisessa ottelussa käytetään koon 5 palloa. Pallon on oltava pyöreä ja valmistettu hyväksytystä materiaalista.

§ Mitat

Pallon ympärysmitta on 68–70 cm ja paino 410–450 g pelin alussa. Ilmanpaine on 0,6–1,1 atm (600–1100 g/cm²).

§ Pallon vaihtaminen

Palloa ei saa vaihtaa kesken ottelun ilman tuomarin lupaa. Jos pallo vioittuu kesken pelin, tuomari keskeyttää ottelun ja toimittaa uuden pallon. Peli jatkuu pudotuspallolla sieltä, missä vanha pallo vioittui.

§ Lisäpallot

Kilpailujärjestäjä voi asettaa lisäpalloja kentän reunoille nopeuttaakseen peliä. Nämä pallot ovat tuomarin valvonnassa.`,
  },

  // ── LAW 3 ────────────────────────────────────────────────
  {
    id: 'l3-1', lawId: 'law-3', difficulty: 'easy', xpReward: 20, xpRequired: 0,
    emoji: '👥',
    title: 'Joukkueen kokoonpano',
    description: 'Pelaajamäärät ja maalivahti.',
    questionIds: ['q3-1','q3-2','q3-3','q3-4'],
    ruleText: `§ Joukkueen pelaajamäärä (Sääntö 3)

Kummallakin joukkueella saa olla kentällä enintään 11 pelaajaa kerrallaan. Yksi heistä on maalivahti. Ottelu voidaan aloittaa, jos kummallakin joukkueella on vähintään 7 pelaajaa.

§ Maalivahti

Kummallakin joukkueella on aina oltava maalivahti kentällä. Maalivahti tunnistetaan väriltään erilaisen pelipaidan perusteella, joka erottuu muista pelaajista ja tuomareista.

§ Pelaajamäärän väheneminen

Jos joukkueen pelaajamäärä putoaa alle 7:n kesken ottelun (häätöjen tai loukkaantumisten vuoksi), tuomarin on keskeytettävä ottelu. Kilpailunjärjestäjä päättää, mitä seuraavaksi tapahtuu.`,
  },
  {
    id: 'l3-2', lawId: 'law-3', difficulty: 'medium', xpReward: 25, xpRequired: 20,
    emoji: '🔄',
    title: 'Vaihdot',
    description: 'Vaihtojen määrä ja menettelytavat.',
    questionIds: ['q3-5','q3-6','q3-7','q3-8'],
    ruleText: `§ Vaihtojen määrä (Sääntö 3)

Virallisissa kansainvälisissä otteluissa kumpikin joukkue saa tehdä enintään 5 vaihtoa ottelua kohden. Kilpailunjärjestäjä voi sallia enemmän tai vähemmän vaihtoja omissa säännöissään.

§ Vaihdon suorittaminen

Vaihto tapahtuu aina sivurajan vaihtoalueella (yleensä keskiviivan kohdalla). Poistuvan pelaajan on poistuttava kentältä ennen kuin uusi pelaaja astuu sisälle. Vaihdon voi tehdä vain silloin, kun pallo ei ole pelissä, ja tuomarin luvalla.

§ Vaihdettu pelaaja

Kerran kentältä poistunut pelaaja ei voi palata kentälle saman ottelun aikana, ellei kilpailunjärjestäjän erityissäännöissä niin määrätä.

§ Sääntörikkomus vaihdossa

Jos uusi pelaaja astuu kentälle ennen kuin vaihto on suoritettu asianmukaisesti, hän saa keltaisen kortin. Peli keskeytetään ja vaihto suoritetaan uudelleen oikein.`,
  },

  // ── LAW 4 ────────────────────────────────────────────────
  {
    id: 'l4-1', lawId: 'law-4', difficulty: 'easy', xpReward: 15, xpRequired: 0,
    emoji: '👕',
    title: 'Pelaajien varusteet',
    description: 'Pakolliset ja kielletyt varusteet.',
    questionIds: ['q4-1','q4-2','q4-3','q4-4'],
    ruleText: `§ Pakolliset varusteet (Sääntö 4)

Pelaajan on käytettävä seuraavia varusteita: paita (hihoilla), shortsit, sukat, säärisuojat (sukkien alla) sekä jalkineet. Kaikki varusteet ovat pakollisia.

§ Säärisuojat

Säärisuojien on oltava hyväksyttyä materiaalia ja tarjottava riittävä suoja. Ne on peitettävä sukkien alle kokonaan.

§ Kielletyt esineet

Pelaaja ei saa käyttää mitään, mikä voi olla vaaraksi itselleen tai muille. Tämä tarkoittaa kelloja, sormuksia, korvakoruja ja muita koruja. Lääketieteelliset rannekkeet ja korvakorut voidaan hyväksyä, jos ne on peitetty teipillä.

§ Maalivahdin varusteet

Maalivahdin paidan on erotuttava väreiltään selvästi muiden pelaajien ja tuomareiden paidoista.

§ Varusteiden tarkistus

Jos tuomari havaitsee pelaajalla kielletyn varustuksen, pelaaja poistetaan kentältä tarkistusta varten. Pelaaja voi palata kentälle seuraavan pallonhallinnan keskeytyksen yhteydessä tuomarin luvalla.`,
  },

  // ── LAW 5 ────────────────────────────────────────────────
  {
    id: 'l5-1', lawId: 'law-5', difficulty: 'easy', xpReward: 20, xpRequired: 0,
    emoji: '🟨',
    title: 'Tuomarin valtuudet',
    description: 'Mitä tuomari saa ja voi tehdä.',
    questionIds: ['q5-1','q5-2','q5-3','q5-4','q5-9','q5-10'],
    ruleText: `§ Tuomarin asema (Sääntö 5)

Kullakin ottelulla on tuomari, jolla on täysi toimivalta lakien soveltamisessa. Tuomarin päätökset ovat lopullisia ottelun aikana pelitapahtumista. Tuomari voi kuitenkin muuttaa päätöstään ennen kuin peli jatkuu, esimerkiksi apulaistuomarin tai VAR-tuomarin neuvosta.

§ Tuomarin toimivalta

Tuomarin toimivalta alkaa siitä hetkestä, kun hän saapuu ottelupaikalle, ja päättyy, kun hän poistuu ottelupaikalta. Hän voi antaa kortteja ja puuttua epäurheilulliseen käytökseen myös ennen pelin alkua, puoliajalla ja ottelun jälkeen.

§ Pelin keskeyttäminen

Tuomari voi keskeyttää ottelun väliaikaisesti tai lopullisesti turvallisuussyistä, ulkopuolisen häiriön vuoksi tai vakavan loukkaantumisen sattuessa. Jos pallo osuu tuomariin ja suunta muuttuu merkittävästi tai pallo menee maaliin, peli aloitetaan pudotuspallolla.

§ Etu-periaate

Tuomari voi antaa etuperiaatteen (advantage), jos rikkomuksen kohteena oleva joukkue hyötyy tilanteessa enemmän kuin vapaapotkusta. Tuomari osoittaa tämän käsimerkillä ja voi silti antaa kortin myöhemmin.`,
  },
  {
    id: 'l5-2', lawId: 'law-5', difficulty: 'medium', xpReward: 25, xpRequired: 20,
    emoji: '⚖️',
    title: 'Tuomarin päätökset',
    description: 'Ratkaisut ja ottelun keskeyttäminen.',
    questionIds: ['q5-5','q5-6','q5-7','q5-8','q5-11','q5-12'],
    ruleText: `§ Päätösten muuttaminen (Sääntö 5)

Tuomari voi muuttaa tekemäänsä päätöstä ennen kuin peli jatkuu. Päätöksen muuttaminen voi tapahtua esimerkiksi apulaistuomarin tai neljännen tuomarin neuvosta. Kun peli on jatkunut, aiempaa päätöstä ei enää muuteta.

§ Ennenaikainen vihelys

Jos tuomari viheltää ennenaikaisesti ja peli on keskeytynyt, peliä ei jatketa mahdollisesta maalista huolimatta. Peli jatkuu pudotuspallolla siitä kohtaa, missä pallo oli vihelyksen hetkellä.

§ Kortit ennen peliä ja sen jälkeen

Tuomari voi näyttää keltaisen tai punaisen kortin ennen pelin alkua, puoliajalla ja välittömästi pelin päätyttyä, kunnes hän poistuu kentältä. Tauoilla tehdyt rikkomukset kuuluvat tuomarin toimivaltaan.

§ Tuomarin loukkaantuminen

Jos tuomari loukkaantuu eikä kykene jatkamaan, hänet voidaan korvata apulaistuomarilla tai neljännellä tuomarilla. Kilpailunjärjestäjän säännöt määrittävät menettelytavan.`,
  },

  // ── LAW 6 ────────────────────────────────────────────────
  {
    id: 'l6-1', lawId: 'law-6', difficulty: 'easy', xpReward: 15, xpRequired: 0,
    emoji: '🚩',
    title: 'Apulaistuomari',
    description: 'Apulaistuomarin rooli ja tehtävät.',
    questionIds: ['q6-1','q6-2','q6-3'],
    ruleText: `§ Apulaistuomarit (Sääntö 6)

Ottelussa on yleensä kaksi apulaistuomaria, yksi kummallakin sivulinjalla. Heidän tehtävänsä on avustaa päätuomaria.

§ Apulaistuomarin tehtävät

Apulaistuomari ilmoittaa lipulla seuraavista: pallo on ylittänyt sivurajan tai maaliviivaviivan, sisäänheiton tai kulmapotkun suorittava joukkue, maalivieritys, pelaajan vaihto, paitsiotilanne ja ottelun sääntörikkomukset näkökentässä.

§ Apulaistuomarin asema

Apulaistuomari on neuvoa-antava rooli – päätuomari tekee lopullisen päätöksen. Jos päätuomari ei hyväksy apulaistuomarin signaalia, päätuomarin päätös on sitova.

§ Neljäs tuomari

Neljäs tuomari avustaa ottelujärjestelyissä, valvoo vaihtoalueetta ja ilmoittaa lisäajan. Hän voi myös korvata päätuomarin tai apulaistuomarin tarvittaessa.`,
  },

  // ── LAW 7 ────────────────────────────────────────────────
  {
    id: 'l7-1', lawId: 'law-7', difficulty: 'easy', xpReward: 20, xpRequired: 0,
    emoji: '⏱️',
    title: 'Ottelun kesto',
    description: 'Puoliaika, tauko ja lisäaika.',
    questionIds: ['q7-1','q7-2','q7-3','q7-4','q7-5'],
    ruleText: `§ Ottelun kesto (Sääntö 7)

Ottelu koostuu kahdesta yhtä pitkästä 45 minuutin puoliajasta, ellei päätuomari ja kilpailunjärjestäjä ole sopineet muusta. Puoliaika vaihdetaan puoliajan tauon jälkeen.

§ Puoliajan tauko

Puoliajan tauko kestää enintään 15 minuuttia. Kilpailunjärjestäjä voi muuttaa tauon kestoa, mutta päätuomarin on hyväksyttävä muutos.

§ Lisäaika

Tuomari arvioi kunkin puoliajan aikana pysähdyksiin (loukkaantumiset, vaihdot, simulointi, rangaistuspotkut, seuraamukset, ulkopuoliset tekijät) kuluneen ajan ja lisää sen puoliajan loppuun. Tuomari ilmoittaa lisäajan määrän neljännen tuomarin kautta.

§ Rangaistuspot puoliajan lopussa

Jos rangaistuspot tuomitaan puoliajan tai ottelun viimeisellä sekunnilla, peliaikaa pidennetään niin kauan kuin se on suoritettu loppuun. Tämän jälkeen peli päättyy.`,
  },

  // ── LAW 8 ────────────────────────────────────────────────
  {
    id: 'l8-1', lawId: 'law-8', difficulty: 'medium', xpReward: 25, xpRequired: 0,
    emoji: '🔄',
    title: 'Pelin aloitus',
    description: 'Alkupotku ja pelin jatkaminen.',
    questionIds: ['q8-1','q8-2','q8-3','q8-4'],
    ruleText: `§ Alkupotku (Sääntö 8)

Alkupotku suoritetaan kentän keskipisteestä. Ennen potkua kaikkien pelaajien on oltava omalla puoliskollaan. Vastustajajoukkueen pelaajien on oltava vähintään 9,15 m pallosta, kunnes se on pelissä.

Alkupotku suoritetaan: ottelun alussa, maalin jälkeen (maali saanut joukkue aloittaa), jokaisen jatkoajan alussa sekä rangaistuspotkukilpailun jälkeen tarvittaessa.

§ Alkupotkun suunta ja uudelleen koskeminen

Nykyisten sääntöjen mukaan (2016 alkaen) pallo voi liikkua mihin suuntaan tahansa alkupotkusta. Alkupotkun suorittanut pelaaja ei saa koskea palloon uudelleen ennen kuin joku muu on koskenut siihen.

§ Pudotuspallo

Jos peli on keskeytynyt muusta kuin rikkomuksesta (esim. loukkaantuminen, ulkopuolinen häiriö), tuomari käynnistää pelin pudotuspallolla. Pudotuspallo annetaan maalivahdille, jos pallo oli maalialueella; muualla kohdassa, missä pallo oli keskeytyksen hetkellä.`,
  },

  // ── LAW 9 ────────────────────────────────────────────────
  {
    id: 'l9-1', lawId: 'law-9', difficulty: 'easy', xpReward: 15, xpRequired: 0,
    emoji: '📏',
    title: 'Pallo pelissä vai poissa',
    description: 'Milloin pallo on ulkona.',
    questionIds: ['q9-1','q9-2','q9-3'],
    ruleText: `§ Pallo poissa pelistä (Sääntö 9)

Pallo on poissa pelistä, kun se on kokonaan ylittänyt maaliviivaviivan tai sivurajan – joko maassa tai ilmassa. Lisäksi pallo on poissa pelistä, kun tuomari on keskeyttänyt pelin.

§ Pallo pelissä

Pallo on pelissä kaikissa muissa tilanteissa, mukaan lukien:
– kun pallo pomppaa takaisin kentälle tolpasta, poikkipuusta tai lipusta
– kun pallo koskettaa tuomaria, joka on kentällä

§ Maalin syntyminen

Maali syntyy, kun koko pallo ylittää maaliviivaviivan maalipylväiden välissä ja poikkipuun alla, eikä minkäänlaista rikkomusta ole tapahtunut hyökkäävän joukkueen toimesta. Jos pallo on täsmälleen viivalla, se ei ole ylittänyt sitä.`,
  },

  // ── LAW 10 ───────────────────────────────────────────────
  {
    id: 'l10-1', lawId: 'law-10', difficulty: 'medium', xpReward: 25, xpRequired: 0,
    emoji: '🥅',
    title: 'Maalit ja voittaja',
    description: 'Maalin syntyminen ja ratkaisutavat.',
    questionIds: ['q10-1','q10-2','q10-3','q10-4','q10-5'],
    ruleText: `§ Maalin syntyminen (Sääntö 10)

Maali on hyväksyttävä, kun koko pallo on ylittänyt maaliviivaviivan maalipylväiden välissä ja poikkipuun alla, eikä hyökkäävä joukkue ole rikkonut sääntöjä tilanteen aikana.

§ Oma maali

Jos puolustava pelaaja laukaisee tai ohjaa pallon omaan maaliinsa, maali lasketaan vastustajajoukkueelle. Jos hyökkääjä on syyllistynyt rikkomukseen ennen maalia, maali ei ole voimassa.

§ Voittajan ratkaiseminen

Jos ottelu päättyy tasan ja kilpailunjärjestäjän säännöt vaativat voittajan, voidaan pelata: 1) jatkoaika (kaksi 15 minuutin puoliaikaa) tai 2) rangaistuspotkukilpailu.

§ Rangaistuspotkukilpailu

Arvotaan aloittava joukkue. Kumpikin joukkue ampuu vuorotellen 5 rangaistuspotkua. Jos tulos on tasan 5 potkun jälkeen, kilpailu jatkuu yhtä potkua vuorollaan, kunnes ero on selvä.`,
  },

  // ── LAW 11 ───────────────────────────────────────────────
  {
    id: 'l11-1', lawId: 'law-11', difficulty: 'medium', xpReward: 30, xpRequired: 0,
    emoji: '🚩',
    title: 'Paitsio – perusteet',
    description: 'Paitsioasema ja -tilanne.',
    questionIds: ['q11-1','q11-2','q11-3','q11-4','q11-9','q11-10','q11-11'],
    ruleText: `§ Paitsioasema (Sääntö 11)

Pelaaja on paitsioasemassa, jos hän on lähempänä vastustajan maaliviivaa kuin sekä pallo että toiseksi viimeisin vastustajapelaaja. Maalivahti lasketaan puolustajaksi.

Paitsioasemaa ei ole, jos pelaaja on:
– omalla puoliskolla
– samalla tasolla toiseksi viimeisen vastustajan kanssa
– samalla tasolla kahden viimeisen vastustajan kanssa

§ Paitsio rangaistaan vain aktiivisessa osallistumisessa

Pelkästään paitsioasemassa oleminen ei ole rike. Paitsio tuomitaan, kun pelaaja on paitsioasemassa JA:
– koskettaa palloa, jonka joukkuekaveri syötti
– häiritsee aktiivisesti vastustajan kykyä pelata (esim. peittää näkökentän)
– hyödyntää asemaansa pelaamalla palloa, joka pomppaa tolpasta, poikkipuusta tai vastustajalta

§ Paitsioasema ei koske

Paitsiosääntöä ei sovelleta suoraan kulmapotkusta, sisäänheitosta tai maalivierityksestä. Näistä ei voi syntyä paitsiota.`,
  },
  {
    id: 'l11-2', lawId: 'law-11', difficulty: 'hard', xpReward: 40, xpRequired: 30,
    emoji: '🔍',
    title: 'Paitsio – erikoistilanteet',
    description: 'Haastavia tilanteita paitsiosta.',
    questionIds: ['q11-5','q11-6','q11-7','q11-8','q11-12','q11-13','q11-14'],
    ruleText: `§ Paitsio ja puolustajan torjunta (Sääntö 11)

Jos puolustaja torjuu pallon tahallisesti (ei pelastus, vaan harkittu peliteko), paitsioasema nollaantuu. Tämä tarkoittaa, että hyökkääjä paitsioasemassa voi pelata tämän pallon ilman rikettä.

§ Kehon osa paitsion laskemisessa

Paitsioasema lasketaan sen kehonosan perusteella, jolla pelaaja voi tehdä maalin. Käsi tai käsivarsi (olkapäästä sormenpäähän) ei kuulu laskentaan. Jos hyökkääjän jalka on paitsioasemassa mutta käsivarsi ei, tuomari katsoo jalkojen sijaintia.

§ Ajoitus

Paitsioasema arvioidaan sillä hetkellä, kun joukkuekaveri koskee tai pelaa palloa. Ei sillä hetkellä, kun hyökkääjä vastaanottaa pallon.

§ Paitsio maalivahdin poistuttua

Jos maalivahti poistuu maalialueelta, häntä kohdellaan kuten mitä tahansa puolustajaa. Maalivahdin poistuessa paitsioasema voi muuttua merkittävästi.`,
  },

  // ── LAW 12 ───────────────────────────────────────────────
  {
    id: 'l12-1', lawId: 'law-12', difficulty: 'easy', xpReward: 25, xpRequired: 0,
    emoji: '🦵',
    title: 'Suorat rikkomukset',
    description: 'Vapaapotkuun johtavat rikkomukset.',
    questionIds: ['q12-1','q12-2','q12-3','q12-4','q12-13','q12-14','q12-15','q12-16'],
    ruleText: `§ Suorat vapaapotkut (Sääntö 12)

Seuraavat rikkomukset, tehtäessä piittaamattomasti, holtitta tai suurella voimalla vastustajaa vastaan, johtavat suoraan vapaapotkuun:
– Potkaiseminen tai potkaisemisen yritys
– Kompastuttaminen tai kompastuttamisen yritys (jalalla tai keholla)
– Hyppääminen vastustajan päälle
– Taklaaminen tai haastaminen vastustajaa (ennen palloon koskemista tai mahdottomalla tavalla)
– Lyöminen tai lyömisen yritys
– Töniminen
– Pitäminen kiinni
– Sylkeminen tai haukkaaminen
– Pallon käsipeli (tarkoituksellinen koskettaminen käden tai käsivarren sillä osalla, joka on olkapäältä alaspäin)

§ Käsipeli

Käsipelissä tuomitaan, kun pelaaja koskettaa palloa tarkoituksellisesti kädellänsä tai käsivarrellaan. Tarkoituksellisuutta arvioidaan: liikkuiko käsi/käsivarsi kohti palloa, oliko asento epäluonnollinen ja aiheuttiko se haittaa.

§ Epäsuorat vapaapotkut

Epäsuoraan vapaapotkuun johtavat rikkomukset: maalivahti pitää palloa kädessä yli 6 s, maalivahti koskettaa uudelleen ilman toisen kosketusta, pelataan tahallaan jalalla takaisin maalivahdille, sisäänheitosta suoraan maalivahdille käsiin.`,
  },
  {
    id: 'l12-2', lawId: 'law-12', difficulty: 'medium', xpReward: 30, xpRequired: 25,
    emoji: '🟨',
    title: 'Keltainen ja punainen kortti',
    description: 'Milloin näytetään varoitus tai häätö.',
    questionIds: ['q12-5','q12-6','q12-7','q12-8','q12-17','q12-18','q12-19','q12-20'],
    ruleText: `§ Keltainen kortti – varoitus (Sääntö 12)

Keltainen kortti (varoitus) annetaan pelaajalle, joka syyllistyy johonkin seuraavista:
– Epäurheilullinen käytös
– Tuomarin, apulaistuomarin tai neljännen tuomarin päätösten sanallinen tai ei-verbaalinen vastustaminen
– Sääntöjen toistuvat rikkomukset
– Pelin viivyttäminen (esim. hidastaa vaihdon suorittamista)
– Oikean etäisyyden (9,15 m) laiminlyönti vapaapotkussa tai kulmassa
– Luvaton kentälle astuminen tai poistuminen
– Provosoiva tai liiallinen maalinjuhla (esim. paidan riisuminen)

§ Punainen kortti – häätö (Sääntö 12)

Punainen kortti annetaan pelaajalle, joka syyllistyy johonkin seuraavista:
– Vakava pelirikos (reckless challenge with excessive force)
– Väkivaltainen käyttäytyminen
– Sylkeminen tai haukkaaminen
– Tarkoituksellinen käsipeli, jolla estetään maali tai selkeä maalintekotilaisuus (paitsi maalivahti omalla alueellaan pelaten palloa)
– Selkeän maalintekotilaisuuden estäminen rikkomuksella tai käsipelillä (DOGSO)
– Loukkaava, pilkkaava tai uhkaava kielenkäyttö tai eleet
– Kaksi keltaista korttia samassa ottelussa (→ automaattinen punainen)

§ Häätö

Häädön saanut pelaaja on poistuttava kentältä välittömästi. Joukkue jatkaa yhdellä pelaajalla vähemmän. Vaihdettu pelaaja ei voi korvata häädetttyä pelaajaa.`,
  },
  {
    id: 'l12-3', lawId: 'law-12', difficulty: 'hard', xpReward: 40, xpRequired: 55,
    emoji: '🟥',
    title: 'Häätörikkomukset ja DOGSO',
    description: 'Suoraan häätöön johtavat teot.',
    questionIds: ['q12-9','q12-10','q12-11','q12-12','q12-21','q12-22'],
    ruleText: `§ DOGSO – selkeän maalintekotilaisuuden estäminen (Sääntö 12)

DOGSO (Denial of an Obvious Goal-Scoring Opportunity) tarkoittaa, että pelaaja estää vastustajalle ilmeisen ja selkeän mahdollisuuden tehdä maali. Tuomarin on harkittava neljää tekijää:

1. Etäisyys maaliin – kuinka lähellä maalia hyökkääjä oli?
2. Suunta maaliin – liikkuiko hyökkääjä kohti maalia?
3. Pallon hallinta – oliko hyökkääjällä todellinen mahdollisuus ottaa pallo hallintaan?
4. Puolustajien sijainti – pystyivätkö puolustajat estämään maalin?

§ DOGSO rangaistusalueella vs. ulkopuolella

Rangaistusalueen ulkopuolella: DOGSO johtaa aina punaiseen korttiin ja suoraan vapaapotkuun.

Rangaistusalueella: DOGSO johtaa rangaistuspotkuun. Kortti voi olla keltainen (ei häätö), jos rikkomus tapahtuu pallon kanssa ja pelaaja yritti pelata palloa.

§ Vakava pelirikos (Serious Foul Play)

Vakava pelirikos tarkoittaa taklausta tai haastamista vastustajaan suurella voimalla tai vaarantaen toisen pelaajan turvallisuuden. Tämä johtaa aina suoraan punaiseen korttiin, riippumatta pallosta tai asemasta.

§ Väkivaltainen käyttäytyminen

Väkivaltainen käyttäytyminen (violent conduct) tarkoittaa tarkoituksellista väkivaltaa pallottomassa tilanteessa. Myös sylkeminen, haukkaaminen ja väkivaltainen ele johtavat punaiseen korttiin.`,
  },

  // ── LAW 13 ───────────────────────────────────────────────
  {
    id: 'l13-1', lawId: 'law-13', difficulty: 'medium', xpReward: 25, xpRequired: 0,
    emoji: '🦶',
    title: 'Vapaapotkut',
    description: 'Suorat ja epäsuorat vapaapotkut.',
    questionIds: ['q13-1','q13-2','q13-3','q13-4','q13-5','q13-6','q13-7','q13-8'],
    ruleText: `§ Suora vapaapotkut (Sääntö 13)

Suorasta vapaapotkusta voidaan tehdä maali suoraan vastustajan maaliin ilman toisen pelaajan kosketusta. Suorat vapaapotkut tuomitaan Lain 12 mukaisista rikkomuksista.

§ Epäsuora vapaapotkut

Epäsuorasta vapaapotkusta ei voi tehdä maalia suoraan. Pallon on koskettava toista pelaajaa ennen maalia. Tuomari ilmaisee epäsuoran vapaapotkun pitämällä käden ylhäällä koko tilanteen ajan, kunnes pallo on liikkunut.

Epäsuora vapaapotkupiste annetaan kun:
– Maalivahti pitää palloa kädessä yli 6 sekuntia
– Maalivahti koskettaa palloa uudelleen ennen kuin joku muu on koskenut
– Pelataan tahallaan jalalla takaisin maalivahdille (back-pass)
– Sisäänheitosta suoraan maalivahdille käsiin

§ Vapaapotkun suorittaminen

Vastustajat on oltava vähintään 9,15 m (10 jaardia) pallosta, kunnes pallo on pelissä. Potkija ei saa koskea palloon toistamiseen ennen kuin joku muu on koskenut siihen. Vapaapotkun voi suorittaa mihin suuntaan tahansa.

§ Etäisyyden laiminlyönti

Jos vastustaja asettuu alle 9,15 m päähän vapaapotkusta, hän saa keltaisen kortin.`,
  },

  // ── LAW 14 ───────────────────────────────────────────────
  {
    id: 'l14-1', lawId: 'law-14', difficulty: 'medium', xpReward: 30, xpRequired: 0,
    emoji: '🎯',
    title: 'Rangaistuspotku',
    description: 'Rangaistuspotkun säännöt tarkkaan.',
    questionIds: ['q14-1','q14-2','q14-3','q14-4','q14-5','q14-6','q14-7','q14-8'],
    ruleText: `§ Rangaistuspotkun myöntäminen (Sääntö 14)

Rangaistuspot tuomitaan, kun rikkomus, josta normaalisti tulisi suora vapaapotkupiste, tapahtuu pelaajan omassa rangaistusalueessa, kun pallo on pelissä.

§ Rangaistuspotkun suorittaminen

Pallo asetetaan rangaistuspisteelle (11 m maaliviivasta). Potkiva pelaaja on tunnistettava. Maalivahti seisoo maaliviivaviivalla pylväiden välissä ja voi liikkua sivusuunnassa ennen potkua, mutta ei saa astua eteen ennen kuin pallo on potkaistu.

Kaikki muut pelaajat (paitsi potkija ja maalivahti) ovat: rangaistusalueen ulkopuolella, vähintään 9,15 m pallosta ja rangaistuskaaren takana.

§ Maalivahdin sääntörikkomus

Jos maalivahti rikkoo sääntöjä (esim. astuu eteenpäin ennen potkua) eikä maalia tehdä: rangaistuspot toimitetaan uudelleen. Jos maali tehdään: maali hyväksytään.

§ Potkijan sääntörikkomus

Jos potkija rikkoo sääntöjä (esim. kaksoisliike petoksena) ja pallo menee maaliin: maali ei hyväksytä, annetaan epäsuora vapaapotkupiste maalivahdin joukkueelle. Jos pallo ei mene maaliin: maalivieritys tai rangaistuspot uudelleen riippuen rikkomuksen laadusta.

§ Muiden pelaajien sääntörikkomus

Jos hyökkäävä pelaaja rikkoo rajoja ja maali tehdään: rangaistuspot uudelleen. Jos puolustava pelaaja rikkoo rajoja ja maalia ei tehdä: rangaistuspot uudelleen.`,
  },

  // ── LAW 15 ───────────────────────────────────────────────
  {
    id: 'l15-1', lawId: 'law-15', difficulty: 'easy', xpReward: 20, xpRequired: 0,
    emoji: '🤾',
    title: 'Sisäänheitto',
    description: 'Sisäänheiton tekniikka ja säännöt.',
    questionIds: ['q15-1','q15-2','q15-3','q15-4'],
    ruleText: `§ Sisäänheitto (Sääntö 15)

Sisäänheitto annetaan, kun pallo on kokonaan ylittänyt sivurajan maassa tai ilmassa. Sisäänheiton suorittaa vastustajajoukkue siitä kohdasta, missä pallo ylitti sivurajan.

§ Sisäänheiton tekniikka

Sisäänheittäjän on: seistävä sivurajan ulkopuolella tai tasan viivalla, pidettävä pallo molemmilla käsillä ja heitettävä se pään takaa, pitettävä molemmat jalat maassa heittohetkellä.

§ Maali sisäänheitosta

Sisäänheitosta ei voi tehdä maalia suoraan. Jos pallo heitetään suoraan vastustajan maaliin: annetaan maalivieritys. Jos pallo heitetään suoraan omaan maaliin: annetaan kulmapotkupiste.

§ Paitsio sisäänheitosta

Sisäänheitosta ei voi syntyä paitsiota suoraan. Paitsiota ei tuomita kun sisäänheittäjän joukkuekaveri vastaanottaa pallon suoraan sisäänheitosta.

§ Uudelleen koskeminen

Sisäänheittäjä ei saa koskea palloon toistamiseen ennen kuin joku muu pelaaja on koskenut siihen. Rikkomuksesta annetaan epäsuora vapaapotkupiste vastustajalle.`,
  },

  // ── LAW 16 ───────────────────────────────────────────────
  {
    id: 'l16-1', lawId: 'law-16', difficulty: 'easy', xpReward: 20, xpRequired: 0,
    emoji: '🧤',
    title: 'Maalivieritys',
    description: 'Maalivierityksen suorittaminen.',
    questionIds: ['q16-1','q16-2','q16-3','q16-4'],
    ruleText: `§ Maalivieritys (Sääntö 16)

Maalivieritys annetaan, kun koko pallo on ylittänyt maaliviivaviivan (maalin ohi) ja hyökkäävä joukkue kosketti palloon viimeksi. Maalivierityksen suorittaa maalivahti.

§ Maalivierityksen suorittaminen

Maalivahti potkaisi pallon maalialueelta. Vastustajat pysyvät rangaistusalueen ulkopuolella, kunnes pallo on pelissä (ylittänyt rangaistusalueen rajan).

§ Pallo pelissä

Pallo on pelissä, kun maalivahti on potkaissut sen rangaistusalueen rajan yli. Pelaajat voivat liikkua rangaistusalueelle heti tämän jälkeen.

§ Omaan maaliin ei voi tehdä suoraan

Jos maalivieritys menee suoraan omaan maaliin ilman toisen pelaajan kosketusta, annetaan kulmapotkupiste vastustajalle. Maalivierityksestä voidaan tehdä maali suoraan vastustajan maaliin.

§ Uudelleen koskeminen

Maalivahti ei saa koskea palloon toistamiseen käsillään ennen kuin joku muu on koskenut palloon. Rikkomuksesta annetaan epäsuora vapaapotkupiste.`,
  },

  // ── LAW 17 ───────────────────────────────────────────────
  {
    id: 'l17-1', lawId: 'law-17', difficulty: 'easy', xpReward: 20, xpRequired: 0,
    emoji: '📐',
    title: 'Kulmapotkut',
    description: 'Kulmapotkun suorittaminen.',
    questionIds: ['q17-1','q17-2','q17-3','q17-4'],
    ruleText: `§ Kulmapotkupiste (Sääntö 17)

Kulmapotkupiste annetaan, kun koko pallo on ylittänyt maaliviivaviivan (maalin ohi) ja puolustava joukkue kosketti palloon viimeksi.

§ Kulmapotkun suorittaminen

Pallo asetetaan kulmakaaren sisäpuolelle tai sen reunaan. Kulmapiste on pallo kentän kulmaan merkityn 1 metrin säteisen kaaren sisällä. Lippu jätetään paikoilleen. Vastustajien on oltava vähintään 9,15 m pallosta, kunnes se on pelissä.

§ Maali kulmapotkusta

Kulmapotkusta voidaan tehdä maali suoraan vastustajan maaliin ("olympialainen kulmapotkupiste"). Jos pallo menee suoraan omaan maaliin kulmapotkusta, annetaan kulmapotkupiste vastustajalle.

§ Paitsio kulmapotkusta

Kulmapotkusta ei voi syntyä paitsioa suoraan.

§ Uudelleen koskeminen

Kulmapotkun suorittanut pelaaja ei saa koskea palloon toistamiseen ennen kuin joku muu on koskenut. Rikkomuksesta annetaan epäsuora vapaapotkupiste vastustajalle.`,
  },

  // ── LAW 18 ───────────────────────────────────────────────
  {
    id: 'l18-1',
    lawId: 'law-18',
    title: 'Kauden 2024–25 muutokset',
    description: 'Uudet IFAB-sääntömuutokset ja tarkennukset kaudelle 2024–25',
    emoji: '📋',
    difficulty: 'medium' as const,
    xpReward: 40,
    xpRequired: 0,
    questionIds: ['q18-1','q18-2','q18-3','q18-4','q18-5','q18-6','q18-7','q18-8','q18-9','q18-10','q18-11','q18-12'],
    ruleText: `§ IFAB-sääntömuutokset 2024–25

IFAB (International Football Association Board) vahvistaa jalkapallon säännöt vuosittain. Alla ovat keskeisimmät muutokset ja selvennykset kaudelle 2024–25.

§ Käsipeli – olkapää (Sääntö 12)

Olkapää (hartialinja) ei koskaan ole käsi. IFAB on selventänyt, että käsi alkaa hartialinjasta alaspäin sormenpäihin. Kaikki pallon kontaktit olkapäähän ovat laillisia riippumatta asennosta.

§ Tahaton käsipeli ennen maalia (Sääntö 12)

Jos hyökkääjä (tai hänen joukkuetoverinsa) koskee palloon tahattomasti käteen välittömästi ennen maalia, maalia ei hyväksytä. Tahaton käsipeli ei itsessään johda rangaistuspotkuun – ainoastaan maali hylätään.

§ DOGSO rangaistusalueella – pehmeä DOGSO (Sääntö 12)

Kun puolustaja tekee DOGSO-rikkomuksen rangaistusalueella JA yritti pelata palloa (ei pelkästään taklaata vastustajaa), seuraamus on keltainen kortti – ei punainen. Joukkue saa kuitenkin rangaistuspotkun. Jos puolustaja ei yrittänyt pelata palloa, seuraamus on edelleen punainen kortti.

§ Rangaistuspot – maalivahdin asema (Sääntö 14)

Maalivahti saa liikkua sivusuunnassa viivalla ennen rangaistuspotkua. Eteenpäin liikkuminen ennen kosketusta on kiellettyä. Maalivahdin häirintä (epänormaalit liikkeet, äänet) johtaa varoitukseen, ja jos pallo ei mene maaliin, potku toimitetaan uudelleen.

§ Tekninen alue (Sääntö 5)

Joukkueen viralliselle henkilölle (valmentaja, avustajat jne.) voidaan näyttää keltainen tai punainen kortti epäasiallisesta käytöksestä tekniseltä alueelta.

§ Sisäänheitto – jalkojen asento (Sääntö 15)

Heittäjällä on oltava osa molemmista jaloista sivulinjan päällä tai sen ulkopuolella heittöhetkellä. Tämä on yksi yleisimmistä sisäänheittovirheistä, joihin tuomareiden on kiinnitettävä erityistä huomiota.

§ Samanaikaiset rikkomukset rangaistuspotkussa (Sääntö 14)

Jos sekä maalivahti että potkija rikkovat samanaikaisesti rangaistuspotkussa, potku toimitetaan aina uudelleen – riippumatta siitä, kumman rikkomus oli vakavampi.`,
  },
];

// ── Lookup maps ───────────────────────────────────────────────

export const LESSON_MAP: Record<string, Lesson> =
  Object.fromEntries(LESSONS.map(l => [l.id, l]));

export const LAW_MAP: Record<string, FootballLaw> =
  Object.fromEntries(LAWS.map(l => [l.id, l]));
