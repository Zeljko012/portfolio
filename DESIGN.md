# DESIGN.md: Željko Prović portfolio

Svetla verzija rasporeda sa dusanzdravkovic.com (dizajn korišćen uz Dušanovu dozvolu). Belo i svetle lavanda nijanse, jedan indigo akcenat, telefoni kao glavni vizuali.

## Boje (`src/styles/global.css`, `@theme`)

| Token | Vrednost | Upotreba |
|---|---|---|
| `bg` | `#fbfbfc` | pozadina strane |
| `surface` | `#ffffff` | kartice, naizmenične sekcije |
| `mist` | `#f3f3f6` | mehurići agenta, okviri koraka |
| `ink` | `#0e0e12` | tekst, glavno dugme |
| `mute` | `#5b5b66` | sporedni tekst (≥4.5:1 na beloj) |
| `faint` | `#8a8a95` | drugi red naslova, sitne napomene (samo krupan tekst) |
| `line` | `rgb(14 14 18 / .09)` | linije i ivice |
| `accent` | `#4a40d4` | poruke kupca, ikone, istaknuti detalji |
| lavanda paneli | `#f3f2ff → #dcd8fb` | pozadina telefona, kontakt panel, istaknuta usluga |

## Tipografija

Switzer (Fontshare, self-hosted u `src/assets/fonts`, 400/500/600). Naslov 500, `letter-spacing: -0.04em`. Naslovi sekcija `.h2` u dva reda: drugi red `.soft` u `faint` boji. Font nema strelicu → i nerazdvojnu crticu, zato su strelice SVG.

## Pokret

- Hero: reči ulaze jedna po jedna (zamućenje 6px + pomak 12px + providnost).
- Sekcije: `[data-reveal]` isti efekat pri ulasku u ekran.
- Radovi: beskonačna traka, pauza na hover/fokus i dugmetom.
- Agent: razgovor u telefonu se odvija sam (kucanje, poruke, alati) dok je vidljiv, pa se ponavlja.
- Za koga: delatnosti se smenjuju na 4.5 s; klik ili tastatura zaustavlja automatiku.
- Sertifikat: prsten od crtica se okreće 140 s po krugu.
- Sve iza `prefers-reduced-motion: no-preference` i `html.js`; bez toga je sav sadržaj odmah vidljiv.

## Komponente

`Header`, `Hero`, `Work` (+`Devices` maketa laptop/telefon), `Agent`, `Who`, `Process`, `Cert`, `Services`, `About`, `Faq`, `Contact`, `Footer`, `Avatar` (fotografija iz `public/img/zeljko.jpg` ili inicijali).
