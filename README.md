# Freelancer-Kataloqu

React + Vite ilə qurulmuş sadə profil kartı tətbiqi.

## Texnologiyalar

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/)

## Quraşdırma

```bash
npm install
```

## İstifadə

| Əmr | Təsvir |
|-----|--------|
| `npm run dev` | Dev serveri başlat (http://localhost:5173) |
| `npm run build` | Production build (`dist/`) |
| `npm run preview` | Build-i yerli serverdə önizlə |

## Layihə strukturu

```
my_app/
├── public/
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── WhoAmI.jsx      # Profil kartı komponenti
│   │   └── WhoAmI.css
│   ├── pages/
│   │   └── Home.jsx        # Ana səhifə
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```
