# API Monitor

A small tool that runs a Postman collection with Newman and reports the results.

## Features
- Detects missing variables before sending any request
- Clear error for a missing or invalid JSON file
- Saves a JSON report

## Run
1. `npm install`
2. Copy `environment.example.json` to `environment.json`
3. `node run.js`
