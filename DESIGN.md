# DESIGN.md: Željko Prović portfolio

Raspored i stil po uzoru na Framer šablon AdScale (adscale.framer.website), prilagođen AI asistentima i sajtovima za male firme. Kod, ilustracije, znak i tekst su sopstveni; ništa nije preuzeto iz šablona.

## Boje (`src/styles/global.css`, `@theme`)

| Token | Vrednost | Upotreba |
|---|---|---|
| `bg` | `#f7f7f7` | pozadina strane i unutrašnje pločice |
| `surface` | `#ffffff` | kartice |
| `ink` | `#1a1a1a` | tekst, tamno dugme, tamni paneli |
| `mute` | `#66666c` | sporedni tekst |
| `accent` | `#7a45f5` | istaknuta dugmad, ikonice, telefon |

## Tipografija

Inter (display rez, varijanta slova „a“ `cv11`) 400 za naslove, tesan razmak. Jedna reč u naslovu je Source Serif 4 kurziv: u `src/i18n` se piše između zvezdica, `*reč*`. Oba fonta su OFL, self-hosted i skraćena na srpska i engleska slova.

## Oblik

Kartice `2rem`, unutrašnje pločice `1.25rem`, dugmad `0.85rem`, oznake sekcija `.pill`.

## Pokret

- Naslovi (`Words.astro`): reč po reč izlazi iz zamućenja.
- Hero: na 3 s stiže novo obaveštenje, ostala se pomeraju naviše.
- Proces: ljubičasti signal putuje linijama ka znaku.
- Radovi: beskonačna traka; staje samo na dugme za pauzu.
- Agent i Za koga: razgovor i delatnosti se smenjuju sami.
- Sve je iza `prefers-reduced-motion` i `html.js`.

## Komponente

`Header`, `Hero`, `Tools`, `Offer` (usluge i brojke), `Work`, `Process`, `Agent`, `Who`, `Cert`, `Services` (cene), `About` (fotografija iz `public/img/zeljko.jpg` ili inicijali), `Faq`, `Contact`, `Footer`; zajedničko: `SectionHead`, `Words`, `Mark`.
