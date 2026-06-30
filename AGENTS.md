# DoClien CRM

## Lint Commands

- Frontend (doclien-app): `npm run lint --prefix doclien-app`
- Backend (functions): `npm run lint --prefix functions`
- Build: `npm run build --prefix doclien-app`

## Project Structure

- `doclien-app/` - React + Vite frontend
- `functions/` - Firebase Cloud Functions backend
- `firebase.json` - Firebase configuration

## Quick Start

```bash
# Install frontend deps
npm install
cd doclien-app && npm run dev

# Serve functions locally
cd ../functions && npm run serve
```