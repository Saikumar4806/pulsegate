# PulseGate
A MERN console that flags low-rate DoS (LDoS) traffic, applies a graduated bandwidth limit and lets an analyst override it.

## Why I built this
During my research internship at NIT Warangal, I worked on detecting low-rate DoS attacks. These attacks use short bursts, so they are easy to miss. I built PulseGate to show how a limiting decision can be explained and corrected by a person.

## Features
- Simulate normal, flash-crowd, pulse-attack and slow-pulse traffic
- Score each flow and apply a graduated limit
- Traffic graph with the reasons behind every score
- Lift a wrong limit, with the reason saved as history
- Input validation and clear error messages

## Technologies
MongoDB (Mongoose), Express, React (Vite), Node.js, node:test, Supertest

## Architecture
React → Express API → detector.js → MongoDB

- client/src/components: UI
- client/src/api.js: API requests
- client/src/traffic.js: traffic simulator
- server/src/routes: API routes
- server/src/models: database schema
- server/src/detector.js: scoring

| Method | Route | Purpose |
|---|---|---|
| GET | /api/flows | List the latest 50 flows |
| POST | /api/flows | Analyse and save a flow |
| PATCH | /api/flows/:id/override | Change a limit with a reason |

## How detection works
Score = regularity of burst spacing × burst contrast × quietness.
Five confidence bands map to 100, 100, 50, 20 and 5% bandwidth.

## Setup and run
Needs Node 20+ and MongoDB (local or Atlas).

    git clone https://github.com/Saikumar4806/pulsegate.git
    cd pulsegate/server
    npm install
    cp .env.example .env    (then set MONGO_URI)
    npm run dev

In a second terminal:

    cd pulsegate/client
    npm install
    npm run dev

Open http://localhost:5173. Run tests with `npm test` inside server.

## Screenshots
![Empty state](screenshots/1-empty.png)
![Traffic detection](screenshots/2-detection.png)
![Override with reason](screenshots/3-override.png)

## Known limitations
- Traffic is simulated, and limits are recorded but not enforced on a network
- Needs at least 3 bursts in a window, so very slow pulses are missed
- Irregularly spaced bursts can score low
- Rule-based with illustrative thresholds, no ML model
- No login

## AI development experience
An AI assistant generated the initial code. I then ran it and used Code0 (with Copilot) for these tasks.

### 1. Understanding the override flow
- Prompt: Explain how the override goes from FlowCard.jsx to MongoDB.
- How it helped: Traced the path through FlowCard.jsx, App.jsx, api.js, the Express route and the Mongoose model.
- What I verified: Lifted a limit in the app and saw the saved reason.
- Outcome: Understood the full request and save flow.

### 2. Fixing the burst label
- Prompt: Show "1 burst" instead of "1 bursts".
- How it helped: Edited FlowCard.jsx and checked the diff.
- What I verified: Sent a flash crowd and read the label.
- Outcome: The label is now correct.

### 3. Adding slow pulse traffic
- Prompt: Add a "Slow pulse" button with a burst every 20 seconds.
- How it helped: Proposed a plan, which I approved, then edited traffic.js and ran the client build.
- What I verified: Clicked the button and checked the bursts and limit.
- Outcome: A fourth traffic type to test the detector.

## Setup and run

Requires Node.js 20+ and MongoDB (local or Atlas). Commands are for Windows PowerShell.

1. Server:

```powershell
cd server
npm install
Copy-Item .env.example .env
# set MONGO_URI in .env
npm run dev
```

2. Client, in a second terminal from the project root:

```powershell
cd client
npm install
npm run dev
```

3. Open http://localhost:5173
4. Tests: run `npm test` in `server`

## Known limitations

- Traffic is simulated; limits are suggested, not enforced on a real network.
- Detection is rule-based and not validated on real attack traffic.

## AI development experience (Code0)

I used Code0 and checked its answers against the code.

1. Traced the override from FlowCard.jsx to MongoDB; the cited lines matched.
2. Fixed the "1 bursts" label; checked the changed line.
3. Added the Slow pulse traffic option after approving Code0's plan.
4. Asked what breaks if limitFor changes; part of its claim about the tests was wrong.
5. Asked for setup steps and compared them with the README and config.