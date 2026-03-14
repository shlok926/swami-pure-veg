# 🌿 Swami Pure Veg – Restaurant Demo Website

A modern, fully responsive multi-page demo website built for **Swami Pure Veg**, a 100% Pure Vegetarian restaurant located at Tamblemala, Manchar, Maharashtra 412405.

---

## 📁 Project Structure

```
swami-pure-veg/
├── index.html        → Home Page
├── about.html        → About Us Page
├── menu.html         → Full Menu Page (with real menu data)
├── reservation.html  → Table Reservation Page
├── contact.html      → Contact Page
├── style.css         → All shared styles (responsive)
├── script.js         → All shared JavaScript
└── README.md         → This file
```

---

## 🚀 How to Run

No server or installation required.

1. Download all 7 files into the **same folder**
2. Double-click `index.html` to open in any browser
3. All internal links between pages work automatically

> ✅ Works in Chrome, Firefox, Edge, Safari — desktop, tablet & mobile.

---

## ✅ Pages & Features Included

### 🏠 Home Page (`index.html`)
- Hero banner with headline & welcome message
- **"Reserve a Table"** and **"Contact Us"** CTA buttons
- Clinic stats (10+ years, 100+ items, 6 cuisines, 100% pure veg)
- 6 Cuisine Type cards with hover effects (Maharashtrian, South Indian, Punjabi, Chinese, Jain, Juice Bar)
- 6 Featured Dishes section with name, description & price
- "Why Choose Us" dark section with 4 key differentiators
- Customer Testimonials (3 reviews)
- CTA strip at the bottom

### 🌿 About Us Page (`about.html`)
- Restaurant story and background
- Mission & Vision cards
- 6 Core Values (Purity, Freshness, Hospitality, Affordability, Hygiene, Diversity)
- Chef/Team profiles — 4 staff members with emoji avatars, role, speciality & experience

### 🍽️ Menu Page (`menu.html`) — **Real Menu Data from Photos**
- Interactive tab-based navigation (5 categories)
- **South Indian** (20 items): Sadha Dosa ₹70 to Spring Dosa ₹100, Uttapas, Idli, Vada
- **Indian Appetizers** (9 items): Rosted Papad ₹20 to Chease Bhaji ₹100
- **Chinese Soup** (7 items): Tomato Soup ₹90 to Cream of Mushroom ₹110
- **Chinese Starters** (15 items): Veg Manchurian ₹140 to Paneer Hotpan ₹190
- **Indian Main Course** (26 items): Mushroom Masala ₹160 to Kaju Paneer Handi ₹300
- All items show 🟢 Pure Veg indicator
- Sticky tab bar for easy navigation

### 📅 Reservation Page (`reservation.html`)
- Full table booking form:
  - Name, Phone, Email
  - Number of Guests (1 to 20+)
  - Preferred Date (past dates disabled)
  - Preferred Time (Breakfast / Lunch / Dinner slots)
  - Occasion selection
  - Seating preference (AC, Regular, Outdoor, Private)
  - Dietary requirements (Standard, Jain, No Onion-Garlic, etc.)
  - Special requests textarea
- Form validation (required fields)
- Hindi success message on submit
- Quick-contact info strip (Call / Hours / Group Bookings)

### 📞 Contact Page (`contact.html`)
- Real address: Tamblemala, Manchar, Maharashtra 412405
- Phone, email, working hours table
- **Live Google Maps iframe** (Manchar, Maharashtra)
- "Open in Google Maps" external link
- Contact form (Name, Phone, Subject, Message)
- Hindi success message on submit
- "How to Reach Us" directions (Car, ST Bus, From Pune City)

---

## 🎨 Design Highlights

| Feature | Detail |
|---|---|
| **Font Pairing** | Playfair Display (headings) + Nunito (body) |
| **Color Palette** | Forest Green `#1a5c2a` · Saffron `#e07b1a` · Warm Cream `#fdf8f0` |
| **Responsive** | Mobile, Tablet, Desktop — all breakpoints covered |
| **Hover Effects** | Cards flip to green gradient, dish lift, button elevation |
| **Sticky Nav** | Shadow on scroll, active page highlighted |
| **Mobile Menu** | Hamburger with slide-down nav |
| **Veg Indicator** | 🟢 Green dot on every menu item |
| **Real Menu** | All prices & items from actual restaurant menu photos |
| **Live Map** | Google Maps iframe embedded (Manchar, MH) |
| **Pattern BG** | Subtle dot pattern on hero & menu sections |

---

## 🔮 Future Scope

These features are recommended for the full production website:

### 🔧 Core Functionality
- [ ] **Online Order System** — Allow customers to order food for takeaway/parcel from the website (Zomato/Swiggy-style self-ordering)
- [ ] **Backend for Reservations** — Save table bookings to a database (Firebase / Node.js / PHP) with admin confirmation panel
- [ ] **SMS Confirmation** — Auto-send booking confirmation & reminder SMS via MSG91 or Twilio (in Marathi/Hindi)
- [ ] **WhatsApp Booking** — "Book via WhatsApp" button for instant chat-based reservations
- [ ] **Real-time Table Availability** — Show available/booked slots in real-time to prevent double-booking

### 🍽️ Menu & Orders
- [ ] **Complete Menu Upload** — Add remaining menu sections: Breads (Roti/Naan), Rice & Biryani, Pav Bhaji, Thali, Desserts, Ice Cream, Juice Bar
- [ ] **Today's Special Section** — Dynamic "Chef's Special" or "Today's Special Thali" section on homepage
- [ ] **Menu Photo Gallery** — Add real food photographs for each dish
- [ ] **Seasonal/Festival Menu** — Special menus for Navratri, Diwali, Ganesh Chaturthi etc.
- [ ] **Jain Menu Dedicated Page** — Separate detailed page for Jain food with full item list

### 📱 User Experience
- [ ] **WhatsApp Chat Button** — Floating WhatsApp button for instant customer support
- [ ] **Google Reviews Widget** — Embed live Google Reviews on the homepage
- [ ] **Photo Gallery Page** — Restaurant ambiance photos, food photos, events
- [ ] **Marathi Language Toggle** — Switch website content to Marathi for local customers
- [ ] **Dark Mode** — Optional dark theme toggle
- [ ] **Accessibility** — Screen reader support, keyboard navigation, high contrast mode

### 📊 Business & Marketing
- [ ] **Google Analytics** — Track visitors, popular pages, booking conversion rates
- [ ] **SEO Optimization** — Meta tags, structured data (Schema.org Restaurant), sitemap.xml
- [ ] **Google My Business Integration** — Sync hours, reviews, photos with Google listing
- [ ] **Facebook / Instagram Feed** — Embed live social media feed on homepage
- [ ] **Loyalty Program Page** — Regular customers earn points / discounts

### 🛠️ Technical & Hosting
- [ ] **Custom Domain** — Register `swamipureveg.in` or `swamipureveg.com`
- [ ] **SSL Certificate** — HTTPS setup (free via Let's Encrypt)
- [ ] **Hosting** — Deploy on Hostinger / cPanel / Vercel with the custom domain
- [ ] **Form Spam Protection** — Google reCAPTCHA v3 on reservation & contact forms
- [ ] **Speed Optimization** — Image compression (WebP), lazy loading, minified CSS/JS

---

## 👨‍💻 Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (Custom Properties, Flexbox, CSS Grid) |
| Scripting | Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts (Playfair Display, Nunito) |
| Maps | Google Maps Embed API |
| Menu Data | Real data from restaurant menu (images provided) |
| Dependencies | **None** — zero external libraries |

---

## 📍 Restaurant Details

| Field | Details |
|---|---|
| **Name** | Swami Pure Veg |
| **Type** | 100% Pure Vegetarian Restaurant |
| **Address** | Tamblemala, Manchar, Maharashtra 412405 |
| **Cuisines** | Maharashtrian, South Indian, Punjabi, Chinese, Jain, Pav Bhaji |
| **Facilities** | Dine-in, Takeaway, Juice Bar, Ice Cream, Kids Area |
| **Hours** | 8:00 AM – 10:00 PM (Daily) |

---

## 📬 Project Info

**Client:** Swami Pure Veg Restaurant, Manchar
**Type:** Demo / Skills Test Website
**Version:** 1.0.0
**Status:** ✅ Demo Complete — Ready for Full Development

---

> 💡 *This is a static front-end demo. For full production, backend integration, online ordering, hosting, and domain setup will be done in the next phase.*
