# 🍽️ La Maison — Multi-Page Full-Stack Restaurant Website

A complete **Node.js + Express** restaurant website with **8 separate HTML pages**, each with its own URL.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server (auto-reload)
npm run dev

# 3. Open in browser
# → http://localhost:3000
```

---

## 📄 Pages & URLs

| Page         | URL            | Description                              |
|--------------|----------------|------------------------------------------|
| Home         | `/`            | Hero, features, highlights, stats, CTA   |
| About        | `/about`       | Story, team, values                      |
| Menu         | `/menu`        | Live tabbed menu from API                |
| Gallery      | `/gallery`     | 9-item grid with lightbox                |
| Reservation  | `/reservation` | Book a table form → Node.js API          |
| Order Online | `/order`       | Cart + checkout form → Node.js API       |
| Contact      | `/contact`     | Contact form + info → Node.js API        |
| Admin        | `/admin`       | Token-protected admin dashboard          |

---

## 🔌 API Endpoints

| Method | Endpoint                      | Description                     |
|--------|-------------------------------|---------------------------------|
| GET    | `/api/health`                 | Server health check             |
| GET    | `/api/menu`                   | Full menu                       |
| GET    | `/api/menu/:category`         | Single category                 |
| POST   | `/api/reservations`           | Create reservation              |
| GET    | `/api/reservations`           | List all reservations           |
| POST   | `/api/orders`                 | Place order (delivery/pickup)   |
| GET    | `/api/orders/:id`             | Get order by ID                 |
| POST   | `/api/contact`                | Submit contact message          |
| GET    | `/api/admin/stats`            | Dashboard stats (token required)|
| GET    | `/api/admin/reservations`     | All reservations (token required)|
| GET    | `/api/admin/orders`           | All orders (token required)     |
| GET    | `/api/admin/contacts`         | All messages (token required)   |
| PATCH  | `/api/admin/orders/:id/status`| Update order status             |

---

## 🔐 Admin Dashboard

- **URL:** `http://localhost:3000/admin`
- **Default Token:** `lamaison-admin-2025`
- Change it via `ADMIN_TOKEN=your-secret` in `.env`

**Features:**
- Stats: reservations, orders, revenue, unread messages
- Bar chart: bookings over last 7 days
- Top ordered items ranking
- Full reservations table
- Orders with live status dropdown
- Messages inbox
- Menu browser

---

## 📁 Project Structure

```
restaurant-multipage/
├── server.js                        ← Express entry point
├── package.json
├── .env                             ← PORT, ADMIN_TOKEN
├── .gitignore
│
├── routes/
│   ├── reservations.js
│   ├── orders.js
│   ├── contact.js
│   ├── menu.js
│   └── admin.js
│
├── data/
│   └── store.js                     ← In-memory data store
│
└── public/
    ├── index.html                   ← Home page  (/)
    ├── css/
    │   └── shared.css               ← Shared styles for all pages
    ├── js/
    │   └── shared.js                ← Shared nav, reveal, toast, form helpers
    └── pages/
        ├── about.html               ← About        (/about)
        ├── menu.html                ← Menu         (/menu)
        ├── gallery.html             ← Gallery      (/gallery)
        ├── reservation.html         ← Reservation  (/reservation)
        ├── order.html               ← Order Online (/order)
        ├── contact.html             ← Contact      (/contact)
        └── admin.html               ← Admin        (/admin)
```

---

## 🔧 Tech Stack

| Layer      | Technology                         |
|------------|------------------------------------|
| Backend    | Node.js + Express 4                |
| Validation | express-validator                  |
| Storage    | In-memory (swap for MongoDB easily)|
| Security   | helmet, cors                       |
| Frontend   | HTML5 + CSS3 + Vanilla JS          |
| Fonts      | Cormorant Garamond + Montserrat    |

---

## 🎨 Key Design Choices

- **Shared CSS** (`shared.css`) — one file imported by every page, no duplication
- **Shared JS** (`shared.js`) — nav, scroll reveal, toast, and form helpers on every page
- **Page-specific CSS/JS** — inlined in each HTML file, keeping things self-contained
- **Luxury dark theme** — near-black background, gold accents, serif headings
- **Fully responsive** — mobile hamburger menu, stacked grids on small screens

---

## 📈 How Node.js Grows the Business

1. **24/7 Table Reservations** — captured without staff
2. **Online Orders** — delivery/pickup revenue beyond dining hours  
3. **Contact Management** — every enquiry logged with confirmation
4. **Admin Analytics** — real-time data on bookings, revenue, popular dishes
5. **Conflict Detection** — no double-bookings, max 10 tables per slot
