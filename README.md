# Random API Server

A tiny Express server exposing a few fun "random" endpoints, configured via a `.env` file.

## Setup

```bash
npm install
cp .env.example .env
# edit .env if you want to change the port, API key, or app name
npm start
```

Server runs at `http://localhost:3000` by default.

## Environment variables (`.env`)

| Variable  | Description                                              | Default            |
|-----------|------------------------------------------------------------|---------------------|
| `PORT`    | Port to listen on                                          | `3000`              |
| `API_KEY` | If set, all requests must include header `x-api-key`       | *(empty = disabled)*|
| `APP_NAME`| Name shown in responses                                    | `Random API Server` |

## Endpoints

| Method | Path                     | Description                                  |
|--------|--------------------------|-----------------------------------------------|
| GET    | `/`                      | Lists all endpoints                           |
| GET    | `/api/joke`              | Random programming joke                       |
| GET    | `/api/quote`             | Random dev quote                              |
| GET    | `/api/advice`            | Random piece of coding advice                 |
| GET    | `/api/number?min=&max=`  | Random integer between min and max (default 0-100) |
| GET    | `/api/color`             | Random hex color                              |
| GET    | `/api/uuid`              | Random UUID v4                                |
| GET    | `/api/coin-flip`         | `heads` or `tails`                            |
| GET    | `/api/dice?sides=6`      | Roll a die with N sides                       |
| GET    | `/api/greeting`          | Greeting using `APP_NAME` from `.env`         |

## Example calls

```bash
curl http://localhost:3000/api/joke
curl "http://localhost:3000/api/number?min=1&max=10"
curl -H "x-api-key: changeme123" http://localhost:3000/api/uuid
```
