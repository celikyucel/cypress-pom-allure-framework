# Cypress POM + Actions + Allure + Tags

This repository is an advanced E2E test automation project built with Cypress.

- Cypress 13 for E2E testing
- Page Object Model (`cypress/pageObjects`)
- Actions layer (`cypress/actions`)
- Smoke and regression test suites
- Tag structure for smoke/regression filtering with `@cypress/grep`
- Allure test reports with `@shelex/cypress-allure-plugin`
- Fixtures (`cypress/fixtures/users.json`)
- Custom commands (`cypress/support/commands.js`)
- Environment config (`cypress.env.json` + Cypress `env`)
- GitHub Actions CI pipeline with browser matrix and Allure results (`.github/workflows/cypress.yml`)

## Installation

```bash
npm install
```

## Running Tests

Run all tests in headless mode:

```bash
npm test
```

Run only smoke tests:

```bash
npm run test:smoke
```

Run only regression tests:

```bash
npm run test:regression
```

Open the Cypress Test Runner:

```bash
npm run cypress:open
```

## Allure Report

After the tests run, the `allure-results` folder is created.

Example Allure workflow:

```bash
npm test
npm run allure:generate
npm run allure:open
```

This creates the raw test result files in `allure-results`, generates the HTML report in `allure-report`, and opens the report in your browser.

Generate the report:

```bash
npm run allure:generate
```

Open the report:

```bash
npm run allure:open
```

Example report contents:

- Test suite overview
- Passed, failed, skipped, and broken test counts
- Test duration and retry information
- Cypress spec names and test titles
- Failure details, screenshots, and attachments when a test fails

## Allure Report Example

![Allure report dashboard showing an overview panel with nine test cases and a 100 percent completion ring, a suites list with regression and smoke suite entries, blank environment and categories sections, and an empty trend panel](docs/images/allure-report-example.png)(docs/images/allure-report-example2.png)(docs/images/allure-report-example3.png)(docs/images/allure-report-example4.png)

## Tag Usage

Tests are marked with the `tags` option, for example:

```js
it('should login successfully', { tags: ['smoke'] }, () => {
  // test
});
```

The project uses `@cypress/grep` and `grepTags=smoke` to run only smoke tests when tag-based filtering is needed.
