# ⚽ FootballRules – Opi jalkapallon säännöt

Duolingo-inspiroitu oppimissovellus jalkapallon virallisten sääntöjen opiskeluun.

---

## 🚀 Käynnistys

### Vaatimukset
- **Node.js 18+** – lataa osoitteesta https://nodejs.org

### Asennusohjeet

```bash
# 1. Siirry projektikansioon
cd football-rules-app

# 2. Asenna riippuvuudet
npm install

# 3. Käynnistä kehityspalvelin
npm run dev
```

Sovellus aukeaa selaimeen osoitteessa **http://localhost:5173**

### Tuotantobuild

```bash
npm run build
npm run preview
```

---

## 🏗️ Arkkitehtuuri

```
src/
├── types/          # TypeScript-tyypit (Question, Lesson, Law, UserProgress…)
├── data/
│   ├── laws.ts     # 17 jalkapallon lakia + oppitunnit
│   ├── questions.ts # ~130 kysymystä kaikista laeista
│   └── levels.ts   # XP-tasorakenne (10 tasoa)
├── store/
│   └── useStore.ts # Zustand-tila (pysyvä localStorage:ssa)
├── utils/
│   ├── pdfParser.ts      # PDF.js-pohjainen PDF-parseri
│   └── sound.ts          # Web Audio API -äänitehosteet
├── components/
│   ├── ui/               # Badge, Modal, ProgressBar
│   ├── exercises/        # MultipleChoice, TrueFalse, FillBlank, Situation + QuestionCard
│   ├── game/             # LivesIndicator, XPBar, StreakCounter, FeedbackOverlay, XPPopup
│   └── layout/           # Header, BottomNav, LessonHeader
└── pages/
    ├── Home/             # Aloitussivu, yhteenveto
    ├── Learn/            # Oppituntiluettelo, lakikohtaiset osiot
    ├── Lesson/           # Aktiivinen oppitunti + suoritusruutu
    ├── Review/           # Kertaustila (kaikki / heikot / kausi)
    ├── Profile/          # Profiili, tilastot, asetukset
    ├── Admin/            # PDF-lataus ja versiointi
    └── Onboarding/       # Aloitusopastus uusille käyttäjille
```

### Teknologipino

| Teknologia | Käyttötarkoitus |
|---|---|
| **React 18** + **TypeScript** | UI-kehys |
| **Vite** | Build-työkalu |
| **Tailwind CSS** | Tyylitys |
| **Framer Motion** | Animaatiot |
| **Zustand** | Tilanhallinta (localStorage persist) |
| **React Router v6** | Navigointi |
| **PDF.js (pdfjs-dist)** | PDF-parsiminen admin-tilassa |
| **Web Audio API** | Äänitehosteet (ei ulkoisia tiedostoja) |

---

## 🎮 Ominaisuudet

### Oppiminen
- **17 lakia**, jaettu **22 oppituntiin** eri vaikeustasoilla
- **~130 kysymystä**: monivalinta, tosi/epätosi, täydennys, tilannekysymykset
- Vaikeutaso kasvaa oppitunneittain (helppo → vaikea)

### Pelimekaniikat
- **XP-pisteet** jokaisesta oikeasta vastauksesta
- **10-tasoinen tasorakenne** (Aloittelija → Jalkapallolegenda)
- **5 elämää** – väärä vastaus vie yhden (palautuu 30 min / elämä)
- **Päivittäinen putki** – pelaa joka päivä pitääksesi putkesi
- Välitön palaute + selitys jokaisen vastauksen jälkeen
- Animaatiot ja äänitehosteet

### Kertaus
- **Kaikki säännöt** – sekoitettu järjestys
- **Heikot osa-alueet** – kohdennettu kertaus (spaced repetition -logiikka)
- **Kausikertaus** – täydellinen läpikäynti talvitauon jälkeen

### Admin
- Lataa uusi PDF (esim. IFAB Laws of the Game)
- PDF parsitaan automaattisesti osioiksi
- Versiointi: käyttäjän edistyminen säilyy päivitettäessä

### Käyttökokemus
- Mobile-first, responsiivinen
- Tumma tila / vaalea tila
- Aloitusopastus uusille käyttäjille
- Profiili + tilastot

---

## 📄 Sisällön lisääminen

Voit lisätä omia kysymyksiä `src/data/questions.ts`-tiedostoon:

```typescript
{
  id: 'q-uusi-1',
  type: 'multiple-choice',   // | 'true-false' | 'fill-blank' | 'situation'
  difficulty: 'easy',        // | 'medium' | 'hard'
  lawId: 'law-12',
  lessonId: 'l12-1',
  question: 'Kysymys tähän?',
  options: ['A', 'B', 'C', 'D'],
  correctAnswer: 0,           // indeksi tai merkkijono
  explanation: 'Selitys oikeasta vastauksesta.',
  xpReward: 10,
}
```

---

*Kehitetty Claude Coden avulla – huhtikuu 2025*
