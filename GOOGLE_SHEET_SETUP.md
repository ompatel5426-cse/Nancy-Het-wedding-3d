# Google Sheet / Excel Mein Guest Messages Kaise Store Karein

Aapki website ka **RSVP & Blessings Form** bilkul Google Feedback Form ki tarah seedha **Google Sheet** mein data save karne ke liye ready hai. Google Sheet ko aap kabhi bhi **Excel (.xlsx)** file ke roop mein download kar sakte hain.

## 4 Easy Steps Setup:

1. **Nayi Google Sheet Banayein**
   - [sheets.new](https://sheets.new) kholein aur sheet ko naam dein (jaise `Nancy & Het Wedding RSVP`).

2. **Apps Script Paste Karein**
   - Sheet ke menu mein **Extensions → Apps Script** par click karein.
   - Purana code hata kar is folder ki file `google-apps-script.gs` ka poora code paste karein aur **Save (`Ctrl + S`)** karein.

3. **Web App Deploy Karein**
   - Upar right corner mein **Deploy → New deployment** par click karein.
   - Gear icon par click karke **Web app** chunein:
     - **Execute as:** `Me`
     - **Who has access:** `Anyone`
   - **Deploy** par click karein, permission allow karein, aur jo **Web app URL** (`https://script.google.com/macros/s/.../exec`) mile usko copy kar lein.

4. **Website Mein URL Paste Karein**
   - `app.js` file kholein aur line ~4 ke paas `GOOGLE_SHEET_WEBAPP_URL` mein woh URL paste kar dein:
     ```js
     const GOOGLE_SHEET_WEBAPP_URL = "https://script.google.com/macros/s/YOUR_URL_HERE/exec";
     ```
   - File save karein!

## Excel File Kaise Download Karein?
- Apni Google Sheet kholein → **File → Download → Microsoft Excel (.xlsx)** par click karein. Saare guests ke naam, family count, attendance, message, aur timestamp Excel mein mil jayenge.
