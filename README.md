# Portfolio: Željko Prović

Astro + TypeScript + Tailwind, hosting na Vercel-u, kontakt forma preko Resend-a.

## Lokalno pokretanje

```powershell
cd "C:\Users\Zeljko\Desktop\PF\portfolio"
npm install
npm run dev
```

Sajt je na http://localhost:4321 (srpski) i http://localhost:4321/en/ (engleski).

Za proveru kontakt forme lokalno: kopiraj `.env.example` u `.env` i upiši `RESEND_API_KEY`.

## Gde se šta menja

| Šta | Fajl |
|---|---|
| Sav tekst, srpski | `src/i18n/sr.ts` |
| Sav tekst, engleski | `src/i18n/en.ts` |
| Mejl, telefon, linkovi | `src/site.ts` |
| Fotografija za „O meni“ | ubaci `public/img/zeljko.jpg` (kvadratna, bar 640×640); inicijali ŽP nestaju sami |
| Screenshot-ovi radova | `src/assets/img/` (juta.png, lumora.png) |
| Sertifikat i pismo (PDF) | `public/docs/` |
| Domen sajta (SEO, sitemap) | `astro.config.mjs` (`SITE`) i `public/robots.txt` |
| OG slike za deljenje | `public/og.png`, `public/og-en.png` |

## Postavljanje na Vercel (radiš sam)

1. **GitHub repozitorijum.** Na github.com napravi novi prazan repozitorijum (npr. `portfolio`), pa u ovom folderu:
   ```powershell
   git add -A
   git commit -m "Portfolio sajt"
   git branch -M main
   git remote add origin https://github.com/Zeljko012/portfolio.git
   git push -u origin main
   ```
2. **Vercel projekat.** vercel.com → Add New → Project → izaberi `portfolio` repozitorijum → Framework: Astro (prepoznaje sam) → Deploy.
3. **Resend ključ.** U Vercel projektu: Settings → Environment Variables → dodaj `RESEND_API_KEY` (Production i Preview) → Redeploy.
   - Dok ne potvrdiš svoj domen u Resend-u, mejlovi stižu sa `onboarding@resend.dev` (to je u redu za početak; Resend sa te adrese šalje samo na mejl naloga).
   - Kad potvrdiš domen u Resend-u, dodaj i `RESEND_FROM` = `Portfolio <kontakt@tvojdomen.com>`.
4. **Domen.** Ako kupiš domen (npr. `zeljkoprovic.com`): Vercel → Settings → Domains → Add → upiši domen i kod registra domena podesi DNS zapise koje Vercel pokaže (A zapis `76.76.21.21` za koren i CNAME `cname.vercel-dns.com` za `www`).
5. **Posle domena.** U `astro.config.mjs` zameni `https://zeljkoprovic.vercel.app` pravim domenom (ili na Vercel-u dodaj promenljivu `SITE_URL`), isto i u `public/robots.txt`, pa push. Bez toga kanonski linkovi i sitemap pokazuju na Vercel adresu.

## Pregled na GitHub Pages

Statička verzija za deljenje: https://zeljko012.github.io/portfolio/ (kontakt forma tu ne šalje poruke; radi tek na Vercel-u).
Posle izmena ponovo objavi pregled iz Git Bash-a:

```bash
bash deploy-pages.sh
```
