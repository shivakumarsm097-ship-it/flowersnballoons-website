# Leads dashboard

Every enquiry from the website's quote forms is saved as a row in a private Google Sheet. A private Claude dashboard reads that Sheet and shows the numbers.

```
website form ──(Apps Script web app, add-only)──> Google Sheet ──(your Google Drive connection)──> dashboard
```

- **Sheet:** "Flowers N Balloons – Website Leads" in the owner's Google Drive. Only people you share it with can open it.
- **Dashboard:** the "FNB Leads Dashboard" artifact on claude.ai. It reads the Sheet with each viewer's own Google Drive access. Someone without access to the Sheet sees no data.
- Email (Web3Forms) and the WhatsApp alert keep working as before. The Sheet is an extra copy.

## One-time setup (owner, about 10 minutes)

1. Open the Sheet. Delete the row whose name is "TEST (delete this row)". Keep the header row.
2. Click **Extensions > Apps Script**. Delete the sample code, paste all of `scripts/leads-sheet-apps-script.gs`, and click Save.
3. Click **Deploy > New deployment**. Pick type **Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Click Deploy, allow the permissions Google asks for, and copy the **Web app URL** (it ends in `/exec`).
4. Put that URL into `js/main.js` as `LEADS_SHEET_URL`, then rebuild `js/main.min.js` and bump its `?v=`. Or ask Claude to do it.
5. After the change is live, send a test enquiry. A row should appear in the Sheet within a few seconds, and on the dashboard the next time it loads.

The URL is not a secret and is safe in the public website code. The script only adds rows: it cannot read, change or delete anything. Each row needs a name and a valid 10-digit Indian mobile number, spam-trap submissions are dropped, and text that would run as a spreadsheet formula is stored as plain text.

## If the script changes later

Apps Script keeps serving the old version until you publish a new one: **Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy**. The URL stays the same.

## What the dashboard shows

- Enquiries in the last 30 and 7 days, with the change on the 30 days before.
- Events dated in the next 30 days.
- Enquiries per week for 12 weeks.
- Breakdowns for the last 90 days: occasion, services asked for, guest count, and the page the form was sent from.
- The newest 50 enquiries. Every row can be downloaded as CSV from Sources.

Decoration pages pre-tick "Decorations" in the services picker, so the dashboard greys it out: it is not a sign of demand.

## Privacy

Rows hold customer names and phone numbers. Share the Sheet and the dashboard only with staff who follow up on leads. `privacy-policy.html` section 6 tells visitors that enquiries are saved to a private Google Sheet.
