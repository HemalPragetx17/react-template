# Strict Component Usage & Design-to-Code Guidelines

> **CRITICAL / MANDATORY RULE**:
> Whenever instructed to design, build, or refactor any UI screen, page, modal, form, or table—especially when implementing from images, screenshots, or mockups—you **MUST STRICTLY** use the project's existing custom UI components and Formik input bindings.
>
> **NEVER** use raw HTML inputs (`<input>`, `<select>`, `<textarea>`), raw tables (`<table>`), raw buttons (`<button>`), or ad-hoc wrappers when an existing project component is available.
> **NEVER** install or import external UI component libraries when the project already provides an equivalent in `src/components/`.

---

## 1. Component Registry & Import Sources

Always import from the central UI barrel file `../../components/ui` (or `src/components/ui`) and `src/components/custom-table/CustomTable`.

### UI Components (`src/components/ui`)
Every UI element in the project **MUST** be sourced from `src/components/ui`. Never build custom equivalents or use raw HTML primitives:

| Component | Import | Mandatory Purpose & Usage Guidelines |
|---|---|---|
| **Button** | `import { Button } from "../../components/ui";` | **ALL** clickable actions, submit/cancel, text links with arrows (e.g. `"View all →"` via `variant="light"`), close/dismiss buttons (`isIconOnly`), and action bars. |
| **Card** | `import { Card, CardHeader, CardBody, CardFooter } from "../../components/ui";` | **ALL** widget cards, dashboard containers, statistics panels, and content blocks. Never use raw `<div className="border rounded-...">`. |
| **Slider** | `import { Slider } from "../../components/ui";` | **ALL** progress bars, completion meters, testing percentages, and value sliders. Use `isReadOnly`, `size`, `color`, and `showValueLabel`. |
| **Avatar** | `import { Avatar } from "../../components/ui";` | **ALL** user profile pictures, avatars, team member initials, and circular entity icons. Never use raw `<img>` or rounded `<div>` initials. |
| **Badge** | `import { Badge } from "../../components/ui";` | Notification dots, counter badges overlaid on icons/avatars (`color="primary" \| "danger"`, `shape="circle"`). |
| **Chip** | `import { Chip } from "../../components/ui";` | Status pills, category tags, filters, removable labels (`variant="solid" \| "bordered" \| "flat" \| "light"`). Never style raw `<span>` pills. |
| **Accordion** | `import { Accordion, AccordionItem } from "../../components/ui";` | **ALL** expandable/collapsible sections, FAQs, and toggleable detail panels. Never use custom boolean toggle state with raw `<div>`. |
| **Tabs** | `import { Tabs, Tab } from "../../components/ui";` | **ALL** view switchers, category tabs, and sub-page navigators (`variant="solid" \| "bordered" \| "light" \| "underlined"`). |
| **Stepper** | `import { Stepper } from "../../components/ui";` | **ALL** multi-step workflows, progress steppers, and vertical timelines (`orientation="horizontal" \| "vertical"`, `variant="numbered" \| "icon" \| "bullet" \| "none"`, `connectorStyle="line" \| "dotted"`, `StepItem.content`). |
| **Drawer** | `import { Drawer, DrawerHeader, DrawerBody, DrawerFooter, useDisclosure } from "../../components/ui";` | **ALL** slide-out side sheets, filter drawers, quick view side panels. Never create custom fixed right `<div>` animations. |
| **Modal / Dialog** | `import { Modal, ConfirmModal } from "../../components/ui";` | **ALL** dialog popups, delete confirmations, bulk import modals, and edit forms. Never create custom fixed overlay `<div>`s. |
| **Dropdown** | `import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, DropdownSection } from "../../components/ui";` | **ALL** kebab action menus (three-dots `⋮`), profile menus, and multi-action buttons. Never create custom absolute floating menus. |
| **Popover** | `import { Popover } from "../../components/ui";` | Floating contextual panels triggered by hover/click (rich tooltips, mini filters, preview popovers). |
| **Tooltip** | `import { Tooltip } from "../../components/ui";` | Hover text hints, truncated text previews, icon button descriptions. Never use native browser `title="..."` attributes. |
| **Skeleton** | `import { Skeleton } from "../../components/ui";` | Content placeholders, skeleton loading cards, and shimmer states while fetching data. |
| **Spinner** | `import { Spinner } from "../../components/ui";` | Loading spinners for buttons, table overlays, and inline page loaders. |
| **Breadcrumbs** | `import { Breadcrumbs } from "../../components/ui";` | Page hierarchy navigation trails (`Home > Students > Profile`). Never build custom slash/arrow trails. |
| **Pagination** | `import { Pagination } from "../../components/ui";` | Numbered page switchers for lists not using `CustomTable`. |
| **Rating** | `import { Rating } from "../../components/ui";` | Star ratings, feedback scores, and visual review displays. |
| **ToggleButton** | `import { ToggleButton, ToggleButtonGroup } from "../../components/ui";` | Segmented option switchers (e.g. List vs Grid view, Day vs Week vs Month). |
| **TextEditor** | `import { TextEditor } from "../../components/ui";` | Rich text inputs (WYSIWYG) for email templates, announcements, and notes. |
| **Navbar** | `import { Navbar, NavbarBrand, NavbarContent, NavbarItem } from "../../components/ui";` | Top navigation headers and brand bars. |

### Tables (`src/components/custom-table/CustomTable`)
| Component | Import | Purpose |
|---|---|---|
| **CustomTable** | `import CustomTable from "../../components/custom-table/CustomTable";` | All data tables, list views, and tabular listings |

---

## 2. Strict Formik + Custom Input Rule

Every form in the application **MUST** be implemented using Formik with custom inputs passed directly via the `<Field component={...} />` prop.

### Input Components (`src/components/ui`)
All inputs live in `src/components/ui` and are designed to receive Formik props (`field`, `form`) automatically:

| Input Component | Formik Field Usage | Common Props |
|---|---|---|
| **Input** | `<Field name="..." component={Input} />` | `type="text" \| "email" \| "password" \| "number"`, `label`, `placeholder`, `isClearable`, `startContent`, `endContent` |
| **SelectDropdown** | `<Field name="..." component={SelectDropdown} />` | `label`, `placeholder`, `options={[{ label, value }]}`, `isMulti`, `isClearable`, `isSearchable` |
| **DateInput** | `<Field name="..." component={DateInput} />` | `label`, `placeholder`, `isClearable` |
| **DateTimePicker** | `<Field name="..." component={DateTimePicker} />` | `label`, `isClearable`, `timeMode="clock"` |
| **TimePicker** | `<Field name="..." component={TimePicker} />` | `label`, `mode="clock"`, `isClearable` |
| **PhoneInput** | `<Field name="..." component={PhoneInput} />` | `label`, `defaultCountry="IN"`, `placeholder`, `onChange={(val, country) => { ... }}` |
| **Textarea** | `<Field name="..." component={Textarea} />` | `label`, `placeholder`, `rows` |
| **Checkbox** | `<Field name="..." component={Checkbox} />` | `label`, `checked` |
| **CheckboxGroup** | `<Field name="..." component={CheckboxGroup} />` | `label`, `options` |
| **Radio** | `<Field name="..." component={Radio} />` | `label`, `orientation="horizontal" \| "vertical"`, `options={[{ label, value }]}` |
| **Switch** | `<Field name="..." component={Switch} />` | `label`, `activeLabel="Active"`, `inactiveLabel="Inactive"`, `size="sm" \| "md" \| "lg"` |
| **FileInput** | `<Field name="..." component={FileInput} />` | `label`, `mode="dropzone"`, `deleteName="imageToDelete"`, `imageArray={...}` |
| **OTPInput** | `<Field name="..." component={OTPInput} />` | `numInputs={6}` |

### Standard Formik Pattern:
```tsx
import React from "react";
import { Formik, Form, Field } from "formik";
import {
  Button,
  Input,
  SelectDropdown,
  DateInput,
  PhoneInput,
  Switch,
  Textarea,
} from "../../components/ui";

<Formik
  initialValues={initialState}
  validationSchema={ValidationSchema}
  onSubmit={handleSubmit}
  validateOnBlur={false}
  validateOnChange={true}
  enableReinitialize={true}
>
  {({ handleSubmit, setFieldValue }) => (
    <Form onSubmit={handleSubmit} className="space-y-4">
      {/* Text / Email Input */}
      <Field
        name="name"
        label="Full Name"
        placeholder="Enter full name"
        component={Input}
      />

      {/* Select Dropdown */}
      <Field
        name="role"
        label="Role"
        placeholder="Select role"
        options={roleOptions}
        component={SelectDropdown}
      />

      {/* Date Input */}
      <Field
        name="startDate"
        label="Start Date"
        placeholder="Select date"
        isClearable={true}
        component={DateInput}
      />

      {/* Phone Input */}
      <Field
        name="phone"
        label="Phone Number"
        defaultCountry="US"
        onChange={(value: string, country: any) => {
          setFieldValue("phone", value ?? "");
          setFieldValue("phoneCountry", country ?? "");
        }}
        component={PhoneInput}
      />

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
        <Button type="button" variant="bordered" color="danger" onClick={handleClose}>
          Cancel
        </Button>
        <Button type="submit" variant="solid" color="primary">
          Submit
        </Button>
      </div>
    </Form>
  )}
</Formik>
```

---

## 3. Strict Data Table Pattern (`CustomTable`)

For any listing or tabular data, you **MUST** use `CustomTable` with ref-based pagination and sorting:

```tsx
import CustomTable, { type IActionMenuItem } from "../../components/custom-table/CustomTable";

<CustomTable
  columns={columns}
  data={records}
  totalCountRef={totalCountRef}
  pageRef={pageRef}
  sortRef={sortRef.current ?? undefined}
  onSetPageDetailsReceived={handleSetPageDetails}
  onSortDetailsReceived={handleSetSortDetails}
/>
```

---

## 4. Design-from-Image Workflow & Pre-Flight Self-Audit

When given an image, screenshot, or mockup to design, you **MUST** follow this workflow and complete the mandatory pre-flight checklist **BEFORE** finalizing any code:

### Mandatory Visual Mapping Checklist
1. **Cards & Containers (`<Card>`, `<CardBody>`)**:
   - Every widget, card, section box, or dashboard panel **MUST** be wrapped in `<Card>` and `<CardBody>` from `src/components/ui`.
   - **FORBIDDEN**: Never write raw `<div className="border rounded-2xl ...">` or ad-hoc wrappers for standalone card sections. Use `<Card className="...">` with props and Tailwind overrides instead.
2. **Buttons & Clickable Actions (`<Button>`)**:
   - Every single interactive action **MUST** use `<Button>` from `src/components/ui`.
   - This includes:
     - Standard solid / outlined action buttons.
     - Text links with icons or arrows (e.g. `"26 below 85 →"`, `"View details →"`): use `<Button variant="light" size="xs">` with custom text styling.
     - Dismiss / close buttons (e.g. `"✕"`): use `<Button isIconOnly variant="light">`.
     - Header action buttons and filter reset buttons.
   - **FORBIDDEN**: Never write raw `<button>` or unstyled `<a>` tags.
3. **Progress Bars, Sliders & Meters (`<Slider>`)**:
   - Any visual progress bar, completion percentage bar, or range meter **MUST** use `<Slider>` from `src/components/ui` (with `isReadOnly`, custom colors, and size).
   - **FORBIDDEN**: Never construct progress bars with raw nested `<div>`s (`<div className="bg-gray-200"><div className="bg-green-500 ...">`).
4. **User Avatars & Profile Circles (`<Avatar>`)**:
   - Any user profile picture, avatar placeholder, initials bubble, or circular profile icon **MUST** use `<Avatar>` from `src/components/ui`.
   - **FORBIDDEN**: Never write raw `<img className="rounded-full ...">` or `<div className="rounded-full bg-blue-500">JD</div>`.
5. **Status Badges, Tags & Pills (`<Chip>`, `<Badge>`)**:
   - Status indicators (Active, Inactive, Pending), tags, category chips, and removable filter pills **MUST** use `<Chip>` from `src/components/ui`.
   - Counter badges and notification dots overlaid on icons **MUST** use `<Badge>` from `src/components/ui`.
   - **FORBIDDEN**: Never write raw `<span className="px-2 py-1 rounded bg-green-100 text-green-800">`.
6. **Tabs & View Switchers (`<Tabs>`, `<Tab>`)**:
   - Any tabbed interface, sub-page navigation, or segmented switchers **MUST** use `<Tabs>` and `<Tab>` from `src/components/ui`.
   - **FORBIDDEN**: Never build custom tab headers with raw `<div>` or `<button>` flex rows.
7. **Expandable / Collapsible Sections (`<Accordion>`, `<AccordionItem>`)**:
   - Any collapsible panel, FAQ item, or expandable details section **MUST** use `<Accordion>` and `<AccordionItem>` from `src/components/ui`.
   - **FORBIDDEN**: Never manage expand/collapse state with custom boolean hooks and raw collapsible `<div>`s.
8. **Slide-Out Sheets & Drawers (`<Drawer>`)**:
   - Any slide-over panel, side sheet, or filter panel **MUST** use `<Drawer>` and `useDisclosure()` from `src/components/ui`.
   - **FORBIDDEN**: Never write custom fixed right-aligned animated `<div>` overlays.
9. **Dialogs & Confirmation Popups (`<Modal>`, `<ConfirmModal>`)**:
   - Any popup modal, form dialog, or confirmation dialog **MUST** use `<Modal>` or `<ConfirmModal>` from `src/components/ui`.
   - **FORBIDDEN**: Never build custom fixed modal overlays with raw backdrop `<div>`s.
10. **Action Menus & Context Menus (`<Dropdown>`)**:
    - Any three-dot action menu (`⋮`), table row actions menu, or user profile dropdown **MUST** use `<Dropdown>`, `<DropdownTrigger>`, `<DropdownMenu>`, and `<DropdownItem>` from `src/components/ui`.
    - **FORBIDDEN**: Never create custom absolute-positioned floating menus with manual click-away listeners.
11. **Contextual Cards & Tooltips (`<Popover>`, `<Tooltip>`)**:
    - Floating detail panels or hover popups **MUST** use `<Popover>` from `src/components/ui`.
    - Tooltips and hover text hints **MUST** use `<Tooltip>` from `src/components/ui`.
    - **FORBIDDEN**: Never use native browser `title="..."` attributes for custom tooltips.
12. **Loading States (`<Skeleton>`, `<Spinner>`)**:
    - Placeholder cards and loading skeletons **MUST** use `<Skeleton>` from `src/components/ui`.
    - Button spinners and section loaders **MUST** use `<Spinner>` from `src/components/ui`.
    - **FORBIDDEN**: Never build custom CSS pulsing divs (`animate-pulse`) or raw SVG spinners.
13. **Navigation Trails (`<Breadcrumbs>`)**:
    - Page hierarchy navigation **MUST** use `<Breadcrumbs>` from `src/components/ui`.
    - **FORBIDDEN**: Never write inline `Home / Students / Details` with custom flex `<span>` items.
14. **Form Elements (Formik + `<Field component={...} />`)**:
    - Every input, select dropdown, search filter, toggle, radio, datepicker, or file upload MUST be rendered via Formik `<Field component={...} />` using components from `src/components/ui/`.
    - **FORBIDDEN**: Never write raw `<input>`, `<select>`, `<textarea>`, or custom input wrappers.
15. **Data Tables (`<CustomTable>`)**:
    - Any tabular or list view MUST use `CustomTable` with ref-based pagination and sorting.
    - **FORBIDDEN**: Never write raw `<table>`, `<tr>`, or `<td>`.

### Strict Zero-Tolerance Forbidden Primitives Table
| What You See in Design | NEVER Do This (Forbidden) | ALWAYS Do This (Mandatory) |
|---|---|---|
| Card / Widget container | `<div className="bg-white border rounded-...">` | `<Card><CardBody>...</CardBody></Card>` |
| Text link / Arrow action | `<button onClick={...}>Details →</button>` | `<Button variant="light" size="xs" onClick={...}>Details →</Button>` |
| Close / Dismiss icon | `<button onClick={...}>✕</button>` | `<Button isIconOnly variant="light" onClick={...}>✕</Button>` |
| Progress indicator | `<div className="w-full bg-gray-100"><div style={{ width: '60%' }} /></div>` | `<Slider isReadOnly value={60} ... />` |
| User avatar / Initials bubble | `<img className="rounded-full" />` or `<div className="rounded-full">JD</div>` | `<Avatar src="..." name="John Doe" />` |
| Status tag / Category pill | `<span className="px-2 py-1 bg-green-100 text-green-800 rounded">Active</span>` | `<Chip color="success" variant="flat">Active</Chip>` |
| Notification counter / Dot | `<span className="absolute top-0 right-0 bg-red-500 rounded-full">3</span>` | `<Badge content={3} color="danger">...</Badge>` |
| Tab navigation bar | `<div className="flex border-b"><button>Tab 1</button>...</div>` | `<Tabs><Tab key="1" title="Tab 1">...</Tab></Tabs>` |
| Accordion / Collapsible section | `<div onClick={() => setOpen(!open)}>{open && ...}</div>` | `<Accordion><AccordionItem title="...">...</AccordionItem></Accordion>` |
| Slide-out side drawer | `<div className="fixed right-0 top-0 w-80 ...">` | `<Drawer isOpen={isOpen} onOpenChange={onOpenChange}>...</Drawer>` |
| Modal / Popup dialog | `<div className="fixed inset-0 bg-black/50 flex ...">` | `<Modal isOpen={isOpen} onOpenChange={onOpenChange}>...</Modal>` |
| Kebab (⋮) / Context action menu | `<div className="absolute right-0 mt-2 bg-white shadow ...">` | `<Dropdown><DropdownTrigger>...</DropdownTrigger><DropdownMenu>...</DropdownMenu></Dropdown>` |
| Hover hint / Tooltip | `<div title="Tooltip text">...</div>` | `<Tooltip content="Tooltip text">...</Tooltip>` |
| Skeleton / Loading shimmer | `<div className="animate-pulse bg-gray-200 h-4 rounded" />` | `<Skeleton className="h-4 rounded-lg" />` |
| Spinner / Inline loader | `<svg className="animate-spin ..." />` | `<Spinner size="sm" />` |
| Breadcrumb trail | `<div>Home / Class / Details</div>` | `<Breadcrumbs><BreadcrumbItem>Home</BreadcrumbItem>...</Breadcrumbs>` |
| Form Input / Dropdown | `<input type="text" ... />` or `<select>` | `<Field name="..." component={Input} />` or `SelectDropdown` |
| Table / Grid listing | `<table>...</table>` | `<CustomTable columns={...} data={...} />` |

---

## 5. Static / Mock Data Rule

When designing, prototyping, or implementing screens with static data before real APIs are available:
- **STRICTLY FORBIDDEN**: Never write large hardcoded mock objects or inline arrays directly inside page or component JSX files.
- **MANDATORY JSON FILE**: All static mock data **MUST** be placed in a single dedicated JSON file named `{entity}MockData.json` at the **root of the feature folder**:
  - Example: `src/pages/projects/projectMockData.json`
  - Example: `src/pages/users/userMockData.json`
- **Import & Usage**:
  ```tsx
  import projectMockData from "./projectMockData.json";
  ```
- Once backend APIs are connected, delete `{entity}MockData.json` to keep the codebase clean.
