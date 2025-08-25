# Issue Tracker with Presigned Uploads (Mocked)

## How it works
1. Client calls POST /api/uploads/presign { filename } to get a presigned URL (mocked to a server PUT endpoint).
2. Client PUTs raw file bytes to the returned URL.
3. Client calls POST /api/uploads/:issueId/attach with metadata (key, filename, content_type, size).
4. Server stores metadata in attachments table and serves files at /api/uploads/files/:key.

## Setup
- Update server/.env from .env.example and configure Postgres.
- Run `npm install` in server and client directories.
- Run DB migrate: `cd server && npm run db:migrate`
- Seed: `cd server && npm run db:seed`
- Start server: `cd server && npm run dev`
- Start client: `cd client && npm run dev`
