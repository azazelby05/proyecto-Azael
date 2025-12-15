function Footer() {
  try {
    return (
      <footer className="bg-gray-900 text-gray-300 py-12" data-name="footer" data-file="components/Footer.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="icon-car text-2xl text-[var(--primary-color)]"></div>
                <span className="text-xl font-bold text-white">AutoGestión Pro</span>
              </div>
              <p className="text-gray-400">Sistema completo para la gestión de concesionarios de automóviles</p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Enlaces</h3>
              <ul className="space-y-2">
                <li><a href="#inicio" className="hover:text-white transition-colors">Inicio</a></li>
                <li><a href="#funciones" className="hover:text-white transition-colors">Funciones</a></li>
                <li><a href="dashboard.html" className="hover:text-white transition-colors">Dashboard</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Contacto</h3>
              <p>Email: info@autogestion.com</p>
              <p>Tel: +1 (555) 123-4567</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 AutoGestión Pro. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}