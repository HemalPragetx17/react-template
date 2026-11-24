# Project Structure & Directory Layout

Use `src/pages/projects/` as the reference feature module.

---

## Top-level `src/` Layout

| Folder | Purpose | Example |
|--------|---------|---------|
| `pages/` | Route-level screens and feature UI | `pages/projects/AllProjects.tsx` |
| `components/` | Shared/reusable UI | `components/custom-table/CustomTable.tsx` |
| `services/` | API calls only (axios via `http-service`) | `services/project-service.ts` |
| `models/` | TypeScript interfaces per domain | `models/project/index.ts` |
| `shared/enums/` | Domain constants and badge class maps | `shared/enums/project.ts` |
| `shared/constants/` | App-wide constants | `shared/constants/pagination.ts` |
| `validation/` | Yup schemas per domain | `validation/project/index.ts` |
| `routes/` | Route paths and lazy route registration | `routes/routing.ts`, `routes/AppRouting.tsx` |
| `store/` | Redux slices and app state | `store/slices/generalSlice.ts` |
| `utils/` | Pure helpers (dates, query params) | `utils/dateFormat.ts` |
| `assets/` | Static images/icons | `assets/icons/totalproject.svg` |
| `layout/` | App shells (header, auth layout) | `layout/Header.tsx` |

---

## Feature Folder under `pages/`

Keep one domain per folder in **kebab-case**: `projects/`, `employees/`, `tasks/`.

```
pages/projects/
  AllProjects.tsx          # list page (route entry)
  ProjectDetails.tsx       # detail page (route entry)
  ProjectForm.tsx          # create/edit form (modal child)
  ProjectEmployeesTab.tsx  # detail tab
  ProjectTasksTab.tsx
  projectMockData.json     # local mock JSON only (remove when API wired)
```

- Route entry files live at the feature root.
- Tab panels, forms, and modals stay in the same folder unless reused across features.
- Page-specific subcomponents go in `components/` inside the feature (e.g. `capacity-engine/components/`).
- Do **not** put API logic, enums, or models inside `pages/`.

---

## Cross-Feature Dependencies

- Pages import from `services/`, `models/`, `shared/`, `components/`, `utils/`.
- Services import from `models/` and `utils/` only — never from `pages/`.
- Add new routes in `routes/routing.ts` (`RoutePaths`) and register in `routes/AppRouting.tsx`.
