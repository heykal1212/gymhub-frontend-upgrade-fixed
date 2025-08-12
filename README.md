
# GymHub Frontend – Upgrade (Fixed)
- Next.js 14 app router
- Orange (#f97316) + dark gray (#111827) theme
- Pages: / (health), /members, /tiers, /attendance

## Deploy (Vercel)
1) New project → import this repo.
2) Env var: NEXT_PUBLIC_API_URL = https://<your-backend>.up.railway.app
3) Deploy

## Test
- Home shows API health JSON
- Members: add user → listed
- Tiers: add tier (ETB/month) → listed
- Attendance: use user id → check-in / checkout
