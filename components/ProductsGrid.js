function ProductsGrid() {
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    const searchParam = urlParams.get('search');
    const [selectedCategory, setSelectedCategory] = React.useState(categoryParam || 'Todos');
    const [searchTerm, setSearchTerm] = React.useState(searchParam || '');
    const [added, setAdded] = React.useState({});
    
    const addToCart = (product) => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const existing = cart.find(item => item.id === product.id);
      
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({...product, quantity: 1});
      }
      
      localStorage.setItem('cart', JSON.stringify(cart));
      window.dispatchEvent(new Event('cartUpdated'));
      
      setAdded(prev => ({...prev, [product.id]: true}));
      setTimeout(() => setAdded(prev => ({...prev, [product.id]: false})), 1000);
    };
    
    const products = [
      { id: 1, name: 'Kit Frenos Delanteros Nissan', category: 'Frenos', brand: 'Nissan', price: 89.99, rating: 4.8, stock: 'En stock', image: 'https://m.media-amazon.com/images/I/719-TY2+jBS._AC_UF894,1000_QL80_.jpg' },
      { id: 2, name: 'Kit Frenos Mercedes-Benz', category: 'Frenos', brand: 'Mercedes-Benz', price: 129.99, rating: 4.9, stock: 'En stock', image: 'https://m.media-amazon.com/images/I/71wPff+lfeS._AC_UF894,1000_QL80_.jpg' },
      { id: 3, name: 'Filtro Aceite Nissan', category: 'Filtros', brand: 'Nissan', price: 18.99, rating: 4.8, stock: 'En stock', image: 'https://image.made-in-china.com/365f3j00uwChfjclEvkU/Engine-Oil-Filter-90915-Yzzd2-Is-Applicable-to-Corolla-Land-Cruiser-Prado-Crown-RAV4.webp' },
      { id: 4, name: 'Kit Filtro Mercedes-Benz', category: 'Filtros', brand: 'Mercedes-Benz', price: 45.99, rating: 4.9, stock: 'En stock', image: 'https://www.blauparts.com/pub/media/webp_image/catalog/product/cache/52022f5fe05b0a9a2ecd68e39ef23076/J/1/J1A7029_4.webp' },
      { id: 5, name: 'Batería Nissan 12V', category: 'Baterías', brand: 'Nissan', price: 189.99, rating: 4.7, stock: 'Pocas unidades', image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&q=80' },
      { id: 6, name: 'Batería Mercedes-Benz AGM', category: 'Baterías', brand: 'Mercedes-Benz', price: 229.99, rating: 4.8, stock: 'En stock', image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&q=80' },
      { id: 7, name: 'Aceite Sintético Nissan', category: 'Aceites', brand: 'Nissan', price: 34.99, rating: 4.9, stock: 'En stock', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
      { id: 8, name: 'Aceite Mercedes-Benz 5W-30', category: 'Aceites', brand: 'Mercedes-Benz', price: 42.99, rating: 4.9, stock: 'En stock', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' }
    ];

    const categories = ['Todos', 'Frenos', 'Filtros', 'Baterías', 'Aceites'];

    const filteredProducts = products.filter(p => {
      const matchesCategory = selectedCategory === 'Todos' || p.category === selectedCategory;
      const matchesSearch = !searchTerm || 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-name="products-grid" data-file="components/ProductsGrid.js">
        <h1 className="text-3xl font-bold mb-6">Todos los Productos</h1>
        
        <div className="mb-6">
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 icon-search text-xl text-gray-400"></div>
              <input 
                type="text" 
                placeholder="Buscar por pieza o marca de vehículo..."
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  const newUrl = e.target.value 
                    ? `products.html?search=${encodeURIComponent(e.target.value)}`
                    : 'products.html';
                  window.history.pushState({}, '', newUrl);
                }}
              />
            </div>
          </div>
          {searchTerm && (
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Mostrando resultados para: <span className="font-semibold">{searchTerm}</span>
            </p>
          )}
        </div>
        <div className="flex gap-8">
          <aside className="w-64 card h-fit">
            <h3 className="font-semibold mb-4">Categorías</h3>
            <div className="space-y-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    const newUrl = cat === 'Todos' 
                      ? 'products.html' 
                      : `products.html?category=${encodeURIComponent(cat)}`;
                    window.history.pushState({}, '', newUrl);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg hover:scale-105 active:scale-95 transition-all duration-200 ${
                    selectedCategory === cat ? 'bg-[var(--primary-color)] text-white' : 'hover:bg-gray-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </aside>
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <div className="icon-search text-5xl text-gray-300 mx-auto mb-4"></div>
                <h3 className="text-xl font-semibold mb-2">No se encontraron productos</h3>
                <p className="text-[var(--text-secondary)]">Intenta con otros términos de búsqueda</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                <div key={product.id} className="card hover:shadow-lg transition-shadow">
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-lg mb-4"/>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="icon-star text-yellow-500 text-sm"></div>
                    <span className="font-semibold">{product.rating}</span>
                  </div>
                  <h3 className="font-semibold mb-1">{product.name}</h3>
                  <p className="text-sm text-[var(--text-secondary)] mb-2">{product.brand}</p>
                  <span className={`inline-block px-2 py-1 rounded text-xs mb-3 ${
                    product.stock === 'En stock' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {product.stock}
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-[var(--primary-color)]">${product.price}</span>
                    <button 
                      onClick={() => addToCart(product)}
                      className={`py-2 px-4 hover:rotate-6 transition-all duration-200 rounded-lg font-medium hover:scale-105 hover:shadow-lg active:scale-95 ${
                        added[product.id] ? 'bg-green-600 text-white' : 'bg-[var(--primary-color)] text-white hover:bg-[var(--accent-color)]'
                      }`}
                    >
                      <div className={`text-lg ${added[product.id] ? 'icon-check' : 'icon-shopping-cart'}`}></div>
                    </button>
                  </div>
                </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ProductsGrid component error:', error);
    return null;
  }
}