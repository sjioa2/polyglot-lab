# SJIOA2 TaskFlow UI Changelog

## 2026-12-31

### User Story: Premium SJIOA2 workspace and management experience

**As an** authenticated TaskFlow user,
**I want** a clear, premium workspace shell with module, account, and user-management navigation,
**so that** I can manage my account and available modules securely and efficiently.

#### Implemented

- Added an SJIOA2 application shell with dark responsive sidebar, brand mark, Manage Module, Users, Roles & Access, Settings, and a fixed workspace top bar.
- Added `/manage` as the workspace module launcher.
- Added the authenticated welcome hero and real profile greeting.
- Added module cards for User Module, Finance Module, and Project Module.
- Added real Quick Actions for permitted application flows.
- Added dedicated `/admin/users` and `/admin/roles` routes.
- Added create, edit, role-update, and delete support for Super Admin users.
- Added API-backed profile, settings, and sign-out flows.
- Added session restoration and protected-route shell isolation.
- Added compact mobile navigation and duplicate-label prevention.
- Added responsive settings and workspace layouts.

#### Navigation

| Destination | Route | Access |
| --- | --- | --- |
| Manage Module | `/manage` | Authenticated users |
| Users | `/admin/users` | Super Admin |
| Roles & Access | `/admin/roles` | Super Admin |
| My Profile | `/profile` | Authenticated users |
| Settings | `/settings` | Authenticated users |
| Dashboard | `/dashboard` | Authenticated users |

#### Responsive Validation

- [x] Desktop and mobile topbar controls remain accessible.
- [x] Open and collapsed sidebar states are distinct.
- [x] Mobile drawer opens and closes correctly.
- [x] Settings uses compact desktop and mobile layouts.
- [x] No fabricated counts or unsupported navigation are shown.

#### Validation

- `pnpm lint` — passed.
- `pnpm exec tsc --noEmit` — passed.
- `pnpm build` — passed.
