# Equinox UI

Equinox UI is an accessible, design-token-driven Component Lab built with Next.js App Router. It showcases reusable UI components, Storybook-driven demos, unit testing, and practical documentation for accessibility, performance, and security.

## ✨ Highlights

- Accessible UI components with keyboard-friendly behavior
- Design-token-based styling and component consistency
- Storybook examples for visual exploration and documentation
- Vitest + Testing Library coverage for component behavior
- Localization-ready structure and app-router-based architecture

## 🛠️ Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Storybook
- Vitest
- ESLint

## ▶️ Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000

Run tests:

```bash
npm test
```

Start Storybook:

```bash
npm run storybook
```

Open http://localhost:6006

## 📁 Project Structure

```text
equinox-ui/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│   └── lab/
│       └── [component]/
│           └── page.tsx
├── components/
│   ├── lab/
│   │   ├── ButtonDemo.tsx
│   │   └── ModalDemo.tsx
│   └── ui/
│       ├── Button/
│       └── Modal/
├── docs/
│   ├── A11Y_CHECKLIST.md
│   ├── PERFORMANCE_CHECKLIST.md
│   └── SECURITY_CHECKLIST.md
├── lib/
│   ├── i18n/
│   │   ├── config.ts
│   │   ├── getDictionary.ts
│   │   └── dictionaries/
│   └── tokens/
│       └── tokens.ts
├── test/
│   └── setup.ts
├── .storybook/
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## 📚 Documentation

Reference material for quality checks lives in the docs folder:

- [docs/A11Y_CHECKLIST.md](docs/A11Y_CHECKLIST.md)
- [docs/PERFORMANCE_CHECKLIST.md](docs/PERFORMANCE_CHECKLIST.md)
- [docs/SECURITY_CHECKLIST.md](docs/SECURITY_CHECKLIST.md)

## 🤝 Contributing

Feel free to explore the component lab, add new UI patterns, and expand the test coverage.

