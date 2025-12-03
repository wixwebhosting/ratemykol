# RateMyKol 🔥

A real-time voting platform for crypto influencers. Vote for your favorite KOLs, expose the worst, and crown the biggest LARPs.

## Features

- 🔥 Real-time voting system
- 📊 Live leaderboards (Most Loved, Most Hated, Biggest LARP)
- 💬 Live vote feed
- 🎨 Modern dark UI with glassmorphism
- 🔊 Interactive sound effects
- 📱 Fully responsive design

## Tech Stack

- **Frontend**: HTML, CSS, Vanilla JavaScript
- **Backend**: Node.js + Express
- **Storage**: In-memory (upgradeable to database)
- **Deployment**: Railway

## Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Start the server
npm start

# Open browser
# Visit http://localhost:3000
```

### Test Multi-User Voting

Open the app in 2+ different browser windows to see votes sync in real-time!

## API Endpoints

- `GET /api/votes` - Fetch all vote counts
- `POST /api/vote` - Submit a vote (body: `{ name, type }`)
- `GET /api/feed` - Get live vote feed

## Deployment to Railway

1. Push this repo to GitHub
2. Go to [railway.app](https://railway.app)
3. Click "New Project" → "Deploy from GitHub repo"
4. Select this repository
5. Railway auto-detects Node.js and deploys! 🚀

## Project Structure

```
ratemykol/
├── ratemykol.html    # Frontend (single-page app)
├── server.js         # Express backend
├── package.json      # Dependencies
└── README.md         # You are here
```

## Contributing

Want to add a KOL? Click the "+ Add A Kol" button in the app!

## License

MIT

---

Built with 💀 by the trenches
