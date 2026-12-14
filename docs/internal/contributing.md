---
description: Set up a local preview of the UCSC Rocket Team website, test your changes and open a pull request.
title: Contributing
hide:
  - navigation
  - footer
---

<div class="guide-top"><a href="../">← Member Resources</a><a href="https://github.com/UCSCRocketry/rocket-site">View on GitHub ↗</a></div>

# Contributing to the site

Want to update a project page or add a team photo? This guide walks through a change to the Vehicle page. You can follow the same steps for any page.

## 1. Get the code { #clone-repo }

Install [Git](https://git-scm.com/downloads) and [Python 3.13](https://www.python.org/downloads/). The team pins the Python version in [`.python-version`](https://github.com/UCSCRocketry/rocket-site/blob/main/.python-version).

If you have write access, run these commands in a terminal. Otherwise, [fork the repository](https://github.com/UCSCRocketry/rocket-site/fork) first and use your fork’s HTTPS clone URL in the first line.

```bash
git clone https://github.com/UCSCRocketry/rocket-site.git
cd rocket-site
git switch -c update-vehicle-page
```

Already have a checkout? Start from an up-to-date `main` and create a new branch for each change. Pick a short name that describes your edit.

## 2. Set up Python { #create-virtual-environment }

Choose your platform. Run the commands from the repository root. MkDocs uses Cairo to generate social preview images.

=== "macOS"

    Install [Homebrew](https://brew.sh/) if needed.

    ```bash
    brew install cairo
    python3.13 -m venv venv
    source venv/bin/activate
    ```

=== "Ubuntu"

    Check that `python3.13` and its `venv` module are installed. Install Cairo with the same package GitHub Actions uses.

    ```bash
    sudo apt-get update
    sudo apt-get install -y libcairo2
    python3.13 -m venv venv
    source venv/bin/activate
    ```

=== "Windows"

    For PowerShell, use the Python launcher and a [Cairo installation](https://www.cairographics.org/download/) available to Python.

    ```powershell
    py -3.13 -m venv venv
    .\venv\Scripts\Activate.ps1
    ```

    If you use Ubuntu through WSL, follow the Ubuntu tab inside your Linux terminal instead.

**Install the pinned packages** in your active environment. The binary-only flag matches the clean install in GitHub Actions.

```bash
python -m pip install --only-binary=:all: -r requirements.txt
```

When you reopen the terminal, run the activation command again. Reinstall packages if `requirements.txt` changes.

## 3. Preview your changes { #run-local-preview }

```bash
python -m mkdocs serve
```

Open `http://127.0.0.1:8000/` or the address printed in your terminal. The first build downloads fonts, so you’ll need an internet connection. Leave the server running while you edit. Save a file to refresh the preview.

### Where to edit

| Updating | File or folder |
| --- | --- |
| Homepage | `docs/index.md` |
| Vehicle page | `docs/projects/vehicle.md` |
| Other projects | `docs/projects/` |
| Leadership and alumni profiles | `docs/leadership/leads.yml` |
| Team portraits | `docs/assets/team/` |
| Photos and video | `docs/assets/` |
| Shared styles | `docs/stylesheets/extra.css` |
| Navigation | `mkdocs.yml` |

For the example, edit `docs/projects/vehicle.md` and open **Projects → Vehicle**. Check your links and images at desktop and phone widths. MkDocs regenerates `site/` on each build, so keep your edits in the source files.

## 4. Run the checks

Stop the preview with **Ctrl+C**. Run both checks from the project root.

```bash
python -m pip check
python -m mkdocs build --strict
```

The first checks installed dependencies. The second builds the site and treats warnings as errors. Resolve any failures before pushing.

## 5. Commit and push { #add-and-commit-changes }

Stage only the files you changed. Include any new images your page references. Review the staged diff before committing.

```bash
git status --short
git add docs/projects/vehicle.md
git diff --cached
```

```bash
git commit -m "Update the Vehicle team overview"
git push -u origin HEAD
```

## 6. Open a pull request { #create-pr }

[Open a pull request](https://github.com/UCSCRocketry/rocket-site/compare) into `UCSCRocketry/rocket-site` on `main`. Choose your branch as the source. For a fork, choose **compare across forks**. Explain what changed, list the checks you ran and include desktop and mobile screenshots for visual changes.

Before merging, get one approving review and a passing **Site build** check. The [CI workflow](https://github.com/UCSCRocketry/rocket-site/blob/main/.github/workflows/ci.yml) runs on pull requests, merge groups and pushes to `main`.

After the merge, the push to `main` triggers a fresh build. Once it passes, the deploy job publishes that build’s `site` artifact to GitHub Pages. [Follow the deployment in Actions](https://github.com/UCSCRocketry/rocket-site/actions/workflows/ci.yml).

## Troubleshooting

**Cairo won’t load on macOS**

If you installed Cairo with Homebrew and see a library error, run this in the same terminal, then retry the preview or build.

```bash
export DYLD_FALLBACK_LIBRARY_PATH="$(brew --prefix cairo)/lib:${DYLD_FALLBACK_LIBRARY_PATH:-/usr/local/lib:/usr/lib}"
```

**MkDocs is missing or pip can’t find a matching wheel**

Check `python --version` and `python -m pip --version`. You should see Python 3.13 and a path inside your virtual environment. If you created the environment with another Python version, create a fresh one with 3.13 and repeat the install.

**Port 8000 is busy**

```bash
python -m mkdocs serve -a 127.0.0.1:8001
```

**Need help?** Share the command and error in [#website](https://rocketslug.slack.com/archives/C7D18QRMY). Remove credentials and personal details before posting.
