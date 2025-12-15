function FeaturedProducts() {
  try {
    const [added, setAdded] = React.useState({});

    const products = [
      { id: 1, name: 'Kit de Frenos Delanteros Nissan', brand: 'Nissan', price: 89.99, rating: 4.8, reviews: 234, image: 'https://m.media-amazon.com/images/I/719-TY2+jBS._AC_UF894,1000_QL80_.jpg', category: 'Frenos' },
      { id: 2, name: 'Kit de Frenos Mercedes-Benz', brand: 'Mercedes-Benz', price: 129.99, rating: 4.9, reviews: 189, image: 'https://m.media-amazon.com/images/I/71wPff+lfeS._AC_UF894,1000_QL80_.jpg', category: 'Frenos' },
      { id: 3, name: 'Filtro de Aceite Nissan', brand: 'Nissan', price: 18.99, rating: 4.8, reviews: 345, image: 'https://image.made-in-china.com/365f3j00uwChfjclEvkU/Engine-Oil-Filter-90915-Yzzd2-Is-Applicable-to-Corolla-Land-Cruiser-Prado-Crown-RAV4.webp', category: 'Filtros' },
      { id: 4, name: 'Kit Filtro Mercedes-Benz', brand: 'Mercedes-Benz', price: 45.99, rating: 4.9, reviews: 278, image: 'https://www.blauparts.com/pub/media/webp_image/catalog/product/cache/52022f5fe05b0a9a2ecd68e39ef23076/J/1/J1A7029_4.webp', category: 'Filtros' }
    ];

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

    return (
      <section className="py-16 bg-gray-50" data-name="featured-products" data-file="components/FeaturedProducts.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Productos Destacados</h2>
            <a href="products.html" className="text-[var(--primary-color)] hover:underline">Ver todos</a>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="card hover:shadow-lg transition-shadow cursor-pointer">
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-lg mb-4"/>
                <div className="flex items-center gap-2 mb-2">
                  <div className="icon-star text-yellow-500 text-sm"></div>
                  <span className="font-semibold">{product.rating}</span>
                  <span className="text-sm text-[var(--text-secondary)]">({product.reviews})</span>
                </div>
                <h3 className="font-semibold mb-1">{product.name}</h3>
                <p className="text-sm text-[var(--text-secondary)] mb-3">{product.brand}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[var(--primary-color)]">${product.price}</span>
                  <button 
                    onClick={() => addToCart(product)}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center text-white hover:scale-110 hover:rotate-12 active:scale-90 transition-all duration-200 ${
                      added[product.id] ? 'bg-green-600' : 'bg-[var(--primary-color)] hover:bg-[var(--accent-color)]'
                    }`}
                  >
                    <div className={`text-lg ${added[product.id] ? 'icon-check' : 'icon-shopping-cart'}`}></div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('FeaturedProducts component error:', error);
    return null;
  }
}