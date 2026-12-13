# Matematik åk 7–9 – interaktiv kurs

En interaktiv webbkurs i matematik för högstadiet (årskurs 7–9) som är kopplad till det centrala innehållet i Lgr22.

**Startsida:** *Matematikens hjältar*. Där finns fjorton matematiker med sina formler, interaktiva demos och spelet "Vem är vem?".

## Innehåll
- 43 lektioner i 7 moduler:
  - Tal och beräkningar
  - Algebra
  - Geometri
  - Samband och förändring
  - Sannolikhet och statistik
  - Problemlösning och modellering
  - Programmering i Python
- Varje lektion har en genomgång, lösta exempel, en interaktiv laboration och slumpade övningar på tre nivåer (ungefär E, C och A). Övningarna har ledtrådar och lösningar. Lektionen avslutas med en sammanfattning och en ordlista.
- Diagnos och självtest för varje modul, och ett slutprov för hela kursen.
- Formelsamling, ordlista och en lärarsida med en matris som kopplar lektionerna till Lgr22.
- Uppgiftsblad med facit som går att skriva ut.
- Riktig Python i webbläsaren via Pyodide. Uppdragen rättas automatiskt.

## Publicera med GitHub Pages
1. Skapa ett nytt repo, till exempel `Matematik79`.
2. Ladda upp **alla filer** i den här mappen till repots rot (Add file → Upload files).
3. Gå till Settings → Pages och välj *Deploy from a branch* → `main` / `/ (root)` → Save.
4. Efter någon minut finns kursen på `https://<användarnamn>.github.io/<repo>/`.

Kursen är helt statisk och behöver inget byggsteg. KaTeX och Pyodide laddas från cdn.jsdelivr.net. Elevernas framsteg sparas bara lokalt i webbläsaren (localStorage).

## Filer
| Fil | Innehåll |
|---|---|
| `index.html`, `hjaltar.js` | Startsidan Matematikens hjältar |
| `kurs.html` | Kursöversikt och framsteg |
| `lektion.html` | Lektionssidan (`lektion.html?id=3.7`) |
| `prov.html` | Diagnos, självtest och slutprov |
| `formler.html`, `ordlista.html`, `larare.html` | Formelsamling, ordlista och lärarsida |
| `kurs.js` | Motorn: rättning, övningar, laborationer och framsteg |
| `data-m1.js` … `data-m7.js` | Innehållet i modulerna |
| `python.js` | Python-miljön |
| `style.css` | Gemensam stil |

## Kursen som app (PWA)
Kursen kan installeras som en app och fungerar sedan utan internet. Python-delen kräver internet första gången den används.
- **iPhone/iPad:** öppna kursen i Safari → Dela → *Lägg till på hemskärmen*.
- **Android:** öppna kursen i Chrome och tryck på *Installera app* (eller på knappen *📲 Installera appen* på startsidan).
- **Dator:** öppna kursen i Chrome eller Edge och klicka på installera-ikonen i adressfältet.

Appfilerna är `manifest.json`, `sw.js`, `app.js` och ikonerna (`*.png`).
**När du ändrar något i kursen:** öka `VERSION` i `sw.js` (till exempel `matte79-v2`). Då hämtar de installerade apparna de nya filerna.
