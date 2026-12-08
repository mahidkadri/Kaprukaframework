# Allure reports

## Run locally

Run the Chromium tests and generate an HTML report:

```bash
npm run test:chromium
npm run allure:generate
```

Open the generated report with:

```bash
npm run allure:open
```

The raw test data is saved in `allure-results/`; the generated HTML report is in
`allure-report/`.

## GitHub Actions

The Playwright workflow generates the Allure report even if tests fail, then
uploads both `allure-report/` and `allure-results/` as the
`allure-report-<run number>` artifact. Open the workflow run in GitHub Actions,
download the artifact (GitHub provides it as a ZIP), and open
`allure-report/index.html` after extracting it.

Configure the repository secrets `TEST_EMAIL` and `TEST_PASSWORD` for tests
that require login. The workflow uses the `BASE_URL` repository variable when
set; otherwise it defaults to `https://www.kapruka.com`.