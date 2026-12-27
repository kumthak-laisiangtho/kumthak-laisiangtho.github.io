# 2027 New Year Bible Verse For You / 2027 Nang Ading Kumthak Laisiangtho Mun / 2027 Nytt År Bibel Vers För Dig

Realtidsapp för att lotta ut årsord/bibelverser för 2027. Admin skapar en
session med kod + QR-kod, deltagarna registrerar sig själva med namn och
porträttbild, admin styr turordningen, var och en drar sin unika vers på sin
egen enhet och designar sedan sitt minneskort som laddas ner som JPG.

**Stack:** Vue 3 (Composition API, `<script setup>`), Vite, Tailwind CSS,
Vue Router (HashHistory), Supabase (Postgres + Realtime), html2canvas, qrcode.

## Filstruktur

```
├── .github/workflows/deploy.yml   # GitHub Pages-deploy
├── .env.example                   # Supabase-nycklar (mall)
├── schema.sql                     # Kör i Supabase SQL Editor
├── index.html
├── vite.config.js                 # base för GitHub Pages
├── tailwind.config.js
└── src/
    ├── main.js
    ├── App.vue
    ├── style.css
    ├── router/index.js            # HashHistory (fungerar på Pages)
    ├── data/verses.js             # 201 verser: SFB15 (svenska), NKJV (engelska), TBR17 (Zopau) – redigera/översätt fritt
    ├── lib/
    │   ├── supabase.js            # klient från .env
    │   ├── api.js                 # sessioner, deltagare, dragning, Realtime
    │   └── image.js               # bildkomprimering i webbläsaren
    ├── composables/useSession.js  # live-synkad session + deltagare
    ├── components/
    │   ├── Avatar.vue
    │   └── CardDesigner.vue       # teman, typsnitt, JPG-export (scale 3)
    └── views/
        ├── HomeView.vue           # skapa session / gå med med kod
        ├── AdminView.vue          # QR, turordning ↑↓, ta bort, Nästa person →
        ├── ParticipantView.vue    # registrering, väntrum, dragning, designer
        └── DisplayView.vue        # projektor/TV-vy
```

## 1. Supabase (en gång)

1. Skapa ett projekt på [supabase.com](https://supabase.com).
2. Öppna **SQL Editor**, klistra in hela `schema.sql` och kör den.
   Den skapar `sessions` och `participants`, slår på Row Level Security med
   öppna policyer för anon-nyckeln, aktiverar Realtime för båda tabellerna
   och lägger ett unikt index så samma vers aldrig kan dras två gånger i
   samma session.
3. Gå till **Project Settings → API** och kopiera **Project URL** och
   **anon public**-nyckeln.

Porträttbilder komprimeras i webbläsaren (max 720 px, JPEG) och sparas som
base64 i `participants.avatar_url` — ingen Storage-bucket behövs.

> **Säkerhet:** appen har ingen inloggning; sessionskoden är den delade
> hemligheten. Alla som känner till koden kan se och ändra sessionen, så
> dela bara koden med din grupp och skapa en ny session för varje tillfälle.
> Anon-nyckeln är publik av design och får ligga i frontend/GitHub Secrets.

## 2. Kör lokalt

```bash
npm install
cp .env.example .env   # fyll i VITE_SUPABASE_URL och VITE_SUPABASE_ANON_KEY
npm run dev
```

Öppna adressen Vite skriver ut (oftast http://localhost:5173).
Testa gärna med tre flikar/enheter: Admin, Deltagare och Projektorvy —
allt synkas direkt via Realtime.

## 3. Deploya på GitHub Pages

1. Skapa ett repo på GitHub och pusha projektet till `main`:

   ```bash
   git init
   git add .
   git commit -m "Årsord 2027"
   git branch -M main
   git remote add origin https://github.com/<användare>/<repo>.git
   git push -u origin main
   ```

2. I repot: **Settings → Secrets and variables → Actions → New repository
   secret**, lägg till båda:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

3. **Settings → Pages → Build and deployment → Source: GitHub Actions**.

4. Pusha igen (eller kör workflowen manuellt under **Actions**).
   Workflowen bygger med rätt `base` automatiskt: `/` för ett
   `<användare>.github.io`-repo, annars `/<repo>/`. Routingen använder
   HashHistory (`#/join/ABC123`), så delade länkar och omladdning fungerar
   utan server-omskrivningar.

Sidan blir tillgänglig på `https://<användare>.github.io/<repo>/`
(eller `https://<användare>.github.io/` för ett user-repo).

## Så används den

1. **Admin** trycker *Skapa ny session* → får kod, QR-kod och länkar.
2. **Deltagare** skannar QR-koden (eller skriver koden), anger namn och
   laddar upp/tar en bild, och hamnar i väntrummet.
3. **Admin** justerar turordningen med ↑/↓, tar bort vid behov, öppnar
   projektorvyn på TV:n och trycker *Starta lottningen*.
4. Den som står på tur ser **Slumpa mitt årsord** på sin egen enhet.
   Efter en kort spänningsanimation avslöjas versen (aldrig en dubblett).
5. Direkt efteråt öppnas kortdesignern: tema, typsnitt, textfärg,
   bildstorlek/zoom/läge, ramform och textstorlekar — med live-förhandsvisning.
   **Spara min bild (JPG)** laddar ner kortet i 1200×1500 px.
6. **Admin** trycker *Nästa person →* tills alla har dragit.

## Anpassa

- **Verser:** redigera `src/data/verses.js` (lägg till fler om gruppen är
  större än 40 — varje `id` måste vara unik).
- **Årtal/texter:** sök efter `2027` i `src/`.
- **Teman i designern:** `themes`-listan i `src/components/CardDesigner.vue`.
