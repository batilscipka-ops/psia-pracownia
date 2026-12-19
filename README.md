# Psia Pracownia

Responsywna strona sprzedażowa jednego poradnika o nauce czystości. Teksty opracowano na podstawie dostarczonego zapisu rozmowy o e-booku. Okładka jest autorską ilustracją wektorową, a arkusze w sekcji podglądu stanowią wizualizację.

## Podgląd

Otwórz `index.html` w przeglądarce. Projekt nie wymaga instalacji zależności ani budowania.

## Przygotowanie sprzedaży

1. W pliku `config.js` wpisz cenę oraz adres koszyka platformy sprzedażowej.
2. Skonfiguruj produkt i dostarczanie PDF bezpośrednio na wybranej platformie.
3. Uzupełnij dane sprzedawcy, kontakt oraz dokumenty prawne w stopce `index.html`.
4. Zweryfikuj opis i podgląd z finalnym e-bookiem. Sprawdź zakup na platformie przed publikacją.

Pełnego e-booka nie dołączono do projektu. Bez adresu koszyka przycisk prowadzi do informacji o wersji demonstracyjnej.

## Publikacja

Umieść pliki projektu w repozytorium i połącz je z Netlify. Plik `netlify.toml` wskazuje katalog publikacji. Można też przesłać cały katalog na hosting statyczny.

## Pliki

- `index.html` — treść i struktura strony
- `styles.css` — wygląd i układy mobilne
- `config.js` — cena i adres koszyka
- `script.js` — menu mobilne i przycisk zakupu
- `assets/` — ilustracja okładki i znak marki
