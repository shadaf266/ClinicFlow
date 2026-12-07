# ClinicFlow API

Base URL: `/api/v1`. All routes except `/auth/*` and `/health` need `Authorization: Bearer <token>`.
Response format: `{ "success": true, "message": "...", "data": ... }`

## Auth
| Method | Path | Access | Notes |
|---|---|---|---|
| POST | /auth/register | public | First user becomes admin; others doctor/receptionist |
| POST | /auth/login | public | Returns `{ user, token }` |
| GET | /auth/me | any user | Current user |

## Dashboard
| Method | Path | Access |
|---|---|---|
| GET | /dashboard/stats | any user |

## Prescriptions (admin, doctor)
| Method | Path | Notes |
|---|---|---|
| POST | /prescriptions | Optional `followUpDate` also creates a linked follow-up |
| GET | /prescriptions | `?patient=&page=&limit=`; doctors see only their own |
| GET | /prescriptions/history/:patientId | Full history, newest first |

## Follow-ups (admin, doctor)
| Method | Path | Notes |
|---|---|---|
| POST | /followups | |
| GET | /followups | `?status=pending\|overdue\|completed\|cancelled&page=&limit=` |
| GET | /followups/summary | Counts per status |
| GET | /followups/:id | |
| PUT | /followups/:id | Pending only: `followUpDate`, `reason`, `notes` |
| PATCH | /followups/:id/status | Body: `{ "status": "completed" }` |
| DELETE | /followups/:id | Admin only |
