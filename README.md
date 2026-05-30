# DFW Disposable — Packaging & Supply Co.

A complete multi-page business website with a full admin panel.

---

## 📁 Project Structure

```
dfw-disposable/
├── index.html              ← Main website
├── admin/
│   └── index.html          ← Admin panel (admin / admin123)
├── css/
│   ├── style.css           ← Main site styles
│   └── admin.css           ← Admin panel styles
├── js/
│   ├── main.js             ← Main site JavaScript
│   └── admin.js            ← Admin panel JavaScript
├── images/
│   ├── hero-banner-1.svg   ← Hero slide 1 placeholder
│   ├── hero-banner-2.svg   ← Hero slide 2 placeholder
│   ├── hero-banner-3.svg   ← Hero slide 3 placeholder
│   ├── hero-banner-4.svg   ← Hero slide 4 placeholder
│   ├── hero-banner-5.svg   ← Hero slide 5 placeholder
│   ├── logo-placeholder.svg
│   └── favicon.svg
├── _config.yml             ← GitHub Pages config
├── .gitignore
└── README.md
```

---

## 🚀 Deploy to GitHub Pages

### Step 1 — Create GitHub Repository
1. Go to [github.com](https://github.com) → Sign in
2. Click **New repository**
3. Name it `dfw-disposable`
4. Set to **Public**
5. Click **Create repository**

### Step 2 — Upload Files
**Via GitHub Web (easiest):**
1. In your repo, click **Add file → Upload files**
2. Drag and drop the entire unzipped `dfw-disposable` folder
3. Click **Commit changes**

**Via Git CLI:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOURUSERNAME/dfw-disposable.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages
1. Repo → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: **main** · Folder: **/ (root)**
4. Click **Save** — live in ~2 minutes

**Your URLs:**
- Site:  `https://yourusername.github.io/dfw-disposable/`
- Admin: `https://yourusername.github.io/dfw-disposable/admin/`

---

## 🔐 Admin Panel

**URL:** `/admin/`  **Login:** `admin` / `admin123`

> ⚠️ Change the password before going live! Open `js/admin.js` and search for `admin123`.

### Features
| Section | What you can do |
|---------|----------------|
| Dashboard | Stats, activity log, quick actions |
| Products | Add / edit / delete / toggle active |
| Categories | Manage all 16 categories |
| Pricing | Inline edit + bulk % adjustments |
| Promotions | Coupon codes, discounts, expiry dates |
| Info Banner | Edit the dark top banner messages |
| Hero Slider | Edit 5 slides, upload images, change colors |
| Promo Slider | Edit 6 header promo slides, upload images |
| Site Appearance | Logo text, header color, nav labels, phone |
| Store Settings | Business info, delivery settings |
| Admin Users | Add / remove admin accounts |

---

## 🖼️ Replacing Placeholder Images

The `images/` folder contains SVG placeholder banners. To use real photos:

1. Add your JPG/PNG images to the `images/` folder in GitHub
2. In the Admin Panel → **Hero Slider** or **Promo Slider**
3. Select a slide → switch to **Image** mode → upload your photo
4. Click **Save Slider**

**Recommended sizes:**
| Image | Size |
|-------|------|
| Hero banner | 1200 × 400px |
| Promo slide | 600 × 80px |
| Product photo | 400 × 400px |
| Logo | 200 × 60px |

---

## 📞 Business Info

| | |
|--|--|
| Phone | (469) 927-9927 |
| Email | info@dfwdisposable.com |
| Location | DFW Metroplex, Texas |
| Hours | Mon–Fri 8am–5pm · Sat 8am–2pm |
| Free delivery min | $150 |

To update: Admin → **Store Settings** or edit `js/main.js`

---

## 🛠️ Tech Stack

- Pure **HTML5 / CSS3 / Vanilla JavaScript** — no frameworks, no build tools
- [Tabler Icons](https://tabler.io/icons) — icon font (CDN)
- [Google Fonts — Barlow](https://fonts.google.com/specimen/Barlow) (CDN)
- **GitHub Pages** — free static hosting

---

## 📝 License

Private business use — DFW Disposable Packaging & Supply Co. © 1993–2026
