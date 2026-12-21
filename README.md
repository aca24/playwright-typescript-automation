# 🎭 Playwright Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-Automation-green?style=for-the-badge&logo=playwright)
![TypeScript](https://img.shields.io/badge/TypeScript-Framework-blue?style=for-the-badge&logo=typescript)
![Status](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)

## 👨‍💻 Author

Aleksandar Savic  
Senior QA Automation Engineer

[LinkedIn](https://www.linkedin.com/in/aleksandar--savic/)

---

## 💡 Overview

This project is a REST API test automation framework built with Playwright and TypeScript, using JSONPlaceholder as the test API.

The project follows a modular and reusable architecture, with dedicated API clients, custom fixtures, and validation utilities to keep test logic organized and easy to maintain. It demonstrates practical API testing skills, automation framework design, clean code principles and CI/CD integration.

---

## 🚀 Framework Design

This project follows a modular, scalable and maintainable API automation architecture:

- ✅ **Modular API Architecture** - Separate API clients for individual resources and endpoints.
- ✅ **Separation of Concerns** - Independent layers for tests, clients, fixtures, validators and test data.
- ✅ **Reusable API Methods** - Centralized HTTP request handling to minimize code duplication.
- ✅ **Custom Playwright Fixtures** - Shared API client instances and simplified test setup.
- ✅ **Centralized Validation** - Reusable response and payload validation methods.
- ✅ **Type-Safe Implementation** - TypeScript interfaces and types for consistent data structures.
- ✅ **Dynamic Test Data** - Randomized test data generation to support independent test execution.
- ✅ **Automated CI/CD Pipeline** - GitHub Actions integration for automated test execution.
- ✅ **Test Reporting** - Allure integration for detailed execution reports and failure analysis.

---

## 📁 Project Structure

```text
playwright-typescript-automation/
│
├── .github/
│   └── workflows/                  # GitHub Actions CI/CD workflows
│
├── src/
│   ├── api/
│   │   ├── clients/
│   │   │   └── jsonplaceholder/    # API client classes
│   │   │       ├── posts.client.ts
│   │   │       ├── comments.client.ts
│   │   │       └── users.client.ts
│   │   │
│   │   ├── fixtures/               # Custom Playwright API fixtures
│   │   │   └── api.fixture.ts
│   │   │
│   │   ├── models/
│   │   │   └── jsonplaceholder/    # API data models and TypeScript interfaces
│   │   │
│   │   ├── validators/
│   │   │   └── jsonplaceholder/    # Reusable response validators
│   │   │
│   │   ├── utils/                  # API-specific helper functions
│   │   │
│   │   └── base.api.ts             # Base API functionality
│   │
│   └── utils/                      # Shared utilities and helpers
│
├── tests/
│   └── api/
│       └── jsonplaceholder/        # API test specifications
│           ├── posts.spec.ts
│           ├── comments.spec.ts
│           └── users.spec.ts
│
├── test-results/                   # Test execution results and artifacts
├── playwright-report/              # Playwright HTML reports
├── allure-results/                 # Raw Allure test results
├── allure-report/                  # Generated Allure HTML report
│
├── .gitignore
├── .prettierrc
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

---

## 🧪 Test Strategy

- 🔍 **API Endpoint Coverage** - Test Posts, Comments and Users endpoints to verify expected API behavior.
- 🔄 **CRUD Operations** - Validate resource creation, retrieval, updates, partial updates and deletion.
- ⚠️ **Positive and Negative Scenarios** - Cover valid requests, invalid IDs, unexpected inputs and error handling.
- 📋 **Response Validation** - Verify HTTP status codes, response schemas, data types and required properties.
- 🔗 **Data Integrity Checks** - Validate relationships between resources and consistency of returned data.
- 🎲 **Dynamic Test Data Generation** - Use randomized values to improve test independence and reduce hardcoded test data.
- 🧩 **Payload Verification** - Compare submitted request data with the corresponding API responses.
- ⚡ **Automated Regression Testing** - Execute API test suites to detect unexpected changes in existing functionality.
- 🚀 **Continuous Test Execution** - Run automated tests through GitHub Actions on code changes and scheduled executions.

---

## ⚙️ Features

- 🌐 REST API testing with Playwright
- 🔄 Full CRUD operation coverage
- 🎲 Dynamic test data generation
- ✅ Reusable API clients and validators
- 🧩 Custom fixtures and TypeScript models
- ⚡ Parallel and automated test execution
- 📊 Allure test reporting
- 🚀 GitHub Actions CI/CD integration
- 🎬 Playwright features:
  - HTML test reports
  - Trace viewer
  - Screenshots on failure

---

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd playwright-automation-framework

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

---

## ▶️ Running Tests

### Basic Commands

```bash
# Run all tests
npx playwright test

# Run a specific test file
npx playwright test tests/api/jsonplaceholder/users.spec.ts

# Run in headed mode (visible browser)
npx playwright test --headed

# Run with specific number of workers
npx playwright test --workers=4
```

### Debug Mode

```bash
# Run in debug mode
npx playwright test --debug

# Run with verbose output
npx playwright test --reporter=list
```

---

## 📦 NPM Scripts

Common scripts are defined in `package.json`.

Examples:

```bash
npm run test
npm run test:headed
npm run report:playwright
```

## 📊 Reports & Artifacts

### View HTML Report

```bash
npx playwright show-report
```

### Artifacts Location

```
test-results/
├── videos/ # .webm video recordings
├── traces/ # Playwright trace files
└── screenshots/ # Failure screenshots
```

### View Trace

```bash
# Open trace viewer
npx playwright show-trace test-results/traces/trace.zip
```

---

## 🎯 Purpose

- 🧪 Demonstrate API test automation and framework design
- 💻 Develop practical Playwright + TypeScript skills
- 📋 Apply scalable and maintainable testing practices
- 🚀 Showcase CI/CD integration and automated testing

---

## 🧠 Notes

- 🏗️ Focus on maintainability, reusability and scalability
- 🌐 Designed to simulate real-world automation scenarios
- 📚 Follows testing best practices
