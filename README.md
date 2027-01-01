# Study Explorer (학습 탐험대)

Deploy the HTML and JavaScript files at the repository root **together with the entire `units/` directory**, keeping their relative paths. Open `study.html`; it links to `play.html`, `circuit.html`, and `element.html`. A static host can serve the files at its root or under a subdirectory. No build, package installation, or extra lesson bundle is required. `units.js` loads the 17 math, 12 science, and 28 English units from `units/`; a unit-specific word game loads only its selected English unit.

## Standalone and guest mode

- Lessons, quizzes, the word games, the circuit lab, and the element catalog work without an account or an API. Speech requires a voice supported by the browser. Local reference documents are not required; the catalog's optional reference links open external sites.
- Guest best stars, game levels, and element discoveries are stored in the current browser origin when storage is available. A `file:` URL can be used for practice, but browsers differ on storage and sharing between local files; serve the directory over HTTP for a consistent origin. If storage is blocked, a page warns when a record can only be kept in that tab.
- The same catalog and browser records power Element and Study's discovery counts. Discoveries merge between tabs of the same origin and profile. New discoveries are **browser-local**, including in a signed-in profile; the frontend does not upload them. It can display known catalog IDs from an existing server's optional `games.discoveries` list.
- Accounts, cross-device stars and game levels, the mistake notebook, recommendations, and spaced-review scheduling require an existing compatible API. Guest mistakes and schedules are not put in an account queue.
- Signing in does not move guest or another profile's records. Use **게스트 별 기록 가져오기** in Study or **게스트 … 가져오기** in an individual game to explicitly copy your guest progress. Old unscoped saves may belong to someone else on a shared browser. Only import your own data. Imports copy progress and leave the guest record intact.

## Optional same-origin API

There is **no backend** in this repository. These are the requests made by the frontend to an existing server. Paths are relative to each HTML page: at `/class/course/study.html`, `api/session` resolves to `/class/course/api/session`, not `/api/session`. Serve the API or proxy those paths on the same origin, before any static HTML fallback. Requests use same-origin session cookies, `Cache-Control` bypass via `fetch(..., {cache:'no-store'})`, and JSON bodies for POST. Responses, including errors, should be `application/json`. The server must authenticate and authorize the session against the supplied `profile` on every account write; a profile ID is not a credential. No data is sent to a different origin.

An **account response** includes `profile` (a stable nonempty string), `stars` (stage key → best score), and optionally `username`, `hasPin`, `games` (`circuit`, optional `discoveries`), `play` (game ID → completed level), and `stats` (`activeDays`, `weekSolved`, `resolvedMistakes`, `unresolvedMistakes`, `dueReviews`). A stage key is `subject:unitIndex:stageIndex` with zero-based indices. A question key is the question text, or the step texts joined by ` → ` for a multi-step problem.

| Request | Body and response used by the client |
| --- | --- |
| `GET api/session` | Account response, or `{ "profile": null }` for a guest. |
| `POST api/username` | `{username, pin?}` to connect/create (returns `{profile}`, then the client checks `session`); `{profile, username}` to name an existing account (returns the account). |
| `POST api/pin` | `{profile, action:"set", pin, currentPin?}` or `{profile, action:"clear", currentPin}`; returns the updated account. |
| `POST api/code`, `POST api/connect` | `{profile}` returns `{code}`; `{code}` returns `{profile}`, followed by a session check. |
| `POST api/disconnect` | `{profile}`; ends the device session and returns `{profile:null}`. |
| `POST api/stars` | `{profile, stars}`; merges best scores by maximum and returns the account with the confirmed scores. |
| `POST api/awards` | `{profile, action:"lookup", stage, questions:[questionKey, ...]}` returns `{awarded:[boolean, ...]}` in order. `{profile, action:"save", stage, question:questionKey, score}` returns the account with the confirmed stage score. |
| `GET api/mistakes` | `{mistakes:[{id, stage, wrongCount, stageWrongCount, question}, ...]}`. |
| `POST api/mistakes` | `{profile, action:"record", stage, question}` returns a JSON acknowledgement. `{profile, action:"resolve", id, wrongCount}` returns `{mistakes:[...]}`; if that ID remains, the UI does not report it resolved. |
| `GET api/review` | `{items, upcoming, dueCount, scheduledTotal}`; each item provides `id`, `stage`, `question`, `source` (`due`, `mistake`, or an upcoming item), `box` for scheduled items, and `wrongCount` for mistake items. |
| `POST api/review` | `{profile, action:"schedule", stage, questions:[question, ...]}` or `{profile, action:"complete", id, clean}`; returns a JSON acknowledgement. |
| `POST api/games` | `{profile, circuit}` (0–7) or `{profile, play:{gameId:completedLevel}}` (0–3). Merges absolute progress by maximum; returns `games.circuit` or `play[gameId]` respectively. |

A stored `question` is an object with `text`, `answer`, four `options`, `why`, and optional `diagram`, `emoji`, `hints`, or generator `kind`. Expected server errors include `{error, code?}` with a non-2xx status; `device_connection_required` (401), `pin_required`, and `invalid_pin` are recognized. Keep account access private on shared devices; a username without a PIN is not strong authentication.

Study keeps pending awards, mistake records/resolutions, and review writes in a local outbox for the profile that started the activity. It sends only that profile's queue after confirming the session. Browser storage is not a server receipt. If a POST's outcome is unknown (timeout, lost response, or invalid acknowledgement), the client leaves it pending instead of automatically replaying it; check the records before choosing retry, since a replay can duplicate a mistake or advance a review twice. The frontend uses Web Locks where available to coordinate sends between tabs. Exactly-once writes after an unknown outcome would require server support not provided here.

## Offline smoke tests

Run `node --test tests/smoke.test.cjs` with Node.js 20+ in an offline CI job. The suite loads the actual page scripts and relative assets under a simulated deployment subpath using a small DOM fixture. It exercises all 57 units, missing assets, the unit word game, clock rollover, profile isolation and imports, the persisted outbox, and cross-tab discoveries. API responses are in-memory fixtures; no backend, browser download, or network request is required. It does not test browser rendering or a real server.

On a shared Linux machine, run the suite with a read-only checkout in an offline sandbox. For example, on x86-64 Debian with `bubblewrap` and a Node binary on `PATH`:

```sh
node_bin=$(command -v node)
env -i PATH=/bin LC_ALL=C bwrap --unshare-all --die-with-parent --new-session \
  --ro-bind "$PWD" /app --tmpfs /app/.git --chdir /app \
  --ro-bind "$node_bin" /bin/node \
  --ro-bind /lib/x86_64-linux-gnu /lib/x86_64-linux-gnu \
  --ro-bind /lib64/ld-linux-x86-64.so.2 /lib64/ld-linux-x86-64.so.2 \
  --proc /proc --dev /dev -- /bin/node --test tests/smoke.test.cjs
```