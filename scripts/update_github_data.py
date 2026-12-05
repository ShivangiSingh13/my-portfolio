"""Writes data/github.json from the public GitHub API.
Run by .github/workflows/update-github-data.yml once a day, so visitors never
hit GitHub's per-IP request limit. Needs no packages. Run locally with:
    python scripts/update_github_data.py
"""
import json, os, urllib.request, datetime

USER = "ShivangiSingh13"
FEATURED = ["Tuberculosis-Detector", "prediewaste", "AI-Powered-Document-Summarizer-and-Q-A-Tool",
            "School-Education-Analysis-PowerBI", "Comparing-loss-functions-using-Robust-Supervised-Learning",
            "finance-tracker"]


def get(url):
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "portfolio-updater"}
    if os.environ.get("GITHUB_TOKEN"):
        headers["Authorization"] = "Bearer " + os.environ["GITHUB_TOKEN"]
    with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=30) as r:
        return json.load(r)


def build():
    user = get(f"https://api.github.com/users/{USER}")
    repos, page = [], 1
    while True:
        batch = get(f"https://api.github.com/users/{USER}/repos?per_page=100&page={page}&sort=updated")
        repos += batch
        if len(batch) < 100:
            break
        page += 1
    own = [r for r in repos if not r["fork"]]
    featured = [next((r for r in own if r["name"].lower() == n.lower()), None) for n in FEATURED]
    featured = [r for r in featured if r]
    langs = {}
    for r in featured:
        try:
            for k, v in get(r["languages_url"]).items():
                langs[k] = langs.get(k, 0) + v
        except Exception:
            pass
    return {
        "generated_at": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
        "public_repos": user["public_repos"],
        "followers": user["followers"],
        "stars": sum(r["stargazers_count"] for r in own),
        "languages": langs,
        "repos": [{"name": r["name"], "html_url": r["html_url"], "description": r["description"],
                   "language": r["language"], "stars": r["stargazers_count"],
                   "pushed_at": r["pushed_at"]} for r in featured],
    }


if __name__ == "__main__":
    os.makedirs("data", exist_ok=True)
    with open("data/github.json", "w", encoding="utf-8") as f:
        json.dump(build(), f, indent=2)
    print("Wrote data/github.json")
