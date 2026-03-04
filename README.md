# Myntra Playwright Tests

This project contains end-to-end tests for the Myntra shopping website using Playwright.

## Project Setup

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers (if not already installed):
```bash
npx playwright install
```

## Test Files

- `tests/myntra-shopping-flow.spec.ts` - Shopping flow test that:
  - Navigates to Myntra homepage
  - Searches for "Octave T-Shirts"
  - Clicks on the first available product
  - Selects an available size
  - Adds the product to the bag
  - Navigates to the bag and verifies the product is there

## Running Tests

### Run all tests (headless mode)
```bash
npm test
```

### Run tests in headed mode (with browser UI)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests with UI mode (interactive)
```bash
npm run test:ui
```

### Run specific test file
```bash
npx playwright test tests/myntra-shopping-flow.spec.ts
```

### Run tests on specific browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Test Reports

After tests run, view the HTML report:
```bash
npx playwright show-report
```

## Configuration

The Playwright configuration is defined in `playwright.config.ts`:
- Test directory: `./tests/`
- Base URL: `https://www.myntra.com`
- Screenshots: Captured on test failures
- Videos: Recorded on test failures
- Trace: Recorded on first retry

## Features

- Multi-browser support (Chromium, Firefox, WebKit)
- Comprehensive error handling
- Dynamic element waits
- Popup and banner dismissal handling
- Detailed console logging
- Screenshot and video artifacts on failure

## Troubleshooting

If tests fail:
1. Check the HTML report: `npx playwright show-report`
2. Review test-results folder for screenshots/videos
3. Ensure stable internet connection
4. Try running with headed mode to see what's happening: `npm run test:headed`

## Notes

- Tests handle dynamic selectors and multiple element patterns
- Waits are optimized to handle page loads efficiently
- Error handling includes fallback selectors for robustness
