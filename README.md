# Skin Disease Identification Expert System (AI201)

Course-style **Prolog** knowledge base for Option 3 (skin disease identification), plus an optional **static web UI** (Tau Prolog) deployable to **Railway** without a Dockerfile. The **submittable project report** is **[REPORT.md](REPORT.md)**; build Word with: `pandoc REPORT.md -o REPORT.docx --toc --toc-depth=2` ([install Pandoc](https://pandoc.org/installing.html), e.g. [Windows releases](https://github.com/jgm/pandoc/releases)).

## Academic deliverable (Prolog)

1. Open **SWI-Prolog** and load the file:
   ```prolog
   ?- [skin_disease].
   ```
2. Run scripted test cases: see **[TEST_QUERIES.md](TEST_QUERIES.md)** (query + assertz setup + expected output + search-tree material for the report).
3. Optional **interactive** session in the terminal (yes/no, then Enter):
   ```prolog
   ?- start.
   ```

> **Not medical advice.** The rules and text are for coursework and illustration only.

## Web UI (Tau Prolog) — “extra mile”

The site loads **`skin_disease.pl` unchanged** in the browser via [Tau Prolog](https://github.com/tau-prolog/tau-prolog) (imported from [esm.sh](https://esm.sh)). Check symptoms and click **Diagnose**; the same `observed/1` + `diagnose_and_treat/2` logic as in the report runs client-side. The `start/0` predicate is **not** used in the web app (it is for SWI in the terminal only).

### Run locally (Node)

```bash
npm install
npm start
```

By default, [`serve`](https://github.com/vercel/serve) listens on **port 3000** (or the **`PORT`** environment variable, e.g. on Railway). Open `http://localhost:3000`.

**Do not** open `index.html` with **file://** in the browser: the page cannot `fetch` `skin_disease.pl` from disk, and the Prolog app will not load. A local HTTP server is required.

Optional: verify the Prolog file under **Tau Prolog in Node** (uses `devDependencies` only):

```bash
npm run verify
```

### Deploy on Railway (static site, no Docker)

1. Push this project to a GitHub repository.
2. In [Railway](https://railway.app/): **New project** → **Deploy from GitHub** → select the repo.
3. Railway will detect **Node** and run `npm install` and **`npm start`** (which runs `serve -s .`).
4. **Generate a public domain** in the project settings and open the URL.

`serve` will bind to the port Railway provides via the **`PORT`** environment variable. No `Dockerfile` is required.

## Verification (no `swipl` in CI here)

- **Automated (Tau, Node):** `npm run verify` — loads `skin_disease.pl` and runs one matching case (chickenpox) plus one `false` case.
- **Positive cases (manual / SWI):** each of the 5 `diagnose/1` rule sets matches its designed test in [TEST_QUERIES.md](TEST_QUERIES.md); non-febrile rules use `\+ observed(fever)` to separate from viral patterns.
- **Negative case:** only `observed(itching)` does not satisfy any `diagnose/1` clause → `diagnose_and_treat/2` fails.
- **Tau / browser:** the KB avoids engine-specific features beyond ISO-style Horn clauses, `\+`, and `assertz` / `retractall` (supported by Tau). The browser app loads the engine from [esm.sh](https://esm.sh); you can also vendor `tau-prolog` and change the `import` in `app.js` if needed.

## Project files

| File                 | Role                                                |
| -------------------- | --------------------------------------------------- |
| `skin_disease.pl`    | Expert-system KB (facts, rules, optional `start/0`) |
| `REPORT.md`         | Full course report (Pandoc → `REPORT.docx`)         |
| `TEST_QUERIES.md`    | Grading/report: tests + 2 example search trees      |
| `verify_tau.cjs`     | `npm run verify` — Tau Prolog load + 2 queries     |
| `index.html`         | Web shell                                            |
| `styles.css`         | Styling                                              |
| `app.js`             | Fetches the `.pl` file, runs Tau Prolog in the browser |
| `package.json`       | `serve` + `verify` scripts                           |

## Group / academic integrity

Follow your course policy on team contribution and **original** work. This project is a template for your team’s own report text and, if required, your own symptom/treatment phrasing and rule tuning.
