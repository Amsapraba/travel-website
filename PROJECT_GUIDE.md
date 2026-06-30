# Nova Voyages — Project Architecture & Technical Guide

Welcome to the technical overview and documentation of **Nova Voyages**, a premium, interactive React-based travel application designed to showcase global destinations, facilitate virtual booking journeys, and capture client interest with rich UX micro-interactions.

---

## 🚀 Tech Stack

- **Core Library:** `React (v19.2)` (utilizing modern functional components, state hooks, and side-effect hooks).
- **Build Tool & Bundler:** `Vite (v8.0)` (provides fast Hot Module Replacement (HMR) and optimized assets).
- **Layout & Structure:** `Bootstrap (v5.3)` + `React-Bootstrap (v2.10)` (for structural grid layouts, form styling, and accessibility).
- **Styling Paradigm:** **Vanilla CSS & Glassmorphism variables** (`index.css` & `App.css`) combined with inline dynamic JS styling for responsive animations, customized gradients, hover scaling, and floating elements.
- **Icons & Assets:** Emojis and `Lucide React` for lightweight SVG-based interface control icons.
- **Client-Side Simulation Services:** Centralized mock integration placeholders (`emailService.js`) with logs for form submission validation.

---

## 📁 Project Directory Structure & Component Roles

```text
Travel React website/
├── public/                 # Static assets (favicons, direct assets)
├── src/
│   ├── assets/             # Brand logos and general graphics
│   ├── components/         # Interactive UI components
│   │   ├── About.jsx       # Client testimonials & core value cards
│   │   ├── BookingModal.jsx# Multi-step booking flow (details -> extras -> payment checkout)
│   │   ├── Contact.jsx     # Enquiry form with validation & submission triggers
│   │   ├── DestinationModal.jsx # Multi-tab info sheets (Overview, Itinerary, Facts)
│   │   ├── Destinations.jsx# Destination catalog grid triggering modals
│   │   ├── Footer.jsx      # Navigation links, social buttons, and newsletter subscription
│   │   ├── Hero.jsx        # Landing hero with quick search controls
│   │   ├── LoginModal.jsx  # Client account login / sign-up overlay
│   │   ├── Navbar.jsx      # Responsive header with scroll-aware active highlights & auth control
│   │   ├── NewsletterModal.jsx # Interactive engagement popup
│   │   └── Tours.jsx       # Filterable tour cards by category (Adventure, Relax, Culture)
│   ├── services/
│   │   └── emailService.js # Mock backend integration for handling contact/newsletter emails
│   ├── App.css             # Main styling, custom animations, keyframe configurations
│   ├── App.jsx             # Root layout controller and global state supervisor
│   ├── index.css           # Global design system tokens, CSS variables, and layout overrides
│   └── main.jsx            # Entry point rendering App under React StrictMode
├── index.html              # Main HTML skeleton structure loading Outfits / Google fonts
└── package.json            # Manifest file declaring dependencies and build scripts
```

---

## 🌟 Key Features & Implementation Detail

### 1. Dynamic Page Sections
*   **Hero & Quick Search:** Offers filter choices (Destination, Budget, Duration) that direct users to filtered views or trigger appropriate feedback.
*   **Filterable Tour Packages:** The **Tours** component filters tour packages dynamically based on category tags (`Adventure`, `Relax`, `Culture`).
*   **Interactive Testimonial Carousel:** Auto-sliding testimonials featuring star ratings, traveler profiles, and navigation dots.

### 2. Tabbed Information Modals
*   **Destination detail sheets:** Clicking a card in the **Destinations** section triggers a modal containing a three-tab view:
    *   *Overview:* Short summary.
    *   *Itinerary:* Day-by-day travel map.
    *   *Facts:* Key details like temperature, best time to visit, and currency.

### 3. Multi-Step Virtual Booking Checkout
*   When a user clicks "Book Now" in any Tour card, it launches the **BookingModal** containing a simulated multi-step wizard:
    1.  *Step 1: Details & Dates* (choosing date, number of guests).
    2.  *Step 2: Custom Extras* (adding insurance, airport transfer, private guide).
    3.  *Step 3: Payment Checkout* (payment detail forms with inline error detection and a success confirmation state).

### 4. Interactive Cross-Navigation
*   **Footer Links Integration:** Destination links in the footer (e.g. *Tokyo*, *Switzerland*) scroll the user smoothly to the destinations section and automatically open the corresponding detail modal.
*   **Standard Scroll Links:** Footer and navigation links smoothly glide to `#about`, `#contact`, and `#destinations`.

### 5. Client Status Simulation
*   **Simulated Auth:** Allows logging in and registering from the navbar or booking modals, complete with customized welcome notification banners ("Welcome back!" vs "Welcome aboard!").
*   **Email Form Mocking:** Interfacing elements communicate with the user through status animations, checking credentials, and verifying emails on input change.

---

## 🔄 User Flow Diagram

```mermaid
graph TD
    A[Visitor Lands on Hero Page] --> B{Action Choice}
    B -->|Search / Scroll| C[Explore Destination Grid]
    B -->|Explore Packages| D[Browse Categorized Tours]
    B -->|Click Login| E[Sign In / Sign Up Modal]
    
    C -->|Click Card / Footer Link| F[View Destination Modal: Tabs / Info]
    D -->|Click Book Now| G{User Logged In?}
    G -->|No| E
    G -->|Yes| H[Launch Multi-Step Booking Modal]
    
    H -->|Step 1| I[Choose Dates & Guests]
    I -->|Step 2| J[Select Premium Add-ons]
    J -->|Step 3| K[Simulated Credit Checkout]
    K -->|Complete| L[Success Booking Toast & Email Logged]
```
