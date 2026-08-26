# Project Guidelines & Agent Rule Index

This project uses modular rules located in `.agents/rules/` to ensure clean architecture, consistent naming, and minimal boilerplate.

---

## Workspace Rule Bundles

1. [**Ponytail Guidelines**](.agents/rules/ponytail.md)
   - Lazy senior developer decision ladder (YAGNI, Reuse, Native APIs, Existing Deps, Conciseness, Minimum Code).

2. [**Project Structure & Directory Layout**](.agents/rules/folder-structure.md)
   - Top-level `src/` layout, domain-based kebab-case feature folders under `pages/`, and cross-feature import boundaries.

3. [**File Naming Conventions**](.agents/rules/file-naming.md)
   - Standard naming rules for page entry files (`All{Entity}.tsx`), detail views (`{Entity}Details.tsx`), forms (`{Entity}Form.tsx`), tabs (`{Parent}{Feature}Tab.tsx`), and modals.

4. [**Code Patterns & Best Practices**](.agents/rules/code-patterns.md)
   - State refs for `CustomTable`, `useRef` pagination/sorting patterns, Formik forms, Redux table loaders, import ordering, and strict anti-patterns.
