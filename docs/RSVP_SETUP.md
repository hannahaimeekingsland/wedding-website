# Connecting the RSVP form to a Google Sheet

Replies land in a Google Sheet that you own. Each guest gets one row, with a
column for each day, the bus, and dietary needs. It takes about 10 minutes and is free.

Do this while signed in to the account you want to own the guest list
(e.g. enrique.hannah.wedding@gmail.com).

## 1. Create the sheet
1. Go to sheets.new and name it something like "Wedding RSVPs".
2. You don't need to add any columns. The script creates them on the first reply.

## 2. Add the script
1. In the sheet: **Extensions → Apps Script**.
2. Delete what's in `Code.gs` and paste in everything from `backend/rsvp-apps-script.gs`.
3. Optional: set `NOTIFY_EMAIL` at the top to get an email for every RSVP.
4. Save.

## 3. Deploy it as a web app
1. **Deploy → New deployment**. Under "Select type", pick **Web app**.
2. Set **Execute as: Me**, and **Who has access: Anyone**.
   ("Anyone" lets guests send the form without a Google login. They can only add rows; they can't read the sheet.)
3. Click **Deploy**, then approve the permissions Google asks for.
   Google shows an "unverified app" warning because you wrote the script yourself. Choose Advanced → Go to project.
4. Copy the **Web app URL** (it ends in `/exec`).

To check it works, open that URL in your browser. You should see `"RSVP endpoint is live"`.

## 4. Connect the website
Paste the URL into `content.js`:

```js
rsvp: {
  endpoint: "https://script.google.com/macros/s/XXXX/exec",
  ...
}
```

Reload the site, send a test RSVP, and check that a row appears in the sheet. Then delete the test row.

## Good to know
- **If you change the script later**, use **Deploy → Manage deployments → Edit (pencil) → Version: New version**.
  That keeps the same URL. "New deployment" would create a new URL.
- **If a guest replies twice**, both replies are kept. The `Response ID` and `Submitted` columns let you spot duplicates, and the latest one wins.
- **Spam:** the form has a hidden trap field, and the script ignores any submission that fills it.
  If spam becomes a problem, we can add an invite code.
- The website can't confirm that a row was actually written (Google's redirects prevent it),
  so check the sheet after your first test.
