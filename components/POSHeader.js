function POSHeader() {
  try {
    return (
      <header className="bg-white shadow-sm" data-name="pos-header" data-file="components/POSHeader.js">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="icon-wrench text-2xl text-[var(--primary-color)]"></div>
              <span className="text-2xl font-bold text-[var(--primary-color)]">Punto de Venta</span>
            </div>
            <div className="flex items-center space-x-4">
              <a href="index.html" className="flex items-center gap-2 px-4 py-2 bg-[var(--secondary-color)] text-[var(--primary-color)] rounded-lg font-medium hover:scale-105 hover:shadow-lg active:scale-95 transition-all duration-200">
                <div className="icon-home text-lg"></div>
                <span>Ir a Inicio</span>
              </a>
              <a href="settings.html" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] hover:scale-110 transition-all duration-200">
                <div className="icon-settings text-xl"></div>
              </a>
            </div>
          </div>
        </nav>
      </header>
    );
  } catch (error) {
    console.error('POSHeader component error:', error);
    return null;
  }
}