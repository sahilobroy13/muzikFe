# Muzik frontend

## Run locally

```sh
npm install
npm run dev
```

The login and registration forms call the backend at `http://localhost:5000` by default. To use a different backend, copy `.env.example` to `.env` and set `VITE_API_URL` to its base URL.

## Authentication API

The frontend expects these JSON endpoints:

- `POST /api/auth/register` with `{ "username": "...", "email": "...", "password": "..." }`
- `POST /api/auth/login` with `{ "email": "...", "password": "..." }`

Both endpoints should respond with a JSON object containing a non-empty `token` or `accessToken` string. The token may also be nested under `data`. An optional `user` object can be returned at the top level or under `data`. Error responses can include a `message` or `error` string, which is shown on the form.

After successful authentication, the token is available through the `useAuth` hook and is persisted in browser storage. The login form's “Remember this device” option chooses persistent local storage or session-only storage. Use `authenticatedFetch` from `src/services/auth.js` for API requests that need the token; it sends it as a Bearer token.
