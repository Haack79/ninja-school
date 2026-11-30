# Ninja School
#### Video Demo:  https://youtu.be/b9co-hDkdiQ
#### Description:
Ninja School is a small full-stack web app: a dojo where you can sign up, sign in, and browse household-chore “missions” (infiltrate the refrigerator, survive the LEGO minefield, and so on). The front end is React + TypeScript + Vite. The back end is FastAPI with SQLite. I built it as a refresh of the whole request path: page → API helper → route → controller → service → database.

The schema already treats a **user** as the login account and a **ninja** as the character they own (one ninja per user). Signup hashes the password with bcrypt, inserts the user and ninja in one transaction, and returns JSON without the hash. A duplicate username or email comes back as HTTP 409. Signin looks the user up by username or email, checks the hash, inserts a row in `sessions`, and sets an HttpOnly `session_token` cookie. Missions are loaded from SQLite and shown as cards; dates are formatted with the month spelled out.

The UI is a shared layout and navbar (logo links home) with pages for Home, Missions, Contact, Sign up, and Sign in. CORS is limited to the Vite origin so the cookie can be sent with `credentials: "include"`.

To run it locally, start the API from the repo root (`uvicorn server.main:app --reload`) and the client from `client/` (`npm run dev`). The app is at http://127.0.0.1:5173/ and the API at http://127.0.0.1:8000/.

The idea was to just create a fun site where you can create a ninja and then do missions to level up that ninja. 
Alot of the process was about how to design the schemas and how to track the data. This took up a lot of the time because I wassn't sure how to go about it at first. 
I wanted to make sure they were modular enough but then I also wanted to make sure the data per ninja could be easily received. 

I created a missioncard and the mission card is just demonstrative to show the mission data. 
I have home where you greet with hello ninja a fun intro to the site
I have missions route which gets the missions for the ninja to do. 
I have a contact route where you can see the contact info of the ninja who made the how to be a ninja site
I then had the sign up and sign in routes
I chose python for its popularity and eas of use for the backend. 

I had to make sure that the endpints were good and added several checks in the service files
So the requests go from page sigup and the form has state, submit, show werrors, etc, then the api helper goes to api/auth to the fastapi url, the route on server side server/routes/auth.py sends it to where it should with http path joson body, set/clear cookies status code, controller then runs and calls the service , the service then validates, check password , hashes etc, lot of functionality and runs the sql queries agains the database 
the db or database has the schema and holds the data for the ninjas and missions and etc. 

For the front end its a basic components that are repeatable and presentation build up to the pages that show them and make the calls. 

I added types so i can have type checks against the basic structure. 