# 🎬 UzMovie — O'zbek Kino Sayti

UzMovie — zamonaviy kino sayti. React (frontend) + Node.js/Express (backend) + Claude AI.

---

## ⚠️ Muhim: Xatolar Tuzatildi

**Tuzatilgan muammolar:**
- ✅ `backend/src/routes/ai.js` — `x-api-key` va `anthropic-version` headerlari qo'shildi
- ✅ `.env.example` fayllari yaratildi
- ✅ API key yo'qligida aniq xato xabari

---

## 🚀 Ishga Tushirish

### 1-qadam: API Key olish

1. [console.anthropic.com](https://console.anthropic.com) ga kiring
2. **API Keys** bo'limidan yangi kalit yarating
3. Kalitni nusxa oling (boshida `sk-ant-...` bo'ladi)

---

### 2-qadam: Backend sozlash

```bash
cd uzmovie/backend
```

`.env` fayl yarating:
```bash
# Linux/Mac:
echo "ANTHROPIC_API_KEY=sk-ant-SIZNING_KALITINGIZ" > .env

# Windows (Command Prompt):
echo ANTHROPIC_API_KEY=sk-ant-SIZNING_KALITINGIZ > .env
```

Paketlarni o'rnating va ishga tushiring:
```bash
npm install
node src/index.js
```

✅ `http://localhost:5000` da ishlaydi.

---

### 3-qadam: Frontend sozlash

```bash
cd uzmovie/frontend
```

`.env` fayl yarating:
```bash
# Linux/Mac:
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

# Windows:
echo REACT_APP_API_URL=http://localhost:5000/api > .env
```

Paketlarni o'rnating va ishga tushiring:
```bash
npm install
npm start
```

✅ `http://localhost:3000` da ochiladi.

---

## 📁 Loyiha Tuzilishi

```
uzmovie/
├── backend/
│   ├── .env                    ← O'zingiz yaratasiz (API key)
│   ├── .env.example            ← Namuna
│   ├── package.json
│   └── src/
│       ├── index.js            ← Express server (port 5000)
│       └── routes/
│           ├── movies.js       ← Film API + mock DB
│           ├── search.js       ← Qidiruv API
│           └── ai.js           ← Claude AI API (TUZATILDI ✅)
│
└── frontend/
    ├── .env                    ← O'zingiz yaratasiz
    ├── .env.example            ← Namuna
    ├── package.json
    └── src/
        ├── App.js              ← Router
        ├── utils/api.js        ← API chaqiruvlar
        ├── components/         ← Navbar, Hero, MovieCard, Footer
        └── pages/              ← Home, Movies, MovieDetail, AiChat
```

---

## 🔧 VSCode da Ishlatish

### Kerakli kengaytmalar:
- **ES7+ React/Redux/React-Native snippets** — React snippetlar
- **Prettier** — Kod formatlash
- **ESLint** — Xatolarni ko'rsatish
- **DotENV** — .env fayllarni rang bilan ko'rsatish

### Terminal ochib ishga tushirish:
VSCode da `Ctrl+J` (Terminal) → Ikkita terminal oching:

**Terminal 1 (Backend):**
```bash
cd backend && npm install && node src/index.js
```

**Terminal 2 (Frontend):**
```bash
cd frontend && npm install && npm start
```

---

## 🌐 Brauzerda Ishlatish

Sayt ochilgandan so'ng:

| Sahifa | URL |
|--------|-----|
| Bosh sahifa | http://localhost:3000 |
| Filmlar | http://localhost:3000/movies |
| O'zbek filmlar | http://localhost:3000/movies?category=uzbek |
| AI Chat | http://localhost:3000/ai-chat |
| Film sahifasi | http://localhost:3000/movie/1 |

### API tekshirish (brauzer yoki Postman):
```
GET  http://localhost:5000/api/health
GET  http://localhost:5000/api/movies
GET  http://localhost:5000/api/movies/featured
GET  http://localhost:5000/api/movies/1
GET  http://localhost:5000/api/search?q=dune
POST http://localhost:5000/api/ai/recommend
POST http://localhost:5000/api/ai/describe
```

---

## 🛠️ Texnologiyalar

| Frontend | Backend |
|----------|---------|
| React 18 | Node.js + Express |
| React Router v6 | REST API |
| Lucide Icons | CORS |
| CSS Variables | Anthropic Claude API |

---

## ❗ Muammolar va Yechimlar

**"ANTHROPIC_API_KEY sozlanmagan" xatosi:**
→ `backend/.env` fayliga API kalitni qo'shing

**"Cannot find module" xatosi:**
→ `npm install` ni qayta ishga tushiring

**CORS xatosi:**
→ Backend ishlab turganligini tekshiring (`localhost:5000`)

**Frontend yuklanmayapti:**
→ `frontend/.env` faylida `REACT_APP_API_URL` ni tekshiring
