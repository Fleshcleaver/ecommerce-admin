import React, { useState, useEffect, createContext, useContext } from 'react';
import { Search, Package, Plus, Edit2, Trash2, Home, ShoppingBag, Archive } from 'lucide-react';

// Product Context for state management
const ProductContext = createContext();

const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) throw new Error('useProducts must be used within ProductProvider');
  return context;
};

// Simulated Backend
class ProductService {
  constructor() {
    this.storageKey = 'ecommerce_products';
    this.products = null;
    this.initialize();
  }

  initialize() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        this.products = JSON.parse(stored);
      } else {
        this.products = [
          { id: 1, name: 'Wireless Headphones', price: 89.99, category: 'Electronics', stock: 45, description: 'Premium noise-canceling headphones' },
          { id: 2, name: 'Running Shoes', price: 129.99, category: 'Sports', stock: 30, description: 'Comfortable athletic footwear' },
          { id: 3, name: 'Coffee Maker', price: 79.99, category: 'Home', stock: 20, description: 'Programmable drip coffee maker' }
        ];
        this.saveToStorage();
      }
    } catch (error) {
      console.error('LocalStorage error:', error);
      this.products = [
        { id: 1, name: 'Wireless Headphones', price: 89.99, category: 'Electronics', stock: 45, description: 'Premium noise-canceling headphones' },
        { id: 2, name: 'Running Shoes', price: 129.99, category: 'Sports', stock: 30, description: 'Comfortable athletic footwear' },
        { id: 3, name: 'Coffee Maker', price: 79.99, category: 'Home', stock: 20, description: 'Programmable drip coffee maker' }
      ];
    }
  }

  saveToStorage() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.products));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }

  getAll() {
    return [...this.products];
  }

  getById(id) {
    return this.products.find(p => p.id === id);
  }

  create(product) {
    const newProduct = { ...product, id: Date.now() };
    this.products.push(newProduct);
    this.saveToStorage();
    return newProduct;
  }

  update(id, updates) {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products[index] = { ...this.products[index], ...updates };
      this.saveToStorage();
      return this.products[index];
    }
    return null;
  }

  delete(id) {
    this.products = this.products.filter(p => p.id !== id);
    this.saveToStorage();
    return true;
  }

  search(query) {
    return this.products.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    );
  }
}

const productService = new ProductService();

// Product Provider Component
const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('ProductProvider mounted');
    loadProducts();
  }, []);

  const loadProducts = () => {
    console.log('Loading products...');
    setLoading(true);
    setTimeout(() => {
      const allProducts = productService.getAll();
      console.log('Products loaded:', allProducts);
      setProducts(allProducts);
      setLoading(false);
    }, 300);
  };

  const addProduct = (product) => {
    console.log('Adding product:', product);
    const newProduct = productService.create(product);
    const updatedProducts = [...products, newProduct];
    console.log('Updated products:', updatedProducts);
    setProducts(updatedProducts);
    return newProduct;
  };

  const updateProduct = (id, updates) => {
    const updated = productService.update(id, updates);
    if (updated) {
      setProducts(products.map(p => p.id === id ? updated : p));
    }
    return updated;
  };

  const deleteProduct = (id) => {
    productService.delete(id);
    setProducts(products.filter(p => p.id !== id));
  };

  const searchProducts = (query) => {
    if (!query) return products;
    return productService.search(query);
  };

  console.log('ProductProvider render, products:', products.length);

  return (
    <ProductContext.Provider value={{
      products,
      loading,
      addProduct,
      updateProduct,
      deleteProduct,
      searchProducts
    }}>
      {children}
    </ProductContext.Provider>
  );
};

// Router Context
const RouterContext = createContext();

const useRouter = () => {
  const context = useContext(RouterContext);
  if (!context) throw new Error('useRouter must be used within Router');
  return context;
};

// Router Implementation
const Router = ({ children }) => {
  const [currentPath, setCurrentPath] = useState(window.location.hash.slice(1) || '/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash.slice(1) || '/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <RouterContext.Provider value={{ currentPath, setCurrentPath }}>
      {children}
    </RouterContext.Provider>
  );
};

const Route = ({ path, component: Component }) => {
  const { currentPath } = useRouter();
  if (!currentPath) return null;
  const match = currentPath === path || (path !== '/' && currentPath.startsWith(path));
  return match ? <Component /> : null;
};

const Link = ({ to, children, className }) => (
  <a href={`#${to}`} className={className}>
    {children}
  </a>
);

// Navigation Component
const Navigation = () => (
  <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center space-x-2">
          <ShoppingBag className="w-8 h-8" />
          <span className="text-xl font-bold">Admin Portal</span>
        </div>
        <div className="flex space-x-6">
          <Link to="/" className="flex items-center space-x-2 hover:text-indigo-200 transition">
            <Home className="w-5 h-5" />
            <span>Home</span>
          </Link>
          <Link to="/products" className="flex items-center space-x-2 hover:text-indigo-200 transition">
            <Package className="w-5 h-5" />
            <span>Products</span>
          </Link>
          <Link to="/add" className="flex items-center space-x-2 hover:text-indigo-200 transition">
            <Plus className="w-5 h-5" />
            <span>Add Product</span>
          </Link>
        </div>
      </div>
    </div>
  </nav>
);

// Landing Page
const LandingPage = () => (
  <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-6xl font-bold text-gray-900 mb-6">
          E-Commerce Admin Portal
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Manage your online store with ease. Add products, update inventory, adjust pricing, and search through your catalog—all from one powerful dashboard.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white rounded-xl shadow-lg p-8 transform hover:scale-105 transition">
          <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
            <Plus className="w-8 h-8 text-indigo-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Add Products</h3>
          <p className="text-gray-600">
            Quickly add new products to your inventory with our intuitive form interface.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 transform hover:scale-105 transition">
          <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
            <Edit2 className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Edit & Update</h3>
          <p className="text-gray-600">
            Modify product details, adjust prices, and update stock levels in real-time.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 transform hover:scale-105 transition">
          <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
            <Search className="w-8 h-8 text-pink-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Search Products</h3>
          <p className="text-gray-600">
            Find products instantly with our dynamic search functionality.
          </p>
        </div>
      </div>

      <div className="text-center">
        <Link 
          to="/products" 
          className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-xl transform hover:scale-105 transition"
        >
          Get Started
        </Link>
      </div>
    </div>
  </div>
);

// Add Product Form
const AddProductPage = () => {
  const { addProduct } = useProducts();
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    stock: '',
    description: ''
  });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    console.log('Submit clicked', formData);
    
    if (!formData.name || !formData.price || !formData.category || !formData.stock || !formData.description) {
      alert('Please fill in all fields');
      return;
    }
    
    const newProduct = addProduct({
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock)
    });
    
    console.log('Product added:', newProduct);
    setSuccess(true);
    setFormData({ name: '', price: '', category: '', stock: '', description: '' });
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Add New Product</h2>
          
          {success && (
            <div className="mb-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
              Product added successfully!
            </div>
          )}

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Product Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Enter product name"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Price ($)
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  step="0.01"
                  min="0"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Stock
                </label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  min="0"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="0"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">Select a category</option>
                <option value="Electronics">Electronics</option>
                <option value="Sports">Sports</option>
                <option value="Home">Home</option>
                <option value="Clothing">Clothing</option>
                <option value="Books">Books</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Enter product description"
              />
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition"
            >
              Add Product
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Product Card with Edit Modal
const ProductCard = ({ product }) => {
  const { updateProduct, deleteProduct } = useProducts();
  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState(product);

  const handleSave = () => {
    updateProduct(product.id, {
      ...editData,
      price: parseFloat(editData.price),
      stock: parseInt(editData.stock)
    });
    setEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(product.id);
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
          <div className="flex space-x-2">
            <button
              onClick={() => setEditing(true)}
              className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
            >
              <Edit2 className="w-5 h-5" />
            </button>
            <button
              onClick={handleDelete}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <p className="text-gray-600 mb-4">{product.description}</p>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Category</span>
            <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
              {product.category}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Price</span>
            <span className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Stock</span>
            <span className={`font-semibold ${product.stock > 20 ? 'text-green-600' : product.stock > 10 ? 'text-yellow-600' : 'text-red-600'}`}>
              {product.stock} units
            </span>
          </div>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-8 max-w-md w-full">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Edit Product</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Price ($)</label>
                <input
                  type="number"
                  value={editData.price}
                  onChange={(e) => setEditData({ ...editData, price: e.target.value })}
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Stock</label>
                <input
                  type="number"
                  value={editData.stock}
                  onChange={(e) => setEditData({ ...editData, stock: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                <textarea
                  value={editData.description}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="flex space-x-4 mt-6">
              <button
                onClick={handleSave}
                className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Save
              </button>
              <button
                onClick={() => setEditing(false)}
                className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Products Page with Search
const ProductsPage = () => {
  const { products, loading, searchProducts } = useProducts();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    setFilteredProducts(products);
  }, [products]);

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    setFilteredProducts(searchProducts(query));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Product Catalog</h2>
          
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearch}
              placeholder="Search products by name or category..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <Archive className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-600">No products found</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Main App Component
export default function App() {
  return (
    <ProductProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navigation />
          <div>
            <Route path="/" component={LandingPage} />
            <Route path="/products" component={ProductsPage} />
            <Route path="/add" component={AddProductPage} />
          </div>
        </div>
      </Router>
    </ProductProvider>
  );
}