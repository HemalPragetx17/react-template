# Code Patterns & Best Practices

Follow patterns established in `AllProjects.tsx`, `ProjectDetails.tsx`, `ProjectEmployeesTab.tsx`, and `ProjectForm.tsx`.

---

## Import Order

1. React / hooks
2. Third-party (`formik`, `react-redux`, `react-router-dom`, icons)
3. `../../components/*`
4. `../../models/*`
5. `../../services/*`
6. `../../shared/*` (enums, constants)
7. `../../store/*`
8. `../../utils/*`
9. Same-folder relatives (`./ProjectForm`)

---

## List Page (`All{Entity}.tsx`)

### Table State Refs
```tsx
// Refs for table state (not useState)
const totalCountRef = useRef<number>(Digits.Zero);
const formRef = useRef<IFilters>(initialState);
const pageRef = useRef<Pagination>(PAGINATION);
const sortRef = useRef<SortDescriptor | null>(null);
const recordRef = useRef<IModel | null>(null); // for edit modal

const [records, setRecords] = useState<IModel[]>([]);
const [openDialog, setOpenDialog] = useState(false);
```

### Fetch Function
- `dispatch(handleTableLoader(true))` before call, `false` in `.finally()`.
- Build `params` with `page`, `limit`, `sortKey`, `sortOrder`, `needCount`, `searchTerm`, filters.
- On success: set `totalCountRef.current`, map records, `setRecords`.
- On error (`.catch`): **MUST** call `if (error?.message) toast.error(error.message)` (or `toast.error(error?.message)`) and reset fallback state (e.g. `setRecords([])`).
- **NO FALLBACK ERROR MESSAGES**: **NEVER** add client-side fallback text to `toast.error` (e.g. `|| "Failed to fetch..."` or `|| "Something went wrong"` is strictly prohibited). Only display the exact message sent by the server.
- Use `.then().catch().finally()` or `try...catch...finally` chain. Always turn off loaders in `.finally()`.

### Row Mapping
```tsx
const mapResponseToColumns = (res: IModel, index: number) => ({
  ...res,
  index: index + 1, // page-local index only; CustomTable adds global offset
  startDate: res.startDate ? DateToMonthDayYearString(res.startDate) : null,
});
```
- Guard nested API fields (`emp?.reference?._id`) before mapping.
- Coerce types to match `models/` (e.g. `weeklyHours` is `string`).

### CustomTable Wiring
```tsx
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

### Filter / Tab Change
Reset pagination and sort before fetching:
```tsx
pageRef.current = { ...pageRef.current, page: Digits.One };
sortRef.current = null;
getRecords(formRef.current);
```

---

## Detail Page (`{Entity}Details.tsx`)

- Read ID from `useLocation().state?.id`.
- Fetch in `useEffect` when ID present.
- Back button → `navigate(Routing.AllProjects)`.
- Tabs: local `activeTab` state; render tab components conditionally.
- Pass context down: `<ProjectEmployeesTab projectId={project?._id ?? ""} />`.
- Edit modal: transform API shape → form shape before passing to `{Entity}Form`.

---

## Tab Component (`{Parent}{Feature}Tab.tsx`)

- Props: `{ projectId: string }` (or relevant parent ID).
- Own `pageRef`, `sortRef`, `totalCountRef`, and fetch logic.
- Return only the table/section — no page title or outer layout.
- Wrap in `<div className="w-full">`.

---

## Form Component (`{Entity}Form.tsx`)

- Props: `{ entity: IModel | null; onEntityAdd: () => void; handleDialogClose: () => void }`.
- Formik + `Field` + shared UI inputs (`Input`, `SelectDropdown`, `DateInput`).
- Validation from `validation/{domain}/`.
- `dispatch(handleFormLoader(true/false))` on submit.
- `toast.success` on success, call `onEntityAdd()` to refresh parent list.
- On error (`.catch`): **MUST** call `if (error?.message) toast.error(error.message)` (or `toast.error(error?.message)`). Never provide client-side fallback text.
- Strip UI-only fields before API call (e.g. `dummyEmployeeSelect`).

---

## Layout Conventions

- Root wrapper: `<section className="space-y-5">`
- Page title: `<h1 className="text-2xl font-bold text-neutral-900">`
- Tables inside `<Card shadow="sm"><CardBody className="p-0">`
- Status tabs: `<Tabs variant="underlined" ... className="gap-6 [&_[role=tabpanel]]:hidden ...">`

---

## Anti-Patterns (Do NOT)

- Do **not** pass fallback error messages to `toast.error()` (e.g. `toast.error(error?.message || "Failed to...")` is strictly forbidden) — only display what the server sends.
- Do **not** omit `toast.error()` in `.catch()` / `catch (error)` — Axios interceptors handle only infrastructure/auth; every API call must explicitly display error feedback to the user.
- Do **not** put API calls inline in JSX — use named async functions.
- Do **not** compute global row index in mapped data — use `index + 1` only.
- Do **not** store pagination/sort in `useState` when using `CustomTable` refs.
- Do **not** add business enums or interfaces in page files — use `shared/enums/` and `models/`.
