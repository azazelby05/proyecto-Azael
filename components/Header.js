function Header() {
  try {
    return (
      <header className="bg-white shadow-sm sticky top-0 z-50" data-name="header" data-file="components/Header.js">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="icon-car text-2xl text-[var(--primary-color)]"></div>
              <span className="text-2xl font-bold text-[var(--primary-color)]">AutoGestión Pro</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#inicio" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">Inicio</a>
              <a href="#funciones" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors">Funciones</a>
              <a href="dashboard.html" className="btn-primary">Ingresar al Sistema</a>
            </div>
          </div>
        </nav>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}