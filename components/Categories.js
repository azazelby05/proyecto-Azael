function Categories() {
  try {
    const categories = [
      { icon: 'disc', name: 'Frenos', count: '2,340' },
      { icon: 'cone', name: 'Filtros', count: '1,890' },
      { icon: 'battery-charging', name: 'Baterías', count: '456' },
      { icon: 'droplet', name: 'Aceites', count: '890' }
    ];

    return (
      <section id="categorias" className="py-16 bg-white" data-name="categories" data-file="components/Categories.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center">Categorías Principales</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((cat, index) => (
                <button 
                  key={index} 
                  onClick={() => window.location.href = `products.html?category=${encodeURIComponent(cat.name)}`}
                  className="card text-center hover:scale-110 hover:shadow-xl active:scale-95 transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mb-3 bg-[var(--secondary-color)] mx-auto">
                    <div className={`icon-${cat.icon} text-2xl text-[var(--primary-color)]`}></div>
                  </div>
                  <h3 className="font-semibold mb-1">{cat.name}</h3>
                  <p className="text-sm text-[var(--text-secondary)]">{cat.count} items</p>
                </button>
              ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Categories component error:', error);
    return null;
  }
}