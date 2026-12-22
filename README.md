# PulseGate
A MERN console that flags low-rate DoS (LDoS) traffic and applies a graduated limit, with analyst override.

## Why I built this
(2–3 sentences in your own words about your LDoS internship.)

## Features
- Simulate normal, flash-crowd and pulse-attack traffic
- Score each flow and apply a graduated bandwidth limit
- Traffic graph with the reasons behind every score
- Lift a wrong limit, with the reason saved as history

## Technologies
MongoDB (Mongoose), Express, React (Vite), Node.js, node:test, Supertest

## Architecture
    server/src: models/ (schema), routes/ (API), detector.js (scoring)
    client/src: components/ (UI), api.js (requests), traffic.js (simulator)

API: GET /api/flows, POST /api/flows, PATCH /api/flows/:id/override

## How it works
React → Express → detector.js → MongoDB
Score = spacing regularity × burst contrast × quietness. Five bands map to 100, 100, 50, 20 and 5% bandwidth.

## Setup and run
Needs Node 20+ and MongoDB (local or Atlas). Use two terminals.

    cd server && npm install && cp .env.example .env && npm run dev
    cd client && npm install && npm run dev
Tests: `cd server && npm test`

## Limitations
Simulated traffic; limits are recorded, not enforced on a network; rule-based (no ML model); thresholds are illustrative; no login.

## Screenshots
![Empty state](screenshots/1-empty.png)
![Three traffic types](screenshots/2-detection.png)
![Override with reason](screenshots/3-override.png)

## How I used AI and Code0
(State what AI generated and what you changed. Add 3–5 real Code0 tasks: prompt, help, what you verified, outcome.)
