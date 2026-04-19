# 🎭 Playwright – Product Search Automation

## 📌 Introduction

Automation testing project for **Product Search** feature using Playwright + TypeScript.

---

## 🛠️ Tech Stack

* Playwright
* TypeScript
* Node.js

---

## 📂 Structure

```bash
tests/        # Search test cases
pages/        # POM (SearchPage)
utils/        # Helpers
```

---

## ⚙️ Setup

```bash
npm install
npx playwright install
```

---

## ▶️ Run Test

```bash
npx playwright test
```

---

## 🧪 Test Scenarios

* Search with valid keyword → show results
* Search with invalid keyword → no results
* Empty search → validation message

---

## 🧱 Example (POM)

```ts
// pages/SearchPage.ts
export class SearchPage {
  constructor(private page) {}

  async search(keyword: string) {
    await this.page.fill('input[name="search"]', keyword);
    await this.page.click('button[type="submit"]');
  }
}
```

---

## 👨‍💻 Author

QA Intern – Automation Testing
