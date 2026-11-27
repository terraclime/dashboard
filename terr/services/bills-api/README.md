# Send one demo bill

The `terr` demo dataset contains 50 sample residents. This command uses flat `A-101` from that dataset, renders the existing water bill email template, and sends one message to `hari@terraclime.com`.

From `terr/services/microservice-runtime`, install the runtime packages with `npm ci`. Then, in `terr/services/bills-api`, copy `mail.env.example` to `.env` and set `ZEPTO_API_KEY` (or `SMTP_PASS` for another SMTP provider). Run:

```powershell
npm run send:demo-bill
```

To check the generated send without contacting SMTP, set `MAIL_DRY_RUN=true` first. The command forces demo data regardless of the `USE_DEMO_DATA` setting. All bill sends in the `terr` demo backend use `hari@terraclime.com` as the only recipient, including the Billing page's individual and bulk Send buttons.
