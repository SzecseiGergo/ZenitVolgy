![AnimAll](https://user-images.githubusercontent.com/88967025/168973080-89fc4236-6de0-424f-979e-41a3d95713b6.png)

## Projekt áttekintése
> Az AnimAll egy kisállat kereskedés webshopja,
> 
> A felhasználók megtekinthetik a termékek leírását és megvásárolhatják azokat.
>
> A profil oldalon kerseztül módosíthatják, már regisztrált adataikat.

## Dokumentáció

- [1. Alkalmazás bemutatása](#1-alkalmazás-bemutatása)
    - [1.1. Főbb funkciók/ működés](#11-főbb-funkciók-működés)
    - [1.2. Technikai követelmények](#12-technikai-követelmények-)
    - [1.3. Alkalmazás telepítése](#13-alkalmazás-telepítése)

## 1. Alkalmazás bemutatása

A még nem regisztrált felhasználók megtekinthetik az oldalt,
termékeit és azok leírását vendégkként vagy vásárláshoz regisztrálhatnak.

A regisztrált felhasználók szerkezthetik már regisztrált adataikat és vásárlolhatnak.

### 1.1. Főbb funkciók/ működés

- Regisztráció vezetéknév, keresztnév, e-mail cím és jelszó megadásával
- Bejelentkezés e-mail cím és jelszó megadásával
- Vásárlás a webshop-ból
- Megadott adatok szerkesztése.
- Rendelési előzmének megtekintése.


### 1.2. Technikai követelmények ❗

**Backend**

![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)

**Frontend**

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Bootstrap](https://img.shields.io/badge/bootstrap-%23563D7C.svg?style=for-the-badge&logo=bootstrap&logoColor=white)

**API dokumentáció**

![Swagger](https://img.shields.io/badge/-Swagger-%23Clojure?style=for-the-badge&logo=swagger&logoColor=white)

### 1.3. Alkalmazás telepítése

- Az `.env.example` alapján `.env` file létrehozása.
- A következő parancsok futtatása a projekt gyökérkönyvtárában:
    - `docker-compose build`
    - `docker-compose --env-file ./.env up`
    - `yarn loadData` - Az adatbázis feltöltése példa adatokkal (opcionális).
- AnimAll-app-frontend: [http://localhost:3000/](http://localhost:3000/)
- AnimAll-app-backend: [http://localhost:5000/](http://localhost:5000/)
- Open API docs: [http://localhost:5000/api-docs/](http://localhost:4000/api-docs/)
