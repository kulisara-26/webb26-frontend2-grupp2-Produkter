TKSO Shop 🛍️
1. Om projektet
TKSO Shop är en webbshop byggd med React och Vite. I webbshoppen kan användaren utforska produkter, söka efter produkter, visa produktdetaljer och lägga till produkter i en favoritlista.
Projektet använder DummyJSON API för att hämta produktinformation.
API: https://dummyjson.com/products
2. En person skapar installation och start av projektet
-Steg 1 – Skapa en projektmapp
-Steg 2 - Öppna VS-code och öppna terminal
-Steg 3 - Starta ett nytt React Projekt
npm create vite@latest .
React -> Javascript + ReactCompiler -> ESLint -> Yes 
npm install react-router-dom@6.3 
npm run dev  för att öppna sedan adressen som visas i terminalen, vanligtvis:   http://localhost:5173
-Steg 4 -Skapa header och foot components. 
-Steg 5 -Skapa ett gemensamt repo på GitHub och  bjuder in övriga som collaborators.
-Steg 6 -Gruppmedlemmar kopiera URL från Github:
Öppna View och gå till Command palette..
väljer clone
Öppna terminalen.
Kör npm install.
Kör npm run dev.
3. Gruppmedlemmar och roller
Gruppmedlem
Roll 1 kulisara raksawong
Startsida och produktlista
Roll 2 Salma
Produktsida och produktdetaljer
Roll 3 Ola
Sökfunktion
Roll 4 Tugce
Favoriter

4. Komponent Kontrakt
Card
Card är en återanvändbar komponent som visar produkter från API:et. Komponenten används på flera sidor, exempelvis startsidan och söksidan.
Prop:
 en array med produkter som skickas från den komponent som använder Card. Om ingen array skickas används en tom array som standardvärde.
Card visar följande produktinformation:
- Produktbild
- Varumärke
- Produktnamn
- Pris
Varje produkt har en unik key baserad på produktens ID.
När användaren klickar på en produkt navigeras användaren till produktens detaljsida via React Router (NavLink).
<Card products={products} />
**showFavoriteButton**

En boolean-prop som bestämmer om favoritknappen ska visas. Standardvärdet är false.

På söksidan används showFavoriteButton={true} för att användaren ska kunna lägga till och ta bort favoriter direkt i sökresultaten.

 Favoriter
 Favoriter hanteras med FavoritesContext och FavoritesProvider.

- `favorite`: En array med användarens favoriter.
- `addFavorite(product)`: Lägger till en favorit.
- `removeFavorite(id)`: Tar bort en favorit.
- `isFavorite(id)`: Kontrollerar om produkten är en favorit.
- `updateFavorite(id, updates)`: Uppdaterar information om en favorit.

Komponenterna använder useContext för att få tillgång till favoriterna.

5. Uppfyllda krav – G och VG
  Roll 1 
###   kulisara Raksawong uppfyllda krav.
    Branch : feature/startsida
G-krav

Jag har arbetat med att utveckla startsidan(home.jsx) och hämta produktinformation från DummyJSON API. Jag har även skapat en återanvändbar Card-komponent(Card.jsx) som visar produktbild, varumärke, produktnamn och pris.
När användaren klickar på ett produktkort navigeras användaren till produktens detaljsida. Jag har också arbetat med en gemensam Header med navigation via NavLink, där den aktiva sidan markeras.
Startsidan visar även ett laddningsmeddelande medan produkterna hämtas och ett felmeddelande om hämtningen misslyckades.  Jag ska även skapa en 404-sida (Notfound.jsx) för adresser som inte finns.

VG-krav:  

Jag har implementerat ett mörkt läge (Dark Theme) med en egen ThemeContext och ThemeProvider.
Användaren kan byta mellan ljust och mörkt läge med en knapp i Header. Temat påverkar hela applikationen och det valda temat sparas i localStorage, så att inställningen finns kvar även efter att sidan laddas om.


**###Roll 2. Salma  Uppfyllda krav**

 
 Branch: detaljvy

G-krav

Jag har byggt och utvecklat detaljvyn (Detaljvy.jsx) och dess styling komponent Detaljvy.module.css. I detaljvyn kan användaren se mer information om en vald produkt, som bild, varumärke, namn,  pris, produktbeskrivning och recensioner från DummyJSON API:et. Med useParams hämtas produkt ID:et från URL:en och används för att hämta rätt produkt och informationen som tillhör från DummyJSON API:et med fetch.

Om ett produkt-ID inte existerar finns det ett tydligt meddelande istället för en trasig sida. Jag har också lagt till en länk som tar användaren tillbaka till startsidan. I detaljvyn finns det även en tillbakaknapp med useNavigate som tar användaren tillbaka till den föregående sidan. Det finns även en favoritknapp som låter användaren lägga till eller ta bort en produkt från favoritlistan, för G-Kravet använde den först en props-lösning som senare utvecklades till en FavoritesContext för VG-kraven.


VG-krav

Jag har implementerat FavoritesContext med en egen FavoritesProvider för att hantera favoriter gemensamt i appen. Med useContext kan de olika komponenterna/pages läsa och uppdatera favoritlistan utan att informationen behöver skickas via props.
Jag har även ändrat så att favoritknappen använder sig av FavoritesContext istället för props. 
Jag har även lagt till så att användaren kan se antalet favoriter i headern (Header.jsx) som uppdateras när favoritlistan ändras.Favoritlistan sparas i localStorage och användarens valda favoriter finns kvar även efter att sidan laddas om.

### Roll 3 – Ola Elmaghraby: Sökfunktion

**Branch:** `feature/sok-form`

#### G-krav

- Jag har skapat ett sökformulär med useState, value och onChange.
- Jag hämtar produkter från DummyJSON API med fetch.
- Jag visar sökresultaten med den gemensamma Card-komponenten.
- Jag har lagt till validering för tomma sökfält.
- Jag visar ett meddelande när sökningen inte ger några resultat.
- Jag visar laddningsmeddelande och felmeddelande.

#### VG-krav

- Jag sparar de fem senaste unika sökningarna i localStorage.
- Användaren kan klicka på tidigare sökningar för att söka igen.
- Sökhistoriken finns kvar efter omladdning.
- Jag använder FavoritesContext genom Card-komponenten.
- Användaren kan lägga till och ta bort favoriter direkt i sökresultaten.

Jag har även anpassat söksidan till ljust och mörkt läge med ThemeContext.



Roll 4 - Tugce har uppfyllt:
G-kraven (branch: min samling)

Jag har byggt sidan Min samling (MinSamling.jsx och stylat den med MinSamling.module.css) Här kan användaren se alla produkter som är sparade som favoriter. Produkterna visas med vår gemensamma Card-komponent (card.jsx)

Om användaren inte har sparat några favoriter än visas ett meddelande som säger att listan är tom, tillsammans med en länk tillbaka till startsidan. Varje favorit har också en knapp för att ta bort produkten från samlingen.

Jag har även byggt ett formulär där användaren kan välja en favoritprodukt, skriva en egen anteckning och sätta ett betyg mellan 1 och 5. Formuläret kollar att alla fält som måste fyllas i är ifyllda innan man kan skicka det, och visar tydliga felmeddelanden om något saknas.

VG-kraven:
Sidan hämtar och uppdaterar favoriterna via FavoriteContext med useContext i stället för props. Anteckningar och betyg skickas in i favoriten så att de sparas tillsammans med favoritlistan i localStorage och finns kvar även efter att sidan laddas om.  


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
