# 🚀 AI News Pipeline — RSS → n8n → Slack → Express API

A production-ready automation pipeline that monitors Hacker News for
AI-related stories, notifies a Slack channel in real time, and persists
every match through a REST API.

---

## 📖 Project Overview

| | |
|---|---|
| **Source** | Hacker News frontpage RSS feed (`hnrss.org/frontpage`) |
| **Filter logic** | Keyword match against title/summary — AI, OpenAI, LLM, Machine Learning, Artificial Intelligence, GPT, Claude, Gemini |
| **Notification** | Slack message posted to a channel |
| **Persistence** | Custom Express REST API storing matches in memory |
| **Orchestrator** | [n8n](https://n8n.io) (no-code/low-code workflow engine) |

**Flow in one sentence:** *n8n reads the HN RSS feed, keeps only AI-related
items, then fans each match out to Slack (for humans) and to an Express
API (for storage/analytics).*

---

## 🏗️ Architecture Diagram

```
                         ┌─────────────────────┐
                         │   Manual Trigger     │
                         │   (n8n)              │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │  RSS Feed Read       │
                         │  hnrss.org/frontpage │
                         └──────────┬───────────┘
                                    │  all HN items
                                    ▼
                         ┌─────────────────────┐
                         │  Detect AI Keywords  │
                         │  (Code node)         │
                         │  sets isAIRelated    │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │  Filter AI Articles  │
                         │  (Filter node)       │
                         └──────────┬───────────┘
                                    │  only AI items
                        ┌───────────┴───────────┐
                        ▼                       ▼
             ┌─────────────────────┐ ┌───────────────────────┐
             │   Post to Slack     │ │  Save to Express API   │
             │   (Slack node)      │ │  (HTTP Request node)   │
             └──────────────────────┘ └───────────┬────────────┘
                                                   │  POST JSON
                                                   ▼
                                        ┌───────────────────────┐
                                        │  Express REST API      │
                                        │  POST /api/resources   │
                                        │  GET  /api/resources   │
                                        │  (in-memory store)     │
                                        └───────────────────────┘
```

---

## 📂 Folder Structure

```
ai-news-pipeline/
├── express-api/                  # Express REST API
│   ├── src/
│   │   ├── server.js             # App bootstrap, middleware, listener
│   │   ├── routes/
│   │   │   └── resources.js      # POST/GET /api/resources handlers
│   │   ├── data/
│   │   │   └── store.js          # In-memory data store
│   │   └── utils/
│   │       └── validateResource.js
│   ├── .env.example
│   ├── package.json
│   └── .gitignore
├── n8n/
│   └── workflow.json             # Importable n8n workflow export
├── docs/
│   ├── COMMIT_HISTORY.md
│   └── screenshots/              # Add your own screenshots here
├── .gitignore
├── LICENSE
└── README.md
```

---

## ⚙️ Installation

### Prerequisites
- Node.js **v18+**
- npm
- [n8n](https://docs.n8n.io/hosting/installation/npm/) (self-hosted or [n8n Cloud](https://n8n.io/cloud/))
- A Slack workspace with a bot token / OAuth app that can post messages

### 1. Clone & install the API
```bash
git clone https://github.com/your-username/ai-news-pipeline.git
cd ai-news-pipeline/express-api
npm install
cp .env.example .env
```

### 2. Install n8n (if you don't already have it running)
```bash
npx n8n
# n8n will be available at http://localhost:5678
```

---

## ▶️ Run Instructions

### Start the Express API
```bash
cd express-api
npm start          # production
# or
npm run dev         # auto-reload with nodemon
```
You should see:
```
┌─────────────────────────────────────────────┐
│  🚀 AI News Resource API running             │
│  ➜  http://localhost:3000                    │
└─────────────────────────────────────────────┘
```

### Import & run the n8n workflow
1. Open n8n at `http://localhost:5678`.
2. **Workflows → Import from File** → select `n8n/workflow.json`.
3. Open the **Post to Slack** node and select/create your Slack credential,
   then set the target channel.
4. Confirm the **Save to Express API** node points at
   `http://localhost:3000/api/resources` (change host/port if your API
   runs elsewhere, e.g. inside Docker).
5. Click **Execute Workflow** (the Manual Trigger node) to run it end-to-end.

Every matching article will appear in your Slack channel **and** be POSTed
to the API, where it's printed to the console and stored in memory.

---

## 📡 API Documentation

Base URL: `http://localhost:3000`

### `POST /api/resources`
Stores a new AI news resource.

**Request body**
```json
{
  "title": "OpenAI releases new GPT model",
  "creator": "Jane Doe",
  "link": "https://news.ycombinator.com/item?id=123456"
}
```

**Success response — `201 Created`**
```json
{
  "success": true,
  "message": "Resource received successfully",
  "data": {
    "id": 1,
    "title": "OpenAI releases new GPT model",
    "creator": "Jane Doe",
    "link": "https://news.ycombinator.com/item?id=123456",
    "receivedAt": "2026-07-17T17:00:55.094Z"
  }
}
```

**Validation error — `400 Bad Request`**
```json
{
  "success": false,
  "message": "Invalid resource payload",
  "errors": ["\"title\" is required and must be a non-empty string"]
}
```

### `GET /api/resources`
Returns every resource received so far.

**Success response — `200 OK`**
```json
{
  "success": true,
  "message": "Fetched 2 resource(s)",
  "data": [
    { "id": 1, "title": "...", "creator": "...", "link": "...", "receivedAt": "..." },
    { "id": 2, "title": "...", "creator": "...", "link": "...", "receivedAt": "..." }
  ]
}
```

### `GET /health`
Simple liveness check → `{ "success": true, "message": "API is healthy" }`

---

## 🖼️ Screenshots

> Add screenshots of your running workflow and Slack messages here once
> you've executed it in your own n8n instance.

- `docs/screenshots/n8n-workflow.png` — full canvas view of the workflow
- `docs/screenshots/slack-message.png` — example Slack notification
- `docs/screenshots/api-console.png` — Express console output on receipt
- `docs/screenshots/api-get-response.png` — `GET /api/resources` response

---

## 🔭 Future Improvements

- **Persistence**: replace the in-memory array with SQLite/PostgreSQL/MongoDB so data survives restarts.
- **Deduplication**: skip articles already stored (match on `link`) so re-running the workflow doesn't create duplicates.
- **Scheduling**: replace the Manual Trigger with a Cron/Interval trigger to run automatically (e.g. every 15 minutes).
- **Slack formatting**: switch to Slack Block Kit for richer, clickable message cards.
- **Auth**: add an API key / bearer token check on `POST /api/resources` so it isn't a public write endpoint.
- **Rate limiting & retries**: add `express-rate-limit` and retry/backoff logic on the n8n HTTP Request node.
- **Testing**: add Jest + Supertest coverage for the API routes.
- **Containerization**: ship a `Dockerfile` + `docker-compose.yml` bundling n8n and the API together.
- **Observability**: structured logging (pino/winston) and a `/metrics` endpoint.
- **Multi-source feeds**: extend beyond Hacker News (e.g. Reddit r/MachineLearning, arXiv cs.AI) using an n8n "Split In Batches" over multiple RSS URLs.

---

## 📄 License

Released under the [MIT License](./LICENSE).
