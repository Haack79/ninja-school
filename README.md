# Ninja School
#### Video Demo:  https://youtu.be/b9co-hDkdiQ
#### Description:
Ninja School is a small full-stack web app: a dojo where you can sign up, sign in, and browse household-chore “missions” (infiltrate the refrigerator, survive the LEGO minefield, and so on). The front end is React + TypeScript + Vite. The back end is FastAPI with SQLite. I built it as a refresh of the whole request path: page → API helper → route → controller → service → database.

The schema already treats a **user** as the login account and a **ninja** as the character they own (one ninja per user). Signup hashes the password with bcrypt, inserts the user and ninja in one transaction, and returns JSON without the hash. A duplicate username or email comes back as HTTP 409. Signin looks the user up by username or email, checks the hash, inserts a row in `sessions`, and sets an HttpOnly `session_token` cookie. Missions are loaded from SQLite and shown as cards; dates are formatted with the month spelled out.

The UI is a shared layout and navbar (logo links home) with pages for Home, Missions, Contact, Sign up, and Sign in. CORS is limited to the Vite origin so the cookie can be sent with `credentials: "include"`.

To run it locally, start the API from the repo root (`uvicorn server.main:app --reload`) and the client from `client/` (`npm run dev`). The app is at http://127.0.0.1:5173/ and the API at http://127.0.0.1:8000/.
