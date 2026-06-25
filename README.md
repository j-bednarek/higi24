# HIGI24

##  Opis

Strona internetowa stworzona dla firmy z branży artykułów higienicznych. Projekt obejmuje publiczny katalog produktów z panelem administracyjnym umożliwiającym zarządzanie ofertą oraz formularz kontaktowy z automatyczną wysyłką wiadomości e-mail. Aplikacja została wdrożona na środowisko produkcyjne z wykorzystaniem chmurowej bazy danych i hostingu.

##  Technologie

- **Frontend:** React.js, JavaScript, CSS
- **Baza danych:** PostgreSQL (Supabase)
- **Przechowywanie plików:** Supabase Storage
- **Inne:** Vite, EmailJS

##  Kluczowe funkcjonalności

- **Katalog produktów:** Publiczna lista produktów z możliwością filtrowania według kategorii, pobierana w czasie rzeczywistym z bazy danych
- **Panel admina:** Chroniony logowaniem panel umożliwiający dodawanie i usuwanie produktów wraz z uploadem i kompresją zdjęć
- **Formularz kontaktowy:** Formularz wysyłający wiadomość bezpośrednio na skrzynkę mailową firmy za pomocą EmailJS
- **Row Level Security:** Dostęp do zapisu i usuwania danych zabezpieczony politykami RLS po stronie bazy danych

##  Zrzuty ekranu

![Strona główna](screenshots/mainScreen.png)

![Produkty](screenshots/products.png)

![Kontakt](screenshots/contact.png)

![Panel admina](screenshots/productsManager.png)

##  Demo

[https://ornate-seahorse-55de0d.netlify.app/](https://ornate-seahorse-55de0d.netlify.app/)

##  Jak uruchomić projekt

1. Sklonuj repozytorium:
   ```
   git clone https://github.com/j-bednarek/HIGI24.git
   ```
2. Zainstaluj zależności:
   ```
   npm install
   ```
3. Skopiuj `.env.example` do `.env` i uzupełnij własne dane:
   ```
   cp .env.example .env
   ```
4. Uruchom serwer deweloperski:
   ```
   npm run dev
   ```

Wymagane zmienne środowiskowe opisane są w pliku `.env.example`.
Wszelkie grafiki/filmiki użyte w projekcie są własnością ich odpowiednich właścicieli.