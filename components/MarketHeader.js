function MarketHeader() {
  try {
    const [cartCount, setCartCount] = React.useState(0);

    React.useEffect(() => {
      const updateCart = () => {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        setCartCount(count);
      };
      
      updateCart();
      window.addEventListener('cartUpdated', updateCart);
      return () => window.removeEventListener('cartUpdated', updateCart);
    }, []);

    return (
      <header className="bg-white shadow-sm sticky top-0 z-50" data-name="market-header" data-file="components/MarketHeader.js">
        <div className="bg-black text-white py-2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between text-sm">
            <span>Envío gratis en compras superiores a $50</span>
            <span>Atención al cliente: +1 (555) 123-4567</span>
          </div>
        </div>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <a href="index.html" className="flex items-center space-x-2">
              <div className="icon-wrench text-2xl text-[var(--primary-color)]"></div>
              <span className="text-2xl font-bold text-[var(--primary-color)]">AutoPartes Market</span>
            </a>
            <div className="flex items-center space-x-6">
              <a href="products.html" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">Productos</a>
              <a href="index.html#categorias" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">Categorías</a>
              <a href="settings.html" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">Configuración</a>
              <a href="pos.html" className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--primary-color)] hover:scale-110 transition-all duration-200">
                <div className="icon-shopping-cart text-xl"></div>
                {cartCount > 0 && (
                  <span className="bg-[var(--primary-color)] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </a>
              <a href="login.html" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] hover:scale-110 transition-all duration-200">
                <div className="icon-user text-xl"></div>
              </a>
            </div>
          </div>
        </nav>
      </header>
    );
  } catch (error) {
    console.error('MarketHeader component error:', error);
    return null;
  }
}
