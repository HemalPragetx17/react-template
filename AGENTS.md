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
   - State refs for `CustomTable`, `useRef` pagination/sorting patterns, Formik forms, Redux table loaders, explicit `toast.error(error?.message)` in all API catch blocks (strictly NO client-side fallback messages; display only what server sends), and strict anti-patterns.

5. [**Full-Spectrum Responsive Design Rules**](.agents/rules/responsive-design.md)
   - Responsive design standards using `px` units, viewport spectrum guidelines, container wrapping, grid stacking, and mobile-to-4K verification checklist.

6. [**Strict Component Usage & Design Guidelines**](.agents/rules/component-usage-and-design.md)
   - **MANDATORY**: Whenever designing from images, mockups, or specs:
     - **Inputs & Forms**: MUST use Formik `<Field component={Component} />` with components from `src/components/ui/` (`Input`, `SelectDropdown`, `DateInput`, `PhoneInput`, `Switch`, `Textarea`, `Checkbox`, `Radio`, `FileInput`, `DateTimePicker`, `TimePicker`).
     - **Tables**: MUST use `CustomTable` from `src/components/custom-table/CustomTable`.
     - **UI Elements**: MUST use project components from `src/components/ui/`:
       - `<Card>` & `<CardBody>` for all cards/widgets (strictly NO raw container `<div>` cards).
       - `<Button>` for all clickable actions, text links with arrows, and dismiss buttons (strictly NO raw `<button>`).
       - `<Slider>` for all progress indicators and meter bars (strictly NO raw progress `<div>`s).
       - `<Avatar>` for all user profiles/initials (strictly NO raw `<img>` or `<div>` initials).
       - `<Badge>` for notification counts/dots, `<Chip>` for status tags and category pills.
       - `<Modal>` / `<ConfirmModal>` for popups, `<Drawer>` for side sheets, `<Dropdown>` for kebab action menus.
       - `<Tabs>` & `<Tab>` for view switchers, `<Accordion>` for collapsible sections, `<Breadcrumbs>` for trails.
       - `<Skeleton>` & `<Spinner>` for loading states, `<Tooltip>` & `<Popover>` for hover hints.
       - Strictly NO raw HTML primitives or external UI libraries.
     - **Static Data**: MUST store static mock data ONLY in `{entity}MockData.json` at the root of the feature folder. Never write inline static arrays in page files.
