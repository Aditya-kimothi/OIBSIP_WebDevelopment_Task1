# Gusto | Premium Culinary & Artisanal Dining Landing Page

Gusto is an elegant, modern, and highly interactive single-page landing page for a gourmet food delivery and fine-dining restaurant. This project was developed as a high-fidelity internship project using raw, semantic web technologies (HTML5, CSS3, and JavaScript) to showcase premium visual aesthetics, responsive layouts, and interactive user experiences.

---

## 🍽️ Key Features

- **Glassmorphic Navigation Bar**: Sticky header with blur effects (`backdrop-filter`) and smooth section-linked active highlights.
- **Dynamic Hero Section**: Elegant typography pairings, custom trust badges, and floating 3D-like cards with hover translations.
- **Interactive Menu Catalog**: Category filter tabs (All, Signature, Greenery, Desserts) with smooth card transitions.
- **Active Sliding Cart Sidebar**: A mini-order system that lets users add menu items, updates quantities and total estimates in real-time, and supports item removal.
- **Bespoke Table Reservation Form**: A fully functional booking widget with inputs for guest counts, date, and time. Features real-time validation and a beautiful confirmation modal displaying a unique reference code.
- **Testimonials Carousel**: An automatic and interactive guest reviews slider with dot and arrow navigation.
- **Scroll-Reveal Animations**: Intersection Observer-based fade-in and slide-up animations that bring elements to life as the user scrolls.
- **100% Responsive Design**: Tailored layouts for Desktop, Tablet, and Mobile screens with an off-canvas drawer menu.
- **Artisanal AI Assets**: High-resolution, professional culinary photography custom-generated for each food item.

---

## 🛠️ Technology Stack

- **Structure**: Semantic HTML5 tags (header, section, nav, footer, etc.) for optimal accessibility and SEO.
- **Styling**: Vanilla CSS3 using modern custom properties (CSS variables), Flexbox, Grid, custom keyframes, and transitions.
- **Interactivity**: Vanilla JavaScript (ES6+), leveraging the `IntersectionObserver` API for scroll animations and dynamic DOM updates.
- **Icons**: Lightweight vector inline SVGs to avoid external library dependencies and optimize page load speed.
- **Fonts**: Google Fonts (`Outfit` for geometric headings and `Inter` for clean body typography).

---

## 📂 Project Structure

```text
Internship/
├── assets/
│   ├── hero_dish.png        # Plated modern salmon signature dish
│   ├── menu_pasta.png       # Gourmet truffle pasta close-up
│   ├── menu_salad.png       # Avocado superfood salad bowl
│   ├── menu_dessert.png     # Decadent molten chocolate lava cake
│   └── chef_cooking.png     # Head Chef preparing gourmet plates
├── index.html               # Main structure, metadata, and sections layout
├── style.css                # Global design system, components, and animations
├── main.js                  # Filtering, modals, cart state, and scroll effects
└── README.md                # Documentation and setup instructions
```

---

## 🚀 How to Run Locally

Since this project is built entirely on vanilla web technologies, there are no build steps or package installations required.

### Method 1: Open Directly in Browser
1. Clone or download this repository.
2. Navigate to the project root directory.
3. Double-click `index.html` to open it in your preferred web browser (Chrome, Safari, Edge, Firefox).

### Method 2: Serve Locally (Recommended)
To ensure all script assets and scroll effects behave exactly as they would in production:
- **Node.js**:
  ```bash
  npx http-server -p 3000
  ```
  Then open `http://localhost:3000` in your browser.
- **Python**:
  ```bash
  python -m http.server 3000
  ```
  Then open `http://localhost:3000` in your browser.
