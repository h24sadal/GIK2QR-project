# Projektrapport: Glow & Care

## Sammanfattning

Glow & Care är en webbaserad webbshop för skönhets- och hudvårdsprodukter. Besökaren kan bläddra bland produkter, filtrera efter kategori, läsa produktinformation och lägga varor i en kundvagn. Gränssnittet kan växlas mellan svenska och engelska. Språkvalet sparas i webbläsaren.

Projektet består av en React-klient och ett Express-API. API:t använder Sequelize för att kommunicera med en MySQL-databas.

## Syfte

Syftet är att erbjuda en enkel och tydlig webbshop där produkter och kundvagn hanteras via ett webbgränssnitt. Projektet demonstrerar hur en frontend kan kommunicera med ett REST-API och hur produkt-, användar-, recensions- och kundvagnsdata kan lagras i en relationsdatabas.

## Funktioner

- Visa produkter och filtrera dem efter hudvård, kroppsvård, parfym och ansiktsvård.
- Visa produktdetaljer, betyg och recensioner.
- Skapa, redigera och ta bort produkter.
- Lägga till varor i kundvagnen, ändra antal och ta bort varor.
- Visa rad- och totalsummor i kundvagnen.
- Visa ett kassaflöde med namn, adress och val av betalningsmetod.
- Växla gränssnittets texter mellan svenska och engelska. Valet sparas lokalt i webbläsaren.
- Visa en reservruta när en produktbild saknas eller inte kan laddas.

Produktnamn, beskrivningar och recensioner hämtas från databasen och översätts inte automatiskt när gränssnittsspråket ändras.

## Teknik och arkitektur

### Frontend

Frontend ligger i mappen `client` och är byggd med React och Vite. Bootstrap används för layout och komponenter, och Bootstrap Icons används för ikoner. `src/App.jsx` hanterar sidnavigering, medan sidor och återanvändbara komponenter finns under `src/pages` och `src/components`. API-anrop är samlade i `src/services/api.js`. Språktexter och språkval hanteras i `src/i18n.jsx`.

### Backend

Backend ligger i mappen `server` och använder Express för HTTP-rutter. API:t har separata rutter för produkter, recensioner, kundvagn och användare. Sequelize modellerar datan och `mysql2` kopplar applikationen till MySQL. Servern kör på port 5000.

### Datamodell

Databasen innehåller modellerna `User`, `Product`, `Review`, `Cart` och `CartItem`. En produkt kan ha flera recensioner och kundvagnsrader. En användare kan ha en kundvagn och flera recensioner. Kundvagnsraden kopplar en produkt till en kundvagn och sparar antalet.

## Användarflöde

Besökaren öppnar startsidan och kan välja en produktkategori eller gå till hela produktlistan. Från ett produktkort går det att öppna detaljer, läsa recensioner och lägga produkten i kundvagnen. Kundvagnssidan hämtar pris, bild och antal från API:t och visar totalsumman. Språkväljaren i navigeringsfältet ändrar gränssnittets språk utan att lämna sidan.

## Köra projektet lokalt

För lokal körning behövs Node.js och en MySQL-server med databasen `webshoping`.

1. Starta MySQL-tjänsten.
2. I terminal 1, gå till `server` och kör `npm.cmd start`. API:t startar på `http://localhost:5000`.
3. I terminal 2, gå till `client` och kör `npm.cmd run dev -- --host 127.0.0.1 --port 5174 --strictPort`.
4. Öppna `http://127.0.0.1:5174` i webbläsaren.

## Begränsningar och fortsatt arbete

- Kassan är en prototyp. Den visar ett formulär och en orderöversikt men skapar ingen beställning i databasen och genomför ingen riktig betalning.
- Språkväxlingen översätter gränssnittet, men inte produkt- och recensionsinnehåll från databasen.
- Projektet använder ett testkonto med användar-ID 1. Inloggning och behörighetskontroll är inte implementerade.
- Databaslösenord finns för närvarande i `server/config/config.json`. Innan projektet publiceras på GitHub ska hemligheter flyttas till lokal miljökonfiguration och uteslutas från Git.
- Arbetsmappen är inte kopplad till ett Git-repo ännu.

## Slutsats

Glow & Care innehåller grunderna till en fullstack-webbshop: produktkatalog, recensioner, kundvagn, MySQL-lagring och ett tvåspråkigt gränssnitt. Nästa lämpliga steg är att flytta databashemligheter till lokal miljökonfiguration, lägga till inloggning och behörigheter samt implementera beställningslagring om kassan ska användas som mer än en demonstration.
MVH Sadiya
