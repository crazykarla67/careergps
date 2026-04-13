# CareerGPS

CareerGPS je fullstack web aplikacija na književnom hrvatskom jeziku. Korisnik odgovara na osam pitanja, a poslužitelj vraća sažetak dominantnih inteligencija i prijedloge zanimanja.

## Pokretanje

```bash
npm start
```

Nakon pokretanja otvori:

```text
http://localhost:3000
```

## Struktura

- `server.js` sadrži Node HTTP poslužitelj i API `POST /api/analyze`
- `public/index.html` sadrži strukturu stranice
- `public/styles.css` sadrži vizualni identitet i responzivni dizajn
- `public/app.js` prikazuje pitanja i šalje odgovore backendu
