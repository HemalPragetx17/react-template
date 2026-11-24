# File Naming Conventions

Reference feature: `src/pages/projects/`

---

## Folder Names

- **kebab-case** for feature folders: `projects`, `work-report`, `capacity-engine`
- **camelCase** only for mock data files at feature root

---

## Component Files (PascalCase `.tsx`)

| Pattern | Use | Example |
|---------|-----|---------|
| `All{Entity}.tsx` | Paginated list / main listing page | `AllProjects.tsx` |
| `{Entity}Details.tsx` | Single-record detail view | `ProjectDetails.tsx` |
| `{Entity}Form.tsx` | Create/edit form (usually in a modal) | `ProjectForm.tsx` |
| `{Parent}{Feature}Tab.tsx` | Tab panel inside a detail page | `ProjectEmployeesTab.tsx` |
| `Delete{Entity}Modal.tsx` | Destructive confirmation modal | `DeleteTaskModal.tsx` |
| `{Feature}ExpandedPanel.tsx` | Expandable row/panel UI | `WorkReportExpandedPanel.tsx` |

---

## Non-Route Files

| Pattern | Use | Example |
|---------|-----|---------|
| `{entity}MockData.json` | Temporary/local static mock data (JSON only at feature root) | `projectMockData.json` |
| `components/{Name}.tsx` | Feature-only subcomponents | `capacity-engine/components/UtilisationFilter.tsx` |

---

## Export Convention & Props Interfaces

- Default export the page/tab/form component.
- Name the export same as the filename:
  ```tsx
  const AllProjects = () => { ... };
  export default AllProjects;
  ```
- Suffix props interfaces with `Props`: `ProjectEmployeesTabProps`, `ProjectFormProps`.
- Tab components receive parent IDs in props: `{ projectId: string }`.
