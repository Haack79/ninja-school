# Ninja School mentorship

**Your first assignment is to show how many missions are available.** Run the app, make one small change, and open a draft pull request so your mentor can see your work. If setup takes the whole session, share the exact blocker. That counts as progress.

Work at your own pace. Each mission is one pull request (PR), and it can take several sessions. By the end, you’ll be able to follow a click from React to SQLite, change what happens, and prove it works.

## First session

### 1. Get your own copy

If you already cloned your fork, open it and run `git remote -v`. Otherwise replace YOUR-USERNAME with your GitHub username and run these commands in a terminal.

```sh
git clone https://github.com/YOUR-USERNAME/ninja-school.git
cd ninja-school
git remote -v
```

`origin` should point to your fork. Add the original repo as `upstream` once, even if you forked another student's copy. If upstream already exists, check that it points to Haack79 before continuing.

```sh
git remote add upstream https://github.com/Haack79/ninja-school.git
git fetch upstream
git switch -c mission/01-count upstream/main
```

A branch keeps your work separate from main. A commit saves a checkpoint locally. A push makes those checkpoints visible on GitHub.

### 2. Run both halves

Use Python 3.12 and Node.js compatible with [client/package.json](client/package.json). If you use nvm, run `nvm install` from the repo root to use [.nvmrc](.nvmrc).

In terminal one, from the repo root on macOS or Linux, run

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m uvicorn server.main:app --reload
```

On Windows PowerShell, replace the first two commands with `py -3.12 -m venv .venv` and `.\.venv\Scripts\Activate.ps1`.

Leave that terminal running. Open [health](http://127.0.0.1:8000/api/health) and look for `"status": "ok"`. Open [missions](http://127.0.0.1:8000/api/missions) and find the name of one mission in the JSON.

In terminal two, also starting at the repo root, run

```sh
cd client
npm ci
npm run dev
```

Open [Ninja School](http://127.0.0.1:5173/) and click Missions. Find the same name on a card. If the API returns an empty list, tell your mentor before changing the database.

### 3. Mission 01 · Count the missions

Open [Missions.tsx](client/src/pages/Missions.tsx). Find the array used to draw the cards. Read the [Mission type](client/src/types/mission.ts) and identify which fields are numbers.

- Show a count beside the Missions heading using the array already on the page. Make no extra request.
- Compare your count with the cards and the response in the browser’s Network tab.
- Stop the API, refresh the page, and check that you see an error instead of a misleading zero. Restart the API and refresh.
- In your PR, explain why the array starts empty and what causes React to show the new count.

### 4. Share your first change

From the repo root, review exactly what you’re about to share.

```sh
git status
git diff
git add client/src/pages/Missions.tsx
git diff --staged
git commit -m "Show the number of available missions"
git push -u origin HEAD
```

For later changes, stage only the files you meant to edit. The SQLite file is tracked and may change when you use the app. Keep database files, credentials, cookies, personal data, and virtual environments out of commits and screenshots.

Open [Compare across forks](https://github.com/Haack79/ninja-school/compare?expand=1). Choose **compare across forks** if needed. Check both sides before creating the PR.

| GitHub field | Choose |
| --- | --- |
| Base repository and branch | Haack79/ninja-school → main |
| Head repository and compare branch | Your fork → mission/01-count |

Use a title like **Mission 01 – Show available mission count**. Choose **Create draft pull request** if available. Otherwise open a regular PR with `[WIP]` in the title. Share the link with your mentor. Use this description and update it as you go.

```md
## What changed and why
## How I tested it (steps, expected result, actual result)
## One thing I can explain in my own words
## Where I need feedback
## Next step
```

## How we’ll work together

- **Start each session** by reading feedback and choosing one small goal. Run `git status` to confirm your branch.
- **While coding**, predict what will happen, try it, and compare the result. Commit each meaningful step. If you use AI, ask for a hint first. Explain any code you keep and how you checked it.
- **When stuck**, share what you expected, what happened, the exact error with private details removed, and one thing you tried. If you have no changes to push yet, send your mentor that note directly.
- **End each session** by committing work in progress and running `git push` on a branch you’ve already published. Add a short PR comment covering what works, what’s stuck, and what’s next. Further pushes update the same PR.
- **When ready**, run `npm run lint` and `npm run build` from `client/` for client changes. Report any failures and include manual checks. Mark the PR ready for review or remove `[WIP]`.
- **During review**, your mentor will look at behavior, readability, tests, and your reasoning. Push fixes to the same branch and reply with what changed. Keep the commit history intact during review. Let your mentor handle merging.

### Keep moving while review is pending

For independent work, start from the latest original main after saving your current work. For example, Mission 02 can start before 01 merges.

```sh
git fetch upstream
git switch -c mission/02-rewards upstream/main
```

Use `git push -u origin HEAD` the first time you publish each branch. To return to feedback, save your work and run `git switch mission/01-count`. If an assignment depends on unmerged work, sketch the behavior and test cases or pick an independent mission. Ask your mentor before combining branches.

## Your next missions

| Mission | What to build | How to show it works |
| --- | --- | --- |
| 02 · Functions and types | In [MissionCard](client/src/components/MissionCard.tsx), use a typed helper to format XP and gold together. Reuse the existing reward fields. | Show the output for zero and positive rewards. Explain the difference between a number and the text displayed. |
| 03 · React state | Add a labeled difficulty selector with an All option. Derive the visible cards and count from the loaded list. | Choose a difficulty, verify every card matches, then reset. Explain how you handled the selector’s string value. |
| 04 · Debugging | Add a Retry button when loading missions fails and a separate message for a successful empty list. | Stop the API, reload, restart it, and retry without refreshing. Use a temporary empty response locally to check the empty message. Remove the temporary change. |
| 05 · Python and SQL | Add GET `/api/missions/{id}` through the route, controller, and service. Use a parameterized query and close the connection. | In [FastAPI docs](http://127.0.0.1:8000/docs), show a known ID returning one mission, a missing ID returning 404, and the original list still working. |
| 06 · Full-stack feature | Add a View details button that fetches one mission by ID. Provide loading, error, and close controls. | Open two different missions in succession. Check the displayed data against the API. Demonstrate recovery from a failed request. |

For Mission 05, trace the existing list request first. Follow [API helper](client/src/api/missions.ts) → [route](server/routes/missions.py) → [controller](server/controllers/missions_controller.py) → [service](server/services/mission_service.py) → [schema](server/db/schema.sql). Explain where the rows become Python dictionaries and where the browser receives JSON.

**Final walkthrough** — Show your mentor the feature, trace one request through the files, demonstrate one failure, and explain one design choice you would revisit. Bring one idea for the next mission and describe how you would test it.
