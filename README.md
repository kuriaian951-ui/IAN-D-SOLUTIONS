# Ian Digital Solutions: CBC Tutoring Website

A fast, free, mobile-friendly tutoring website for **CBC Mathematics and English**.
It is plain HTML, CSS and JavaScript. There is nothing to install, no build step, no paid service and no subscription.

```
ian-digital-solutions/
├── index.html          The page (you rarely need to edit this)
├── css/styles.css      Colours, fonts and layout
├── js/
│   ├── config.js       ★ YOUR DETAILS: WhatsApp, phone, email, rates, grades
│   ├── lessons.js      ★ YOUR LESSONS: the 16 sample lessons (10 are shown for Grades 1 to 6) (add or edit here)
│   └── main.js         The site's behaviour (you do not need to edit this)
├── assets/             Logo icon and social-share image
└── README.md           This guide
```

---

## 1. Run it on your computer

**Easiest:** open the folder and double-click `index.html`. It opens in your browser and works as it will online.

**Optional (a small local server):** open a terminal in the folder and run

```
python3 -m http.server 8000
```

then visit <http://localhost:8000>.

> The page loads three free fonts from Google Fonts. Without internet it falls back to your device's normal fonts and still works.

---

## 2. Add your details (do this first)

Open **`js/config.js`** in any text editor (Notepad is fine). Change the text between the quotes, save, and refresh the browser.

| Setting | What to enter |
|---|---|
| `whatsapp.number` | Your WhatsApp number. Kenya example: `"254712345678"`. A number starting with `0` (like `"0712 345 678"`) is also accepted. |
| `contact.phone`, `contact.email`, `contact.location` | Shown in the About card, Contact section and footer. |
| `tutor.name`, `tutor.intro` | Your name and a short introduction **in your own words**. Only write what is true: the site does not invent qualifications, experience or testimonials. |
| `tutor.approach` | How you teach. A neutral starter text is provided; edit it to match your style. |
| `grades.from` / `grades.to` | Default is 1 to 6. Sample lessons for higher grades are hidden automatically. Changing these updates every grade label and the form drop-down. |
| `arrangements[].rate` | Your price for each lesson type, e.g. `"1,000"`. Leave `""` to show "Rates on request". |
| `form.endpoint` | Optional, see section 5. |
| `showSetupHints` | `true` shows a yellow reminder bar and dashed outlines on anything still empty. **Set to `false` before publishing**; empty details are then hidden from visitors. |

**Test WhatsApp:** once your number is entered, click any WhatsApp button. WhatsApp opens with this message ready to send:
*"Hello Ian Digital Solutions. I am interested in CBC Mathematics and English tutoring for my child. Kindly share more information."*
(You can change the wording in `whatsapp.message`.)

---

## 3. Edit or add lessons

All sixteen sample lessons live in **`js/lessons.js`**. Each lesson is one block between `{ }`.

- **Edit a lesson:** change the text inside its block.
- **Add a lesson:** copy a whole block, paste it before the closing `];`, give it a new unique `id`, and change the content. It appears in the Samples section automatically.
- **Remove a lesson:** delete its block.

Question types:

| `type` | Use it for | Key fields |
|---|---|---|
| `"text"` | One typed answer | `answer: ["3/4"]` lists every accepted form; `show` is the answer displayed |
| `"choice"` | Multiple choice | `options: [...]`, `correct: 1` (0 is the first option) |
| `"keywords"` | A short written answer that must mention certain words | `keywords: [["sukuma","kale"],["tomato"]]` |
| `"open"` | Written work, e.g. a composition, with a self-check list | `checklist: [...]` |

Answer checking ignores capital letters, extra spaces, commas in numbers (`1,200` = `1200`), `%`, `KES` and a leading `x =`. Numbers compare by value, so `0.50` equals `0.5`, and `1 3/8` equals `11/8`. Add `simplify: true` to a fraction question when the answer must be in simplest form.

In `lessons.js`, `f(3, 4)` draws a stacked fraction (3 over 4).

**Always double-check new questions and answers** before publishing. A wrong answer in a sample hurts trust.

**Printing:** the **Print** button in a lesson prints a clean worksheet: lesson, examples, blank practice questions, then the marking guide on its own final page. Print only the pages you need.

---

## 4. Publish it free

You need a free GitHub account for either option. Steps below use the website (no command line).

### Option A: GitHub Pages

1. Sign in at <https://github.com> and click **New repository**. Name it, for example, `cbc-tutoring`. Choose **Public**, then **Create repository**.
2. Click **uploading an existing file**. Drag in **everything inside** the `ian-digital-solutions` folder (`index.html`, the `css`, `js` and `assets` folders, `README.md`), so that `index.html` is at the top level. Click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, set **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)**, then **Save**.
4. After a minute or two your site is live at `https://YOUR-USERNAME.github.io/cbc-tutoring/`.

### Option B: Cloudflare Pages

1. Create a free account at <https://dash.cloudflare.com> and open **Workers & Pages → Create → Pages**.
2. Choose **Upload assets** (direct upload), name the project, and drag in the **folder contents** (so `index.html` is at the top).
3. Click **Deploy**. You get a free `*.pages.dev` address.
4. You can connect your own domain later; Cloudflare Pages lets you do this for free if you already own the domain.

### Updating the live site later

- **GitHub:** open the file in your repository (for example `js/config.js`), click the pencil icon, edit, and **Commit changes**. The live site updates within a minute or two.
- **Cloudflare (direct upload):** open the project, choose **Create new deployment**, and upload the updated folder.

There is nothing to rebuild. Edited text files are the website.

### Small SEO touches after you publish
- In `index.html`, change `assets/share-image.png` in the `og:image` line to the full address, e.g. `https://YOUR-SITE/assets/share-image.png`, so previews appear when the link is shared on WhatsApp or Facebook.
- Add your town (e.g. "Nairobi") to the `<title>` and `description` lines near the top of `index.html` so local parents can find you.

---

## 5. Make the enquiry form send real messages (optional)

Out of the box the form is a **front-end demonstration**. It sends nothing, and after submission it offers a ready-made WhatsApp message containing the parent's details. This always works.

To receive enquiries by email for free:

1. Create a free form at <https://formspree.io> (or a similar form service).
2. Copy its web address, for example `https://formspree.io/f/abcdwxyz`.
3. Paste it into `form.endpoint` in `js/config.js`.

The demonstration note then disappears, and the form submits to your email. If sending fails, the visitor is offered the WhatsApp alternative.

---

## 6. Changing colours or fonts

The four brand colours (navy `#101C35`, gold `#D6AC55`, white, light grey `#F5F7FA`) are defined once at the top of `css/styles.css` under `:root`.

## Notes
- No cookies, trackers or paid APIs are used.
- The site has no testimonials or results statistics, by design. Add them only if they are real and you have permission.
- The header and browser-tab icon use `assets/logo-mark.svg`, the symbol from your logo. The full logo is in `assets/logo.svg`.

## Phone app (works online and offline)

The website is also an installable app (a "progressive web app"). Visitors do not need an app store.

- **Android (Chrome):** an "Install" bar appears after a few seconds. Or open the browser menu and choose **Install app**.
- **iPhone (Safari):** tap **Share**, then **Add to Home Screen**.
- After the first visit online, the home page, lessons and practice questions open with no internet. WhatsApp links and enquiries still need internet.

Files that make this work: `manifest.webmanifest` (name, colours, icons), `sw.js` (saves the site for offline use), `js/pwa.js` (install bar and offline notice), `assets/icons/` (app icons).

When you change the site, visitors get the new version the next time they open it online. If you **add a new file** the site needs offline, add it to `SHELL` in `sw.js` and change `VERSION` (for example `v1` to `v2`).

## Google search (SEO)

- The site's official address (canonical) is `https://ian-digital-solutions.pages.dev/`. If you later buy your own domain, replace that address in `index.html` (canonical, `og:url`, `og:image`, the structured data), `robots.txt` and `sitemap.xml`.
- `index.html` holds the title, description and the structured data (JSON-LD) that tell Google you are a tutor in Gatundu. If you change your phone, email, rate or location in `js/config.js`, update the same details in the JSON-LD, the FAQ section and the booking/payment/cancellation cards in the Lesson Arrangements section (they are plain text so Google can read them).
- `robots.txt` and `sitemap.xml` are in the site root. After a major update, change the `lastmod` date in `sitemap.xml`.
