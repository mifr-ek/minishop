MiniShop er en lille, moderne webshop bygget i **Next.js**, hvor fokus har været på at lave et **overskueligt og realistisk webshop-flow** – uden at det bliver tungt eller overkompliceret.
Projektet er lavet med tanke på, hvordan rigtige webshops fungerer, og hvordan brugeren nemt og intuitivt kan finde produkter, læse mere om dem og lægge dem i kurven.

---

**Links:**

* **Live website (Vercel):** https://minishop-inky.vercel.app/
---
### Teknologier

Projektet er bygget med:
* **Next.js (App Router)** – til routing, server components og dynamisk navigation
* **React** – til opbygning af UI og komponenter
* **Zustand** – bruges til kurven, så produkter gemmes på tværs af sider
* **DummyJSON API** – leverer alle produktdata
* **CSS** – custom styling uden frameworks for mere kontrol

Valget af teknologier er bevidst holdt simpelt og moderne, så projektet er nemt at forstå og potentielt arbejde videre med.

---

## Hvad kan webshoppen?

### Forside

Forsiden er tænkt som en klassisk webshop-forside med:

* en hero
* tydelige call-to-actions
* et udvalg af populære produkter

Formålet er hurtigt at give brugeren lyst til at gå på opdagelse i shoppen og få et hurtigt overblik over sidens intention.

### Produktside

Produktsiden viser produkter hentet fra DummyJSON og giver mulighed at:

* filtrere på kategorier
* søge efter specifikke produkter
* lægge produkter i kurven

Filter og søgning styres via URL-parametre, så siden kan genindlæses eller deles uden at miste valget.

### Produktdetaljer

Hvert produkt har sin egen side (`/products/[id]`), hvor brugeren kan:

* se større produktbillede
* læse beskrivelse
* se pris, rating og lagerstatus
* lægge produktet i kurven

### Kurv / Checkout

Kurven samler de produkter som brugeren har valgt, og giver mulighed at:

* ændre antal
* fjerne produkter
* se den samlede pris

Checkout-flowet er simpelt og overskueligt, og viser hvordan en ordre kunne fungere i en rigtig webshop.

---

## Design & UX

Designet er holdt **lyst, roligt og minimalistisk**, inspireret af moderne webshops:

* afdæmpede farver
* masser af luft og spacing
* tydelig typografi
* klare knapper og handlinger

Fokus har været på, at siden skal være nem at bruge – også uden forklaring.

---

## API

Produktdata hentes fra **DummyJSON**:

* `https://dummyjson.com/products`
* `https://dummyjson.com/products/:id`
* `https://dummyjson.com/products/categories`
* `https://dummyjson.com/products/search?q=...`

API’et bruges både til produktoversigt, filtrering, søgning og produktsider.

---

Mie Michella Frederiksen
