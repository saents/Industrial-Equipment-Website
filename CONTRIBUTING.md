# Contributing Guide

Thank you for considering contributing to **Реле и Автоматика**! This guide will help you get started with contributing to the project.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Project Structure](#project-structure)
- [Coding Standards](#coding-standards)
- [Making Changes](#making-changes)
- [Testing](#testing)
- [Submitting Changes](#submitting-changes)
- [Review Process](#review-process)
- [Community](#community)

---

## 🤝 Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive environment for everyone. We expect all contributors to:

- Use welcoming and inclusive language
- Be respectful of differing viewpoints
- Accept constructive criticism gracefully
- Focus on what is best for the community
- Show empathy towards others

### Unacceptable Behavior

- Harassment or discriminatory language
- Personal attacks or trolling
- Public or private harassment
- Publishing others' private information
- Other unethical or unprofessional conduct

---

## 🚀 Getting Started

### Prerequisites

Make sure you have:

- Node.js 20.x or higher
- npm 10.x or higher
- Git
- A code editor (VS Code recommended)
- Basic knowledge of TypeScript, React, and Next.js

### First Time Contributors

If you're new to contributing:

1. Start with issues labeled `good-first-issue`
2. Read the documentation thoroughly
3. Set up your development environment
4. Make small, focused changes
5. Ask questions in discussions

---

## 💻 Development Setup

### 1. Fork the Repository

Click the "Fork" button on GitHub to create your own copy.

### 2. Clone Your Fork

```bash
git clone https://github.com/YOUR_USERNAME/next-test.git
cd next-test
```

### 3. Add Upstream Remote

```bash
git remote add upstream https://github.com/ORIGINAL_OWNER/next-test.git
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Create a Branch

```bash
git checkout -b feature/your-feature-name
```

### 6. Start Development Server

```bash
npm run dev
```

---

## 📁 Project Structure

Understanding the project structure:

```
src/
├── app/              # Next.js App Router (routes, layouts)
├── components/       # React components (add new components here)
├── data/            # Mock data and constants
└── types/           # TypeScript type definitions
```

### Where to Add Code

- **New Components**: `src/components/ComponentName/`
- **New Pages**: `src/app/page-name/`
- **API Routes**: `src/app/api/route-name/`
- **Types**: `src/types/index.ts`
- **Styles**: Component-level SCSS modules
- **Global Styles**: `src/app/globals.scss`

---

## 📝 Coding Standards

### TypeScript

```typescript
// ✅ Good: Proper typing
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export default function Button({ label, onClick, disabled = false }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}

// ❌ Bad: Using 'any'
function Button({ label, onClick }: any) {
  // ...
}
```

### Component Structure

```typescript
// ✅ Good: Clear structure
"use client";

import { useState } from "react";
import styles from "./Component.module.scss";

interface ComponentProps {
  title: string;
}

/**
 * Component description
 */
export default function Component({ title }: ComponentProps) {
  const [state, setState] = useState(false);

  const handleClick = () => {
    setState(!state);
  };

  return (
    <div className={styles.container}>
      <h2>{title}</h2>
      <button onClick={handleClick}>Toggle</button>
    </div>
  );
}
```

### Naming Conventions

- **Components**: PascalCase (`MyComponent.tsx`)
- **Files**: PascalCase for components, camelCase for utilities
- **Variables**: camelCase (`myVariable`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_COUNT`)
- **Interfaces**: PascalCase with descriptive names (`ButtonProps`)
- **CSS Classes**: camelCase in SCSS modules

### File Organization

```
ComponentName/
├── ComponentName.tsx           # Component logic
├── ComponentName.module.scss   # Component styles
├── index.ts                    # Export file
└── ComponentName.test.tsx      # Tests (optional)
```

### Import Order

```typescript
// 1. React and Next.js
import { useState } from "react";
import Image from "next/image";

// 2. External libraries
import classNames from "classnames";

// 3. Internal components
import Button from "@/components/Button";

// 4. Types
import { ButtonProps } from "@/types";

// 5. Styles
import styles from "./Component.module.scss";
```

### Comments and Documentation

````typescript
/**
 * Button component with loading state
 *
 * @param label - Button text
 * @param onClick - Click handler
 * @param loading - Loading state
 * @returns Button element
 *
 * @example
 * ```tsx
 * <Button label="Click me" onClick={handleClick} />
 * ```
 */
export default function Button({ label, onClick, loading }: ButtonProps) {
  // Implementation
}
````

---

## 🔄 Making Changes

### Workflow

1. **Sync with upstream**

   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Make your changes**
   - Write clean, readable code
   - Follow existing patterns
   - Add comments where necessary

3. **Test your changes**

   ```bash
   npm run lint
   npm run format
   npm run build
   ```

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```

### Commit Message Format

Follow Conventional Commits:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding tests
- `chore`: Maintenance tasks

**Examples:**

```bash
feat(header): add search functionality
fix(sidebar): resolve mobile menu bug
docs(readme): update installation instructions
style(button): format with prettier
refactor(api): simplify error handling
```

---

## 🧪 Testing

### Before Submitting

Run these checks:

```bash
# Linting
npm run lint

# Formatting
npm run format:check

# Build
npm run build
```

### Manual Testing

1. Test on different screen sizes
2. Test keyboard navigation
3. Test with screen readers (if applicable)
4. Test in different browsers
5. Check console for errors
6. Verify no TypeScript errors

### Adding Tests (Optional)

If adding tests:

```typescript
// ComponentName.test.tsx
import { render, screen } from "@testing-library/react";
import ComponentName from "./ComponentName";

describe("ComponentName", () => {
  it("renders correctly", () => {
    render(<ComponentName title="Test" />);
    expect(screen.getByText("Test")).toBeInTheDocument();
  });
});
```

---

## 📤 Submitting Changes

### 1. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 2. Create Pull Request

1. Go to your fork on GitHub
2. Click "New Pull Request"
3. Select your branch
4. Fill in the PR template:

   ```markdown
   ## Description

   Brief description of changes

   ## Type of Change

   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   - [ ] Documentation update

   ## Testing

   How has this been tested?

   ## Screenshots (if applicable)

   Add screenshots here

   ## Checklist

   - [ ] Code follows style guidelines
   - [ ] Self-review completed
   - [ ] Comments added where needed
   - [ ] Documentation updated
   - [ ] No new warnings
   - [ ] Tests pass
   ```

### 3. Wait for Review

- Be patient, reviews take time
- Respond to feedback promptly
- Make requested changes
- Re-request review after changes

---

## 👀 Review Process

### What Reviewers Look For

- **Code Quality**: Clean, readable, maintainable
- **Functionality**: Works as intended, no bugs
- **Testing**: Adequate test coverage
- **Documentation**: Updated docs if needed
- **Style**: Follows project conventions
- **Performance**: No performance regressions
- **Accessibility**: Maintains accessibility standards

### Addressing Feedback

```bash
# Make changes based on feedback
git add .
git commit -m "refactor: address review comments"
git push origin feature/your-feature-name
```

### After Approval

- Squash commits if requested
- Maintainer will merge your PR
- Your changes will be in the next release!

---

## 🎯 Best Practices

### Do's ✅

- Write clean, self-documenting code
- Follow existing code patterns
- Add meaningful comments
- Test your changes thoroughly
- Keep PRs focused and small
- Update documentation
- Be respectful and professional
- Ask questions when unsure

### Don'ts ❌

- Don't commit unrelated changes
- Don't use `any` type in TypeScript
- Don't ignore linting errors
- Don't skip testing
- Don't push directly to main
- Don't commit secrets or API keys
- Don't add unnecessary dependencies

---

## 🐛 Reporting Bugs

### Before Reporting

1. Search existing issues
2. Try the latest version
3. Isolate the problem
4. Gather information

### Bug Report Template

```markdown
## Bug Description

Clear description of the bug

## Steps to Reproduce

1. Go to '...'
2. Click on '...'
3. See error

## Expected Behavior

What should happen

## Actual Behavior

What actually happens

## Environment

- OS: [e.g., Windows 11]
- Browser: [e.g., Chrome 120]
- Node Version: [e.g., 20.10.0]
- Project Version: [e.g., 0.1.0]

## Screenshots

Add screenshots if applicable

## Additional Context

Any other relevant information
```

---

## 💡 Feature Requests

### Proposing Features

1. Check if already requested
2. Describe the problem it solves
3. Suggest implementation ideas
4. Consider alternatives

### Feature Request Template

```markdown
## Problem Description

What problem does this solve?

## Proposed Solution

How should it work?

## Alternatives Considered

What other solutions did you consider?

## Additional Context

Any other relevant information
```

---

## 🛠️ Development Tips

### VS Code Settings

Recommended `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.tsdk": "node_modules/typescript/lib"
}
```

### Useful Commands

```bash
# Find unused exports
npx ts-unused-exports tsconfig.json

# Analyze bundle size
npm run build
npx @next/bundle-analyzer

# Check for updates
npx npm-check-updates
```

### Debugging

Add to `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js: debug server-side",
      "type": "node-terminal",
      "request": "launch",
      "command": "npm run dev"
    }
  ]
}
```

---

## 📚 Resources

### Learning Materials

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [MDN Web Docs](https://developer.mozilla.org/)

### Tools

- [React DevTools](https://react.dev/learn/react-developer-tools)
- [TypeScript Playground](https://www.typescriptlang.org/play)
- [Can I Use](https://caniuse.com/)
- [BundlePhobia](https://bundlephobia.com/)

---

## 🙏 Recognition

Contributors will be:

- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in documentation
- Appreciated by the community!

---

## 📞 Getting Help

Need help?

- **Discussions**: For questions and ideas
- **Issues**: For bugs and feature requests
- **Email**: [Contact Email]
- **Documentation**: Check README.md and DOCKER.md

---

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

<div align="center">

**Thank you for contributing! 🎉**

Every contribution, no matter how small, makes a difference.

</div>
