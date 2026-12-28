# ♠ FISOC Events Website

Welcome to the official Finance Club flagship events website!

This project aims to create a premium, interactive digital experience showcasing our six flagship events, their registrations, event information, galleries and club activities.

Our goal is to build more than just an event listing website. We want to create a digital identity for the club, attract students, increase event participation and build a platform that can be reused for future editions.

---

## 🎨 Design Philosophy

**Theme:** Casino Royale / Luxury Finance

Our visual identity revolves around a vintage casino-inspired aesthetic.

| Element | Specification |
|---|---|
| Primary | Oxblood — `#450609` |
| Secondary | Wine Red — `#6F171B` |
| Background | Parchment — `#F1E5D0` |
| Accent | Antique Gold — `#C6A56A` |
| Dark | Charcoal — `#171313` |
| Typography | Elegant Serif + Clean Sans-serif |

Visual elements include:
- Vintage playing cards
- Wax seals and poker chips
- Parchment textures
- Financial illustrations
- Subtle animations and transitions

**Design principle:** Premium visuals, intuitive navigation and excellent usability. Avoid excessive animations or decorative elements that compromise readability.

---

## 🛠️ Tech Stack

- React + Vite
- TypeScript
- Modular CSS & Design Tokens (`src/styles/theme.css`)
- Motion for React
- React Router
- Lucide React
- Git & GitHub
- Vercel (Deployment)

---

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (LTS recommended)
- npm
- Git
- VS Code (recommended)

Verify your installation:

```bash
node -v
npm -v
git --version
```

###  Clone directly

If you've been added as a repository collaborator:

```bash
git clone https://github.com/fisoc-ccoew/events-website.git
cd events-website
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the localhost URL displayed in your terminal.

---

## 🌿 Git Workflow & Branching Strategy

We follow a feature-branch workflow.

**Branch structure:**

```text
main
  |
  └── develop
        |
        ├── feature/navbar-hero
        ├── feature/events-grid
        ├── feature/event-details
        ├── feature/about-gallery
        ├── feature/motion-qa
        └── feature/project-setup
```

### 1. Always start from the latest develop branch

For direct collaborators:

```bash
git checkout develop
git pull origin develop
```

For fork contributors:

```bash
git fetch upstream
git checkout develop
git merge upstream/develop
```

### 2. Create your feature branch

Use descriptive branch names:

```bash
git checkout -b feature/your-feature-name
```

Examples:

- `feature/navbar-hero`
- `feature/event-cards`
- `feature/gallery-section`
- `fix/mobile-navigation`
- `style/hero-animations`

### 3. Make your changes and commit

```bash
git add .
git commit -m "feat: add event showcase section"
```

Push your branch:

For direct collaborators:

```bash
git push -u origin feature/your-feature-name
```

For fork contributors:

```bash
git push -u origin feature/your-feature-name
```

### 4. Create a Pull Request

- Target branch: `develop`
- Source branch: Your feature branch
- Provide a meaningful description.
- Attach screenshots or preview links.
- Mention the assigned task or GitHub issue.

Wait for review and approval before merging.

**Important:** Never push directly to `main` or `develop`.

---

## 📁 Project Structure

```text
finance-club-website/
│
├── public/
│   └── assets/
│       ├── logo/
│       ├── backgrounds/
│       ├── illustrations/
│       └── events/
│
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   └── router.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── events/
│   │   └── ui/
│   │
│   ├── pages/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── styles/
│   ├── types/
│   └── main.tsx
│
├── docs/
│   ├── CONTRIBUTING.md
│   ├── DESIGN_SYSTEM.md
│   ├── CONTENT_CHECKLIST.md
│   └── QA.md
│
├── .github/
│
├── README.md
└── package.json
```

Refer to the respective directories before creating new components or files.

---

## 📌 Contribution Guidelines

### 1. Respect file ownership

Every member has an assigned module and designated files.

- Do not modify another member's components without coordination.
- Do not independently modify global styles, routing or shared types.
- Coordinate changes to shared files with the technical deputy.
- Avoid duplicate components and unnecessary abstractions.

### 2. Component development

- Prefer reusable functional React components.
- Use TypeScript for all components.
- Use the centralized event data.
- Avoid hardcoding event information inside UI components.
- Use shared design tokens.
- Maintain consistent naming conventions.

### 3. Code quality

- Avoid unnecessary dependencies.
- Avoid `any` wherever possible.
- Remove unused imports and debugging statements.
- Write readable, maintainable code.
- Do not overwrite existing implementations.
- Test your component before submitting a PR.

### 4. Responsive design

Every component must be tested on:

- Mobile
- Tablet
- Desktop

Avoid horizontal overflow, clipped text and broken layouts.

### 5. Asset management

- Use descriptive filenames.
- Keep assets inside the appropriate `public/assets/` directory.
- Compress large images.
- Avoid unnecessary high-resolution assets.
- Use properly licensed or original graphics.
- Do not use temporary external image URLs in production.

---

## 📝 Commit Convention

Use descriptive commit messages:

| Prefix | Usage |
|---|---|
| `feat:` | New functionality |
| `fix:` | Bug fixes |
| `style:` | Visual changes |
| `refactor:` | Code restructuring |
| `docs:` | Documentation |
| `chore:` | Configuration and maintenance |
| `perf:` | Performance improvements |

Examples:

```bash
git commit -m "feat: implement event cards"
git commit -m "fix: resolve mobile navbar overflow"
git commit -m "style: refine hero typography"
git commit -m "docs: update contribution guide"
```

---

## ✅ Before Raising a Pull Request

Run:

```bash
npm run build
```

Make sure:

- [ ] Your component works independently.
- [ ] No TypeScript errors.
- [ ] No console errors introduced by your changes.
- [ ] Responsive behaviour is tested.
- [ ] Navigation and interactions work.
- [ ] No unrelated files have been modified.
- [ ] Screenshots are attached to the PR.

---

## ⚠️ Important Rules

1. Do not push directly to `main` or `develop`.
2. Always pull the latest integration branch before starting new work.
3. Do not install new dependencies without approval.
4. Do not modify shared architecture independently.
5. Do not hardcode event information.
6. Do not fabricate dates, rules, registration URLs or contact details.
7. Raise blockers early.
8. Keep your assigned module updated and communicate progress.

If you encounter a merge conflict, do not blindly overwrite another member's changes. Coordinate with the technical deputy.

---

## 📬 Communication & Coordination

For technical and architectural queries, contact the designated technical deputy.

For task assignments, design decisions and scope clarification, refer to the project lead.

Use GitHub Issues and Pull Requests to document development work and progress.

**Remember:** We are building one cohesive product, not six independent projects.

Let's make this a website worth remembering.

---

*Finance Club | BETRADE | High Stakes Finance*
