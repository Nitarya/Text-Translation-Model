# Text Translation Tool

React frontend + Express API + **MongoDB** for translating text and saving translation history. Uses the free [MyMemory](https://mymemory.translated.net/) API. Based on the [GeeksforGeeks MERN tutorial](https://www.geeksforgeeks.org/mern/text-translation-tool-using-mern-stack/).

## Project structure

```
├── docker-compose.yml
├── server/          # Express API + Mongoose (port 5000)
├── client/          # React app (port 3000)
└── mongo            # MongoDB (port 27018 on host when using Docker)
```

## Run with Docker Desktop (recommended)

From the project root:

```bash
docker-compose up --build
```

- App: http://localhost:3000
- API: http://localhost:5000
- Health: http://localhost:5000/health
- MongoDB (host): `mongodb://localhost:27018/translation-tool`

History is saved automatically after each successful translation.

## Run locally (without Docker)

### 1. MongoDB

You need MongoDB running. Either:

```bash
docker-compose up mongo -d
```

(uses port **27018** on your machine), and set:

```powershell
$env:MONGODB_URI="mongodb://localhost:27018/translation-tool"
```

Or use a local MongoDB on the default port `27017` (default `MONGODB_URI` in code).

### 2. Backend

```bash
cd server
npm install
npm start
```

### 3. Frontend

```bash
cd client
npm install
npm start
```

Open http://localhost:3000

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/translate?text=...&source=en-GB&target=hi-IN` | Translate and save to history |
| GET | `/api/history?limit=50` | List recent translations |
| DELETE | `/api/history/:id` | Delete one entry |
| DELETE | `/api/history` | Clear all history |
| GET | `/health` | API + database status |

## Note on port 27018

MongoDB in Docker maps to **27018** on your PC (not 27017) to avoid clashing with other MongoDB containers you may already have running.
