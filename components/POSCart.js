function POSCart() {
  try {
    const [cart, setCart] = React.useState([]);
    const [showPayment, setShowPayment] = React.useState(false);
    const [searchTerm, setSearchTerm] = React.useState('');

    React.useEffect(() => {
      const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
      setCart(savedCart);
    }, []);

    React.useEffect(() => {
      localStorage.setItem('cart', JSON.stringify(cart));
      window.dispatchEvent(new Event('cartUpdated'));
    }, [cart]);

    const products = [
      { id: 1, name: 'Kit Frenos Nissan', brand: 'Nissan', price: 89.99, category: 'Frenos' },
      { id: 2, name: 'Kit Frenos Mercedes-Benz', brand: 'Mercedes-Benz', price: 129.99, category: 'Frenos' },
      { id: 3, name: 'Filtro Aceite Nissan', brand: 'Nissan', price: 18.99, category: 'Filtros' },
      { id: 4, name: 'Filtro Mercedes-Benz', brand: 'Mercedes-Benz', price: 45.99, category: 'Filtros' },
      { id: 5, name: 'Batería Nissan 12V', brand: 'Nissan', price: 189.99, category: 'Baterías' },
      { id: 6, name: 'Batería Mercedes-Benz', brand: 'Mercedes-Benz', price: 229.99, category: 'Baterías' },
      { id: 7, name: 'Aceite Nissan', brand: 'Nissan', price: 34.99, category: 'Aceites' },
      { id: 8, name: 'Aceite Mercedes-Benz', brand: 'Mercedes-Benz', price: 42.99, category: 'Aceites' }
    ];

    const addToCart = (product) => {
      const existing = cart.find(item => item.id === product.id);
      if (existing) {
        setCart(cart.map(item => 
          item.id === product.id ? {...item, quantity: item.quantity + 1} : item
        ));
      } else {
        setCart([...cart, {...product, quantity: 1}]);
      }
    };

    const removeFromCart = (id) => {
      setCart(cart.filter(item => item.id !== id));
    };

    const updateQuantity = (id, quantity) => {
      if (quantity < 1) return;
      setCart(cart.map(item => item.id === id ? {...item, quantity} : item));
    };

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.16;
    const total = subtotal + tax;

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-name="pos-cart" data-file="components/POSCart.js">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="card mb-6">
              <input
                type="text"
                placeholder="Buscar productos..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map(product => (
                <div key={product.id} className="card hover:shadow-lg cursor-pointer" onClick={() => addToCart(product)}>
                  <h3 className="font-semibold mb-2">{product.name}</h3>
                  <p className="text-xs text-[var(--text-secondary)] mb-1">{product.brand}</p>
                  <p className="text-sm text-[var(--text-secondary)] mb-2">{product.category}</p>
                  <p className="text-2xl font-bold text-[var(--primary-color)]">${product.price}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="card sticky top-4">
              <h2 className="text-xl font-bold mb-4">Carrito</h2>
              {cart.length === 0 ? (
                <p className="text-[var(--text-secondary)] text-center py-8">Sin productos</p>
              ) : (
                <>
                  <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
                    {cart.map(item => (
                      <div key={item.id} className="flex items-center justify-between border-b pb-3">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{item.name}</p>
                          <p className="text-sm text-[var(--text-secondary)]">${item.price}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 rounded bg-gray-200 hover:bg-gray-300">-</button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 rounded bg-gray-200 hover:bg-gray-300">+</button>
                          <button onClick={() => removeFromCart(item.id)} className="text-red-600 hover:scale-110 ml-2">
                            <div className="icon-x text-lg"></div>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2 mb-6 border-t pt-4">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-[var(--text-secondary)]">
                      <span>IVA (16%):</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold border-t pt-2">
                      <span>Total:</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <button onClick={() => setShowPayment(true)} className="w-full btn-primary">
                      Procesar Pago
                    </button>
                    <button 
                      onClick={() => {
                        setCart([]);
                        localStorage.setItem('cart', JSON.stringify([]));
                        window.dispatchEvent(new Event('cartUpdated'));
                      }} 
                      className="w-full px-6 py-3 bg-white text-[var(--primary-color)] border-2 border-[var(--primary-color)] rounded-lg font-medium hover:bg-[var(--secondary-color)] hover:scale-105 hover:shadow-lg active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <div className="icon-refresh-cw text-lg"></div>
                      Reiniciar Carrito
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
        {showPayment && <PaymentModal total={total} onClose={() => setShowPayment(false)} onSuccess={() => {setCart([]); setShowPayment(false);}} />}
      </div>
    );
  } catch (error) {
    console.error('POSCart component error:', error);
    return null;
  }
}