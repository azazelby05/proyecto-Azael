function DashboardHeader() {
  try {
    return (
      <header className="bg-white shadow-sm" data-name="dashboard-header" data-file="components/DashboardHeader.js">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="icon-car text-2xl text-[var(--primary-color)]"></div>
              <span className="text-2xl font-bold text-[var(--primary-color)]">AutoGestión Pro</span>
            </div>
            <div className="flex items-center space-x-4">
              <a href="index.html" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] hover:scale-110 transition-all duration-200">
                <div className="icon-home text-xl"></div>
              </a>
              <button className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] hover:scale-110 hover:rotate-12 transition-all duration-200">
                <div className="icon-bell text-xl"></div>
              </button>
              <button className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] hover:scale-110 transition-all duration-200">
                <div className="icon-user text-xl"></div>
              </button>
            </div>
          </div>
        </nav>
      </header>
    );
  } catch (error) {
    console.error('DashboardHeader component error:', error);
    return null;
  }
}