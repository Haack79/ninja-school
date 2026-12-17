# Future assignments at Ninja School

Keep each assignment small enough to explain in a few minutes. Use one branch and one pull request (PR) per assignment. Push at the end of every session so your mentor can see your progress.

## First, share the existing Shift Rounds work

[Compare SilverQrow’s fork with Ninja School](https://github.com/Haack79/ninja-school/compare/main...SilverQrow:ninja-school:main). Confirm the base is Haack79/ninja-school main and the head is SilverQrow/ninja-school main. Check the changed files and create a draft PR titled **Shift Rounds – Rack R-07 prototype**. If Draft is unavailable, prefix the title with [WIP]. Send your mentor the link.

Keep the nine commits intact. Push fixes for this review to the same branch. Agree with your mentor whether the prototype should be merged or kept as a separate exercise. Don’t reset your fork to match upstream.

## Pick the next task

Follow [MENTORSHIP.md](MENTORSHIP.md) for the original course. For Shift Rounds practice, work through these in order. Agree on the goal with your mentor before starting.

| Task | How to demonstrate it |
| --- | --- |
| 1. Run both APIs | In the current review, give Express a separate port and document startup. Show the Missions list and rack JSON working together. |
| 2. Load the rack checklist | Render the API response with stable IDs. Add a fourth check on the server only. Toggle it on and off and verify the total. |
| 3. Handle failures | Show loading, empty, and error states. Stop Express, restart it, then recover using Retry. |
| 4. Protect the observation | Decide when a note counts as saved. Show what happens when you refresh or leave with an unsaved note. Use fictional data. |

## Start a new assignment

From the repo root, run these checks. Save unfinished work on its own branch first.

~~~sh
git status
git remote -v
~~~

Origin should be your fork. If upstream is missing, add it once.

~~~sh
git remote add upstream https://github.com/Haack79/ninja-school.git
~~~

For an independent assignment, start from the mentor’s current main. Replace the example branch name for each task.

~~~sh
git fetch upstream
git switch --no-track -c mission/01-count upstream/main
~~~

If you need Shift Rounds code that hasn’t merged, upstream/main won’t have it. You can start an independent mission while waiting. For a dependent task, branch from the version containing the feature and confirm the PR base with your mentor so the diff only shows the new work.

## Share progress

Review what changed. Stage only the files for this task. Substitute your actual files and message below. Keep database files, credentials, environment files, and private work data out of Git.

~~~sh
git status
git diff
git add client/src/pages/Missions.tsx
git diff --staged
git commit -m "Show available mission count"
git push -u origin HEAD
~~~

Open a draft PR from your new branch into Haack79/ninja-school main for independent assignments. Check the base, head, and changed files before submitting. Copy these prompts into the description.

- **Goal** — What should the user be able to do?
- **Approach** — What did I change and why?
- **Evidence** — What did I try, what did I expect, and what happened?
- **Question** — What would I like feedback on?
- **Next step** — What remains?

After the first push, commit each meaningful change and run `git push`. The same PR updates automatically. End each session with a short comment about what works, what’s stuck, and what’s next. If setup blocks you, share the command and sanitized error.

## Request review

- Read your diff. Explain one design choice and any code you used AI to help write.
- For client changes, run `npm run lint` and `npm run build` from client. Report any failures.
- Demonstrate one normal case and one failure or edge case. Include startup commands for new services.
- Mark the PR ready for review. Reply to feedback with what changed and how you verified it. Leave merging to your mentor.
