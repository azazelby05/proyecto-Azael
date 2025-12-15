function MarketFooter() {
  try {
    return (
      <footer className="bg-gray-900 text-gray-300 py-12" data-name="market-footer" data-file="components/MarketFooter.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="icon-wrench text-2xl text-[var(--primary-color)]"></div>
                <span className="text-xl font-bold text-white">AutoPartes Market</span>
              </div>
              <p className="text-gray-400">Tu tienda confiable de piezas y repuestos para automóviles</p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Comprar</h3>
              <ul className="space-y-2">
                <li><a href="products.html" className="hover:text-white transition-colors">Todos los Productos</a></li>
                <li><a href="#categorias" className="hover:text-white transition-colors">Categorías</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Ofertas</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Ayuda</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Envíos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Devoluciones</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Contacto</h3>
              <p>Email: ventas@autopartes.com</p>
              <p>Tel: +1 (555) 123-4567</p>
              <div className="flex gap-4 mt-4">
                <div className="icon-facebook text-xl hover:text-white cursor-pointer"></div>
                <div className="icon-twitter text-xl hover:text-white cursor-pointer"></div>
                <div className="icon-instagram text-xl hover:text-white cursor-pointer"></div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 AutoPartes Market. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('MarketFooter component error:', error);
    return null;
  }
}