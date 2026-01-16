# E-Commerce Admin Portal

A fully functional administrator portal for managing an e-commerce website, built with React. This application demonstrates advanced state management, client-side routing, and simulated backend persistence.

## Features

- 🏠 **Landing Page** - Overview of the admin portal with feature highlights
- ➕ **Add Products** - Form interface to add new products to inventory
- 📦 **Product Catalog** - View all products with detailed information
- ✏️ **Edit & Update** - Modify product details including price, stock, and description
- 🗑️ **Delete Products** - Remove products from inventory with confirmation
- 🔍 **Dynamic Search** - Real-time search by product name or category
- 💾 **Data Persistence** - Products persist across sessions using localStorage
- 📱 **Responsive Design** - Mobile-friendly interface with modern styling

## Technologies Used

- **React** - Component-based UI library
- **Context API** - Global state management
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **localStorage** - Client-side data persistence

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)

## Installation

### Step 1: Create a New React App

```bash
npx create-react-app ecommerce-admin
cd ecommerce-admin
```

### Step 2: Install Dependencies

```bash
npm install lucide-react
```

### Step 3: Set Up Tailwind CSS

Add the Tailwind CDN to `public/index.html` in the `<head>` section:

```html
<script src="https://cdn.tailwindcss.com"></script>
```

**Alternative: Install Tailwind CSS properly (recommended for production)**

```bash
npm install -D tailwindcss
npx tailwindcss init
```

Update `tailwind.config.js`:

```js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Add to `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Step 4: Replace App.js

Replace the contents of `src/App.js` with the provided application code.

### Step 5: Run the Application

```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## Usage

### Navigation

Use the navigation bar at the top to move between pages:
- **Home** - Landing page with feature overview
- **Products** - View all products in the catalog
- **Add Product** - Add new products to inventory

### Adding a Product

1. Click "Add Product" in the navigation
2. Fill in all required fields:
   - Product Name
   - Price
   - Stock quantity
   - Category
   - Description
3. Click "Add Product" button
4. Success message will appear and form will reset

### Viewing Products

1. Click "Products" in the navigation
2. All products display in a responsive grid
3. Each card shows:
   - Product name and description
   - Category badge
   - Current price
   - Stock level with color indicator (green/yellow/red)

### Searching Products

1. Go to the Products page
2. Use the search bar at the top
3. Type product name or category
4. Results filter in real-time

### Editing a Product

1. On the Products page, click the edit icon (pencil) on any product card
2. Modal window opens with current product details
3. Modify any fields (name, price, stock, description)
4. Click "Save" to update or "Cancel" to discard changes

### Deleting a Product

1. On the Products page, click the delete icon (trash) on any product card
2. Confirm deletion in the popup dialog
3. Product is immediately removed from the catalog

## Data Persistence

- All products are stored in the browser's `localStorage`
- Data persists across browser sessions
- Initial load includes 3 sample products (Wireless Headphones, Running Shoes, Coffee Maker)
- To reset data: Clear browser localStorage or delete items manually

## Project Structure

```
ecommerce-admin/
├── public/
│   └── index.html          # Add Tailwind CDN here
├── src/
│   ├── App.js              # Main application file (single file app)
│   ├── index.js            # React entry point
│   └── index.css           # Global styles (if using Tailwind properly)
└── package.json
```

## Key Components

### ProductService Class
Simulated backend that handles all CRUD operations and localStorage management.

### ProductContext & Provider
Global state management using React Context API for sharing product data across components.

### Custom Router
Hash-based client-side routing implementation for navigation without page reloads.

### Pages
- **LandingPage** - Welcome screen with feature cards
- **ProductsPage** - Product catalog with search
- **AddProductPage** - Product creation form

### Components
- **Navigation** - Top navigation bar
- **ProductCard** - Individual product display with edit/delete
- **Route** - Custom route component for rendering pages

## Troubleshooting

### Styling Not Showing
- Ensure Tailwind CDN script is added to `public/index.html`
- Check browser console for any CSS loading errors
- Try clearing browser cache

### Products Not Loading
- Open browser console (F12) and check for errors
- Verify localStorage is enabled in browser
- Try clearing localStorage and refreshing

### Add Product Button Not Working
- Check browser console for JavaScript errors
- Ensure all form fields are filled before submitting
- Verify lucide-react is properly installed

### React Warnings in Console
- These are typically safe to ignore if the app functions correctly
- Most warnings relate to development mode checks

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Learning Objectives

This project demonstrates:
- ✅ Advanced state management with Context API
- ✅ Client-side routing implementation
- ✅ CRUD operations with simulated backend
- ✅ Form handling and validation
- ✅ Real-time search filtering
- ✅ Modal dialogs and user interactions
- ✅ Responsive design patterns
- ✅ Component composition and reusability

## Future Enhancements

Potential improvements for learning:
- Add user authentication
- Implement image upload for products
- Add sorting and filtering options
- Create detailed product view page
- Add shopping cart simulation
- Implement order management
- Add data export/import features
- Write unit tests with Jest and React Testing Library

## License

This project is open source and available for educational purposes.

## Support

If you encounter any issues:
1. Check the Troubleshooting section above
2. Verify all installation steps were completed
3. Check browser console for specific error messages
4. Ensure all dependencies are properly installed

---

**Happy Coding! 🚀**