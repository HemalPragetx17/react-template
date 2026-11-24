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
| Component | Import | Purpose |
|---|---|---|
| **Button** | `import { Button } from "../../components/ui";` | All interactive buttons (`variant="solid" \| "bordered" \| "flat" \| "light" \| "ghost"`, `color="primary" \| "danger" \| ...`) |
| **Modal / Dialog** | `import { Modal, ConfirmModal } from "../../components/ui";` | Popups, edit modals, confirmation dialogs |
| **Drawer** | `import { Drawer, DrawerHeader, DrawerBody, DrawerFooter } from "../../components/ui";` | Slide-over side panels |
| **Card** | `import { Card } from "../../components/ui";` | Container cards, dashboard widgets, content blocks |
| **Tabs** | `import { Tabs } from "../../components/ui";` | Tab navigation headers and views |
| **Accordion** | `import { Accordion, AccordionItem } from "../../components/ui";` | Expandable/collapsible content sections |
| **Badge / Chip** | `import { Badge, Chip } from "../../components/ui";` | Status indicators, tags, counters |
| **Breadcrumbs** | `import { Breadcrumbs } from "../../components/ui";` | Page hierarchy navigation |
| **Dropdown / Popover** | `import { Dropdown, Popover } from "../../components/ui";` | Action menus, floating panels |
| **Feedback** | `import { Spinner, Skeleton, Tooltip } from "../../components/ui";` | Loaders, placeholders, hover hints |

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

## 4. Design-from-Image Workflow

When given an image, screenshot, or mockup to design:
1. **Visual Element Inventory**:
   - Inspect the image and map every visual element to the corresponding component in `src/components/ui/` or `CustomTable`.
2. **Form Elements**:
   - Any input, dropdown, toggle, radio, datepicker, or file upload MUST be rendered via Formik `<Field component={...} />`.
3. **Buttons & Actions**:
   - Use `Button` with appropriate `variant` (`solid`, `bordered`, `flat`) and `color` (`primary`, `danger`, `success`, `default`).
4. **Layout & Responsiveness**:
   - Wrap layouts in responsive grid/flex containers per `.agents/rules/responsive-design.md`.
5. **No Ad-Hoc Components**:
   - Do NOT create custom input wrappers, unstyled HTML buttons, or third-party UI widgets when the project already provides them.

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
