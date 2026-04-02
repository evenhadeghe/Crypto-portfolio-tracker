# Crypto Portfolio Tracker
# Even Hadeghe

## Beskrivning
Detta är en fullstack CRUD-applikation där användaren kan hantera sin kryptovaluta-portfölj.

Användaren kan:
- lägga till coins
- se alla coins
- uppdatera coins
- ta bort coins

Applikationen beräknar även totalt värde av portföljen baserat på mängd och inköpspris.



## Tech Stack

Backend
- FastAPI
- SQLAlchemy
- Pydantic
- SQLite

Frontend
- React
- TypeScript
- Axios



## Funktionalitet (CRUD)

- Create: Lägg till nya coins  
- Read: Visa alla coins  
- Update: Uppdatera coins  
- Delete: Ta bort coins  



## Starta backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app:app --reload

Körs på http://127.0.0.1:8000
API-dokumentation:
http://127.0.0.1:8000/docs



## Starta frontend

cd frontend
npm install
npm run dev
Frontend körs på:
http://localhost:5173


## API Endpoints
POST /coins – skapa ny coin
GET /coins – hämta alla coins
GET /coins/{id} – hämta en coin
PUT /coins/{id} – uppdatera coin
DELETE /coins/{id} – ta bort coin


## Projektstruktur
crypto-portfolio-tracker/
├── backend/
│   ├── app.py
│   ├── database.py
│   ├── models/
│   ├── schemas/
│   └── routes/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
├── cypress/
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md


## Reflektion
Projektet har gett mig en bättre förståelse för hur en fullstack-applikation fungerar, särskilt hur frontend och backend kommunicerar via API.
Jag har också fått praktisk erfarenhet av:
att strukturera en backend med FastAPI
att använda TypeScript i React
att hantera state och API-anrop i frontend