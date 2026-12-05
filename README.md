# Shivangi Singh portfolio

Static site, no build step. Open `index.html` in a browser to run it.

## Add project screenshots
Drop PNG files into `assets/projects/` with these exact names. Cards show a placeholder until the file exists.
- tb-detection.jpg (added) (Grad-CAM heatmap or Gradio interface)
- waste-prediction.jpg (added) (Streamlit dashboard or results chart)
- hospital-readmission.jpg (added) (ROC curve or PySpark notebook output)
- school-dashboard.jpg (added) (a Power BI report page)
- sql-finance-tracker.jpg (added)
- doc-summarizer.jpg (added) (the Streamlit app with a summary and an answer)

## Deploy
Upload the folder to GitHub Pages, Netlify or Vercel. Add a canonical URL and an og:image only after you know the live address.

## Resume
`assets/resume/Shivangi_Singh_Resume.pdf` is your uploaded resume, unmodified. Replace the file (same name) to update both download buttons.

## Profile picture
`assets/profile.webp` is a transparent cutout of your portrait. To change it, replace that file (square-ish, transparent background). If the file is missing, the About section simply shows text only.

## Share preview (Open Graph image)
`assets/og-image.png` (1200x630) is ready. Link previews need an absolute URL, so add these two lines inside `<head>` of `index.html` once you know your live address (replace the example):
```
<meta property="og:image" content="https://YOUR-SITE/assets/og-image.png">
<meta property="og:url" content="https://YOUR-SITE/">
```
and change `twitter:card` to `summary_large_image`.

## GitHub section: keeping the numbers live
Visitors' browsers can only make 60 GitHub requests per hour per network, which breaks the live numbers on shared Wi-Fi. To avoid that, the page first reads `data/github.json`, which a GitHub Action rewrites every day (`.github/workflows/update-github-data.yml`, using `scripts/update_github_data.py`).

Setup, once, in the GitHub repository that hosts this portfolio:
1. Push this whole folder, including the `.github` and `scripts` folders.
2. Repository Settings, Actions, General, Workflow permissions: choose "Read and write permissions".
3. Open the Actions tab, pick "Update GitHub data", press "Run workflow". It creates `data/github.json`, and then refreshes it daily.

Until that file exists, the page falls back to calling GitHub directly. To change the featured repositories, edit the `FEATURED` list in the script and the `FEAT` list in `js/main.js`.
