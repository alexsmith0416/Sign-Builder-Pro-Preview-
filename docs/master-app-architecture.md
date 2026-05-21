# Master Power Apps Application — Architecture & Build Plan

> One "Master" Power App that hosts five sub-apps, routes users by role, shares a single Dataverse, and integrates with Microsoft Business Central plus existing React codebases.

---

## 1. Executive summary

**Recommended shape**

| Layer | Choice | Why |
|---|---|---|
| Shell / launcher | **Canvas app** with a Home screen + role router | Full UI control for splash, KPIs, photo reel; can launch any sub-app via `Launch()` |
| Sub-apps | Mix of **native canvas apps** and **PCF-wrapped React** | Reuse existing React (Sign Builder Pro) without rewriting; build simpler apps native |
| Data | **Microsoft Dataverse** as system of record | Single security model, one place for cross-app data, native to Power Platform |
| ERP integration | **Dataverse ⇄ Business Central first-party integration** | Bi-directional sync of Customers / Items / Vendors as real Dataverse tables, not virtual |
| AuthN/AuthZ | **Microsoft Entra ID security groups** + **Dataverse security roles** | Role-based routing in the shell, row/column security in the data layer |
| Cross-app glue | **Power Automate** flows + shared canvas components | Notifications, approvals, sync jobs, reusable UI |
| Project tracking | **Linear API** via Power Automate HTTP connector → Dataverse `Tasks` table | Surface Linear status inside the master app |

**Why a Canvas shell over a Model-driven shell**

A model-driven shell is tempting because it's Dataverse-native and gives you a sitemap for free — but it constrains your splash screen, branded home, KPI tiles, and photo reel. You can still embed model-driven *pages* inside a canvas app when you want grid/form CRUD. Canvas gives you the launcher + brand experience you described; model-driven pages give you the structured data UX where it matters.

---

## 2. App overview

### 2.1 Sub-apps and ownership

| Sub-app | Audience | Build approach | Primary data |
|---|---|---|---|
| **Project Scheduler** | Operations, Sales | Native canvas (or model-driven page) | Dataverse: `Projects`, `Milestones`; BC: `SalesOrders` |
| **Weekly Scheduler** | Operations, Sales, Employees (filtered by department) | Native canvas | Dataverse: `ScheduleEntries`, `Resources`, `EmployeeProfiles` |
| **Sign Builder Pro** | Operations, Sales | **PCF control wrapping the existing React app** | Dataverse: `SignDesigns`, `DesignAssets`; BC: `Items` (sign materials) |
| **Time & Photo Capture** | Operations, Employees | Native canvas (mobile-first) | Dataverse: `TimeEntries`, `PhotoCaptures` (file column) |
| **Sales Hub** | Operations, Sales | Native canvas + embedded Power BI | Dataverse: `Leads`, `Opportunities`; BC: `Customers`, `SalesOrders` |

### 2.2 Roles → app access matrix

| Role / group | Project Scheduler | Weekly Scheduler | Sign Builder Pro | Time & Photo Capture | Sales Hub |
|---|---|---|---|---|---|
| Operations | ✅ Edit | ✅ Edit | ✅ Edit | ✅ Edit | ✅ Edit |
| Sales | — | ✅ View own | ✅ Edit | — | ✅ Edit |
| Employees · Production | — | ✅ Filtered to Production | — | ✅ Edit own | — |
| Employees · Installation | — | ✅ Filtered to Installation | — | ✅ Edit own | — |
| Employees · Shipping | — | ✅ Filtered to Shipping | — | ✅ Edit own | — |

### 2.3 Per-role home screen content

Common to all:
- Greeting + today's date/weather
- Announcements feed (pinned by Operations)
- Upcoming events / holidays
- Employee birthdays this week
- Recent completion photo reel (last N photos from Time & Photo Capture)
- App tiles (only the ones the role can launch)

Role-specific additions (recommended):

| Role | Add to home |
|---|---|
| Operations | Cross-app KPIs (jobs in progress, on-time %, revenue MTD), open approvals queue, resource utilization, equipment/vehicle status board |
| Sales | Pipeline value, opps closing this week, quote-to-order conversion, recent customer activity, leaderboard |
| Employees | Today's schedule (their assignments), clock-in widget, safety reminder of the day, "submit a photo" quick action, paystub/PTO link |

Other recommendations you didn't list:
- **Global search bar** (searches across Dataverse: project #, customer, sign job)
- **Quick actions** strip (role-aware shortcuts — "Clock in", "New lead", "Start design")
- **Activity feed** (cross-app, last 24h)
- **Help / onboarding** drawer for new hires
- **Push notifications** via Power Automate (sign approval needed, schedule change, etc.)

---

## 3. Flowchart — navigation & routing

```mermaid
flowchart TD
    Start([User opens Master App]) --> SSO[Entra ID single sign-on]
    SSO --> Splash[Splash screen<br/>brand + loading]
    Splash --> RoleCheck{Resolve role<br/>via Entra security groups}

    RoleCheck -->|Operations| OpsHome[Operations Home<br/>KPIs · announcements · all-app tiles]
    RoleCheck -->|Sales| SalesHome[Sales Home<br/>pipeline KPIs · sales-app tiles]
    RoleCheck -->|Employee| DeptCheck{Which department?}
    RoleCheck -->|No group| Denied[Access denied screen<br/>contact admin]

    DeptCheck -->|Production| EmpProd[Employee Home · Production]
    DeptCheck -->|Installation| EmpInst[Employee Home · Installation]
    DeptCheck -->|Shipping| EmpShip[Employee Home · Shipping]

    OpsHome --> AllApps[Project Scheduler · Weekly Scheduler ·<br/>Sign Builder Pro · Time & Photo · Sales Hub]
    SalesHome --> SalesApps[Sales Hub · Weekly Scheduler · Sign Builder Pro]
    EmpProd --> EmpApps1[Weekly Scheduler · Time & Photo Capture]
    EmpInst --> EmpApps2[Weekly Scheduler · Time & Photo Capture]
    EmpShip --> EmpApps3[Weekly Scheduler · Time & Photo Capture]
```

---

## 4. Flowchart — data & integration

```mermaid
flowchart LR
    subgraph Master["Master Canvas App (shell)"]
      Shell[Home / router / shared components]
    end

    subgraph SubApps["Sub-apps"]
      PS[Project Scheduler]
      WS[Weekly Scheduler]
      SB["Sign Builder Pro<br/>(PCF wraps React)"]
      TP[Time & Photo Capture]
      SH[Sales Hub]
    end

    subgraph Dataverse["Microsoft Dataverse (single source of truth)"]
      AppData[(Custom tables:<br/>Projects · ScheduleEntries ·<br/>SignDesigns · TimeEntries ·<br/>PhotoCaptures · Leads ·<br/>Announcements · Events ·<br/>EmployeeProfiles)]
      SyncedBC[(BC-synced tables:<br/>Customers · Items · Vendors ·<br/>SalesOrders)]
    end

    subgraph BC["Microsoft Business Central"]
      BCData[(ERP master data<br/>+ transactions)]
    end

    subgraph External["External"]
      Linear[Linear API]
      M365[Office 365 / Entra<br/>users · groups · calendar]
      PBI[Power BI tiles]
    end

    Shell --> PS & WS & SB & TP & SH
    PS & WS & SB & TP & SH --> AppData
    PS & SH --> SyncedBC
    SyncedBC <-->|first-party integration| BCData
    Shell --> M365
    Shell --> PBI

    PA[Power Automate flows] --> Linear
    PA --> AppData
    Linear -.tasks/status.-> PA
```

---

## 5. Flowchart — auth & permissions

```mermaid
flowchart TD
    Login[User opens app] --> Entra[Entra ID SSO]
    Entra --> Groups[Read user's<br/>security group membership<br/>via Office365Groups connector]
    Groups --> Resolve{Find highest-priority group}

    Resolve -->|grp-Operations| RoleOps[Set varRole = Operations]
    Resolve -->|grp-Sales| RoleSales[Set varRole = Sales]
    Resolve -->|grp-Employees-Production| RoleP[Set varRole = Employee<br/>varDept = Production]
    Resolve -->|grp-Employees-Installation| RoleI[Set varRole = Employee<br/>varDept = Installation]
    Resolve -->|grp-Employees-Shipping| RoleS[Set varRole = Employee<br/>varDept = Shipping]
    Resolve -->|none| Block[Show access denied]

    RoleOps & RoleSales & RoleP & RoleI & RoleS --> DV[Dataverse enforces<br/>row + column security<br/>via security roles<br/>mapped to same groups]
    DV --> Home[Route to role-appropriate home screen]
```

---

## 6. Recommended technical architecture (detail)

### 6.1 Environments & ALM

Stand up three Dataverse environments:

- **Dev** — primary build, throwaway data
- **Test/UAT** — sanitized BC sandbox connection
- **Prod** — production BC connection

Ship between them with **Power Platform Solutions** (managed in Prod, unmanaged in Dev). Source-control with **Power Platform Pipelines** or Azure DevOps + the Power Platform Build Tools.

### 6.2 Solution structure

One **publisher** prefix (e.g. `sbp_`), one **base solution** ("SBP_Core") plus per-app solutions:

```
SBP_Core              ← tables, security roles, shared components, theme
SBP_Master            ← the shell canvas app
SBP_ProjectScheduler
SBP_WeeklyScheduler
SBP_SignBuilderPro    ← PCF control + canvas wrapper
SBP_TimeAndPhoto
SBP_SalesHub
SBP_Integrations      ← BC sync flows, Linear sync flows
```

### 6.3 Dataverse schema starter

| Table | Purpose | Key columns |
|---|---|---|
| `Project` | Master record for a job | Number, Customer (lookup → synced Customers), Status, StartDate, DueDate |
| `ScheduleEntry` | Calendar slot for resource/employee | Resource, Date, ShiftStart, ShiftEnd, Department, RelatedProject |
| `SignDesign` | Sign Builder Pro design records | Project, JSON spec, ThumbnailFile, RevisionNumber, ApprovalStatus |
| `TimeEntry` | Clock-in/out | Employee, Project, Start, End, BreakMinutes |
| `PhotoCapture` | Field photos | Project, Photo (file), GeoLocation, CapturedBy, CapturedAt, Stage |
| `Lead` / `Opportunity` | Sales Hub | Customer, Amount, Stage, Owner |
| `Announcement` | Home screen feed | Title, Body, Audience (multi-select role), StartsOn, EndsOn |
| `Event` | Holidays + company events | Title, Date, Type |
| `EmployeeProfile` | Extends Entra user | User (lookup), Department, Birthday, StartDate, Phone, ShirtSize |

Use **file columns** for photos and design thumbnails — they're cheaper than image columns and don't bloat row size.

### 6.4 Business Central integration

Use Microsoft's first-party **"Connect Dataverse to Business Central"** integration (configured in BC's *Dataverse Connection Setup*). It syncs:

- Customers, Vendors, Items, Item Categories, Unit of Measure
- Sales Orders, Sales Invoices, Sales Quotes
- Contacts, Currencies, Payment Terms

These appear as **real Dataverse tables** you can `Filter()` / `LookUp()` like any other. For anything not covered by the OOB integration (custom BC pages, real-time pricing), use the **Business Central connector** inside Power Automate or directly in Power Fx.

### 6.5 Reusing existing React apps (Sign Builder Pro)

Three viable paths, ranked:

1. **PCF (Power Apps Component Framework) — recommended for Sign Builder Pro.** Wrap the React app as a PCF code component using the modern React + virtual control template. It gets first-class access to Dataverse via the PCF context, fires events the host canvas app can react to, and ships inside your solution. Best fit for visual/canvas-heavy UIs.
2. **Custom Page + iframe.** Host the deployed React app on Azure Static Web Apps; embed via iframe inside a canvas custom page. Fast to set up; auth needs MSAL inside the React app to talk to Dataverse Web API.
3. **Rebuild as native canvas.** Best long-term consistency for *simple* apps (Weekly Scheduler, Time & Photo Capture). Don't do this for Sign Builder Pro — the design canvas would be painful in Power Fx.

### 6.6 Role resolution pattern (Power Fx sketch)

```powerfx
// App.OnStart — keep light; do heavy lookups in screen OnVisible
Set(varUser, Office365Users.MyProfileV2());
Set(
    varGroups,
    Office365Groups.ListGroupsThatUserIsMemberOf(varUser.mail).value
);
Set(
    varRole,
    Switch(
        true,
        !IsBlank(LookUp(varGroups, displayName = "grp-Operations")), "Operations",
        !IsBlank(LookUp(varGroups, displayName = "grp-Sales")), "Sales",
        !IsBlank(LookUp(varGroups, displayName = "grp-Employees-Production")), "Employee",
        !IsBlank(LookUp(varGroups, displayName = "grp-Employees-Installation")), "Employee",
        !IsBlank(LookUp(varGroups, displayName = "grp-Employees-Shipping")), "Employee",
        "Denied"
    )
);
Set(
    varDepartment,
    Switch(
        true,
        !IsBlank(LookUp(varGroups, displayName = "grp-Employees-Production")), "Production",
        !IsBlank(LookUp(varGroups, displayName = "grp-Employees-Installation")), "Installation",
        !IsBlank(LookUp(varGroups, displayName = "grp-Employees-Shipping")), "Shipping",
        Blank()
    )
);
Navigate(
    Switch(varRole,
        "Operations", scrHomeOperations,
        "Sales", scrHomeSales,
        "Employee", scrHomeEmployee,
        scrAccessDenied
    )
);
```

Belt-and-suspenders: **also** mirror these groups as Dataverse security roles so data access is enforced server-side even if a client bypass were attempted.

### 6.7 Shared component library

Build once, reference everywhere via a **canvas component library**:

- `cmpHeader` — branded top bar with user avatar, search, notifications
- `cmpAppTile` — uniform launcher tile (icon, label, badge)
- `cmpKpiCard` — KPI tile (label, value, trend, sparkline)
- `cmpAnnouncementCard`
- `cmpPhotoReel`
- `cmpEmptyState`
- `cmpToast`

Theme tokens (colors, radii, type scale) live as component properties so a single edit re-themes every app.

### 6.8 Linear ↔ Master app

Each sub-app maps to a Linear project. Approach:

- **Power Automate scheduled flow** (every 15 min) calls Linear's GraphQL API, upserts issues into a Dataverse `Tasks` table keyed by Linear issue ID.
- Master app's Operations home reads `Tasks` to show "open issues per app".
- Optional: when a Dataverse record is created (e.g. a customer reports a defect in Sign Builder Pro), a flow creates a corresponding Linear issue.

---

## 7. Phased build plan

| Phase | Duration (est.) | Deliverables |
|---|---|---|
| **0 — Discovery** | 1 wk | Confirm BC entities in scope, Entra group naming, licensing (Power Apps per-app vs per-user), data residency |
| **1 — Foundation** | 2–3 wks | 3 Dataverse environments · Entra security groups · BC ⇄ Dataverse integration live in Dev · base solution + publisher · component library v1 · master shell with auth/routing/role-based home shells |
| **2 — Shared services** | 1–2 wks | Announcements / Events / Birthdays / Photo reel data + UI · global search · notifications via Power Automate · Linear sync flow |
| **3 — Sub-apps (parallelizable)** | 4–8 wks | Project Scheduler · Weekly Scheduler · Time & Photo Capture · Sales Hub · Sign Builder Pro PCF |
| **4 — Cross-app polish** | 2 wks | Deep links between apps · cross-app KPIs on Operations home · UAT · performance pass · accessibility pass |
| **5 — Pilot → rollout** | 2 wks | Pilot with one department · feedback loop · prod cutover · training materials |

---

## 8. Key decisions still to make

Flagging the things that need your input before/early in Phase 0 — they meaningfully change the build:

1. **Licensing model.** Per-app plans cap users at specific apps; per-user is simpler but pricier. Affects whether sub-apps stay as separate canvas apps or get consolidated into the shell as screens.
2. **Mobile-first vs desktop-first.** Time & Photo Capture is obviously mobile; Sign Builder Pro is obviously desktop. The shell needs to detect form factor and route accordingly.
3. **Photo storage.** Dataverse file column (simple, billable storage) vs SharePoint document library (cheaper at scale, looser security) vs Azure Blob (most flexible, more plumbing).
4. **Offline support.** Critical for Time & Photo Capture at remote install sites. Canvas apps have a `LoadData/SaveData` offline pattern; PCF doesn't really. Decide per app.
5. **Sign Builder Pro keeps React.** Confirm we're going PCF (not rebuilding native) so the existing codebase can be reused.
6. **Real-time vs scheduled BC sync.** OOB integration is near-real-time for the supported entities. For anything custom in BC, decide whether on-demand Power Automate calls are acceptable latency.

---

## 9. Risks & mitigations

| Risk | Mitigation |
|---|---|
| BC ⇄ Dataverse sync conflicts (same record edited both sides) | Define BC as authoritative for master data (Customers/Items/Vendors); apps edit transactional data only |
| Canvas app perf with many components on home | Lazy-load with `OnVisible`, paginate galleries, cache lookup tables in collections |
| PCF maintenance complexity | Keep PCF surface area narrow — wrap only the React parts that can't be reproduced in Power Fx |
| Role drift (someone changes Entra group but cached role stale) | Refresh `varRole` on app resume (`App.OnStart` runs on cold start only); add a "switch role" debug menu for Operations |
| Photo bloat in Dataverse | Use file columns, downscale on upload via flow, archive to Blob after N days |
| Single solution becomes a bottleneck | Per-app solutions with dependencies on `SBP_Core`; one team per sub-app |

---

## 10. Open questions for you

1. Do you want **one Power Apps environment** for all sub-apps (simpler, shared Dataverse) or **separate environments per department** (stronger isolation, more cost)?
2. Is there an existing Microsoft tenant + Entra structure to map into, or are we creating the security groups from scratch?
3. Which Business Central edition (SaaS / on-prem / Essentials / Premium) — affects available connectors and OOB sync coverage.
4. For Sign Builder Pro: is the React app already deployed somewhere, or is this repo (`Sign-Builder-Pro-Preview-`) the active codebase to PCF-wrap?
5. Any external (non-employee) users? Customers approving signs, contractors logging time? That changes auth (Power Pages vs Power Apps) and licensing meaningfully.
