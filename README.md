# AI-Driven QA Automation — Toolshop

An AI-assisted software testing project for [Practice Software Testing — Toolshop](https://practicesoftwaretesting.com/). The project uses Playwright Test to automate UI and API checks, assess accessibility, and maintain traceability between software requirements, test cases, and automated tests.

The project is written in JavaScript using Node.js and Playwright Test.

## Application Under Test

- **Application:** [https://practicesoftwaretesting.com/](https://practicesoftwaretesting.com/)
- **API:** [https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)
- **API documentation:** [https://testsmith-io.github.io/practice-software-testing/#/](https://testsmith-io.github.io/practice-software-testing/#/)

## Technology Stack

- Ubuntu Linux
- Node.js 22.x
- npm
- JavaScript (ES modules)
- Playwright Test 1.66.1
- Chromium, Firefox, and WebKit
- axe-core for accessibility checks

## AI Tools Used

The following AI tools were used during project planning, implementation, review, and test development:

- Google Antigravity
- OpenAI Codex
- GitHub Copilot

No single AI model was consistently specified or recorded across the project. AI-generated work was reviewed and validated before being accepted.

### Installing the AI CLI Tools

These instructions are for Ubuntu/Linux.

**Google Antigravity CLI**

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
agy --version
```

Start the CLI with:

```bash
agy
```

**OpenAI Codex CLI**

```bash
npm install -g @openai/codex
codex
```

Follow the sign-in instructions when starting Codex for the first time.

**GitHub Copilot CLI**

Requires Node.js 22 or later.

```bash
npm install -g @github/copilot
copilot
```

Use `/login` inside the CLI if authentication is required.

## Prerequisites

Before setting up the project, install:

- Git
- Node.js 22.x
- npm
- The browser dependencies required by Playwright

Check your installed versions:

```bash
node --version
npm --version
git --version
```

## Setup

Clone the repository:

```bash
git clone https://github.com/MrShabbir01/ai-driven-qa-project.git
cd ai-driven-qa-project
```

Install project dependencies:

```bash
npm install
```

Install the Playwright browsers:

```bash
npx playwright install
```

If browser dependencies are missing on Ubuntu, install them with (might require sudo) :

```bash
npx playwright install-deps
```

### Environment Configuration

Create a local environment file:

```bash
cp .env.example .env
```

Configure the required values in `.env`:

```dotenv
TOOLSHOP_BASE_URL=https://practicesoftwaretesting.com
TOOLSHOP_API_BASE_URL=https://api.practicesoftwaretesting.com
TOOLSHOP_USER_EMAIL=your-test-account-email
TOOLSHOP_USER_PASSWORD=your-test-account-password
```

Use a dedicated test account. Replace the example credentials with your own authorized test-account values.

Do not commit `.env` or expose credentials in logs, screenshots, or reports. The `.env.example` file should contain placeholders only.

## Running Tests

Run the complete Playwright test suite:

```bash
npx playwright test
```

Run UI tests:

```bash
npx playwright test tests/ui
```

Run API tests:

```bash
npx playwright test tests/api
```

Run UI tests in a specific browser:

```bash
npx playwright test tests/ui --project=chromium
npx playwright test tests/ui --project=firefox
npx playwright test tests/ui --project=webkit
```

Open the HTML test report:

```bash
npx playwright show-report
```

The commands above assume the corresponding test directories and browser project names are present in the repository configuration.

## Project Structure

```text
ai-driven-qa-project/
├── AGENTS.md
├── README.md
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.js
├── docs/
│   ├── 01-srs.md
│   ├── 02-architecture.md
│   ├── 03-data-model.md
│   ├── 04-interfaces.md
│   ├── 05-adr/
│   ├── 06-compliance-review.md
│   ├── 07-qa-strategy.md
│   ├── 08-test-plan.md
│   ├── 09-acceptance/
│   ├── 10-test-cases.csv
│   ├── 12-defect-summary.md
│   ├── 13-traceability.md
│   ├── 14-test-summary.md
│   ├── prompts/
│   └── evidence/
├── src/
│   ├── api/
│   ├── config/
│   ├── fixtures/
│   └── pages/
└── tests/
    ├── api/
    ├── ui/
    └── auth.setup.js
```

## Test Documentation

The `docs/` directory contains the project requirements, architecture and test documentation.

Key documents include:

- `01-srs.md` — Software Requirements Specification.
- `07-qa-strategy.md` — QA strategy.
- `08-test-plan.md` — Test plan.
- `09-acceptance/` — Acceptance scenarios.
- `10-test-cases.csv` — Designed test cases.
- `12-defect-summary.md` — Exploratory defect observations.
- `13-traceability.md` — Requirements-to-test traceability.
- `14-test-summary.md` — Final test summary and readiness assessment.

## Demo Video

**Project demonstration:** []

## Project Guidelines

- AI-generated output is reviewed by the project owner before acceptance.
- Tests should be traceable to requirement IDs.
- Test accounts and credentials must be handled securely.
- Tests should use stable, user-facing locators and avoid arbitrary fixed waits.
- Test results and defects should be reported with supporting evidence.
