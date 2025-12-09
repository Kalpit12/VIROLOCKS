# VIRO LOCKS LTD - Corporate Website

A modern, fully responsive corporate website for VIRO LOCKS LTD, a leading security hardware company.

## Features

- 🏠 **Home Page** - Hero section, company overview, product categories, best-selling products, and why choose us
- 📦 **Products Page** - Complete product catalog with search and category filtering
- 🔍 **Product Detail Pages** - Detailed product information with quote request functionality
- ℹ️ **About Page** - Company overview, mission, vision, and quality certifications
- 📧 **Contact Page** - Contact form and company information

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   ├── SearchBar.jsx
│   └── CategoryFilter.jsx
├── pages/              # Page components
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── ProductDetail.jsx
│   ├── About.jsx
│   └── Contact.jsx
├── data/               # Data files
│   └── products.js     # Product catalog data
├── App.jsx             # Main app component with routing
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## Brand Colors

- **Dark Blue**: `#0A2647`
- **Royal Blue**: `#144272`
- **Light Grey**: `#E3E3E3`
- **White**: `#FFFFFF`
- **Gold (Accent)**: `#CDA434`

## Typography

- **Headings**: Poppins
- **Body**: Inter

## Product Categories

The website includes products from the following categories:

- Padlocks
- Armoured Padlocks
- Marine Padlocks
- Rectangular Padlocks
- Disc Padlocks
- Mortise Locks
- Rim Locks
- Electric Rim Locks
- Electric Strikers
- Door Closers
- Safes
- Furniture Locks
- Sliding Door Locks
- Cupboard & Drawer Locks
- Handles & Hardware
- Van Locks / Shutter Locks
- Accessories & Cylinders

## Contact Information

- **Address**: P.O BOX 48876 00100, Nairobi, Kenya
- **Phone**: 020 2032120/1, 0733 618 574, 0770 242 970/1, 0722 205 387
- **Email**: info@viro.bobmilgroup.com

## Features Implemented

✅ Responsive design for all devices
✅ Sticky navbar with active route highlighting
✅ Smooth scroll animations
✅ Product search functionality
✅ Category filtering
✅ Product detail pages with quote request
✅ Mobile-friendly navigation menu
✅ SEO-friendly page titles and meta tags
✅ Framer Motion animations throughout
✅ Clean, modern UI with card-based layouts

## Customization

### Adding Products

Edit `src/data/products.js` to add or modify products. The structure follows:

```javascript
{
  category: "Category Name",
  items: [
    {
      id: "unique-id",
      name: "Product Name",
      artNo: "Article Number",
      sizes: ["Size1", "Size2"],
      packing: ["Packing Info"],
      description: "Product description",
      features: ["Feature 1", "Feature 2"],
      material: "Material information"
    }
  ]
}
```

### Styling

The project uses TailwindCSS. Custom colors and fonts are configured in `tailwind.config.js`.

## License

© 2024 VIRO LOCKS LTD. All rights reserved.

