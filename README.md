# Mini Utility Hub

A small website with three tools: an age calculator, a quote generator and a random password generator. We are building it with HTML, CSS and JavaScript to practise teamwork on GitHub: branches, pull requests, code reviews and merging.

## Team and work division

Everyone builds one tool, does one setup job, reviews one pull request (PR) and merges one PR.

| Developer | Tool | Branch | Setup / finishing job | Reviews and merges |
|---|---|---|---|---|
| Developer 1: _name_ | Age Calculator | `feature/age-calculator` | Create the repo, folders and `index.html` with links to all 3 tools | Developer 2's PR |
| Developer 2: _name_ | Quote Generator | `feature/quote-generator` | Shared `style.css` (colours, fonts, buttons, cards) | Developer 3's PR |
| Developer 3: _name_ | Password Generator | `feature/password-generator` | Turn on GitHub Pages, final testing, screenshots in README | Developer 1's PR |

## Folder structure

```
mini-utility-hub/
├── index.html
├── style.css
├── README.md
├── age-calculator/        (Developer 1)
│   ├── index.html
│   ├── style.css
│   └── script.js
├── quote-generator/       (Developer 2)
│   ├── index.html
│   ├── style.css
│   └── script.js
└── password-generator/    (Developer 3)
    ├── index.html
    ├── style.css
    └── script.js
```

Work only inside your own folder. This avoids most merge conflicts.

## Features

### Age Calculator (Developer 1)
- [ ] Input for date of birth
- [ ] Show age in years, months and days
- [ ] Show an error for an empty or future date
- [ ] Reset button

### Quote Generator (Developer 2)
- [ ] At least 20 quotes with author names, stored in an array
- [ ] "New Quote" button
- [ ] Never show the same quote twice in a row
- [ ] "Copy" button

### Password Generator (Developer 3)
- [ ] Choose a length from 8 to 32
- [ ] Options for uppercase, lowercase, numbers and symbols
- [ ] Use `crypto.getRandomValues()` instead of `Math.random()`
- [ ] Show an error if no option is selected
- [ ] "Copy" button

## Order of work

1. Developer 1 creates the repo, adds the other two as collaborators (Settings → Collaborators) and pushes the basic structure to `main`.
2. Developer 2 adds the shared `style.css` through a branch named `setup/shared-style` and a PR. Developer 3 reviews and merges it.
3. All three build their tools on their own branches.
4. Each developer opens a PR, and the assigned teammate reviews and merges it.
5. Developer 3 does final testing and publishes the site.

## Git workflow

First time only:

```bash
git clone <repo-url>
cd mini-utility-hub
```

Create your branch from the latest `main`:

```bash
git switch main
git pull origin main
git switch -c feature/your-tool-name
```

Save and upload your work:

```bash
git status
git add your-tool-folder/
git commit -m "Add date input to age calculator"
git push -u origin feature/your-tool-name
```

Then open the repo on GitHub, click **Compare & pull request**, explain what you did and request your reviewer.

If `main` has changed while you were working:

```bash
git switch feature/your-tool-name
git pull origin main
```

If Git reports a conflict, edit the marked files, then `git add` them and `git commit`.

After your PR is merged:

```bash
git switch main
git pull origin main
```

## Team rules

- Never push directly to `main` after the first setup.
- Never merge your own PR.
- Make small commits with clear messages (at least 3 per developer).
- The reviewer tests the tool and writes at least one helpful comment before merging.
- If you are stuck for more than 30 minutes, ask the team.

## Definition of done

- The tool works with no errors in the browser console.
- It looks good on mobile and desktop.
- It has a link back to the home page.
- The PR is reviewed and merged.