# Text Translation Tool

React frontend + Express API for translating text between languages, using the free [MyMemory](https://mymemory.translated.net/) API. Based on the [GeeksforGeeks MERN tutorial](https://www.geeksforgeeks.org/mern/text-translation-tool-using-mern-stack/).

## Project structure

```
├── docker-compose.yml
├── server/          # Express API (port 5000)
└── client/          # React app (port 3000)
```

## Run locally (without Docker)

### Backend

```bash
cd server
npm install
npm start
```

Test: http://localhost:5000/api/translate?text=hello&source=en-GB&target=hi-IN

### Frontend

```bash
cd client
npm install
npm start
```

Open http://localhost:3000

## Run with Docker Desktop

From the project root:

```bash
docker-compose up --build
```

- API: http://localhost:5000
- App: http://localhost:3000
- Health: http://localhost:5000/health

## API

`GET /api/translate?text=...&source=en-GB&target=hi-IN`

Returns: `{ "translatedText": "..." }`
