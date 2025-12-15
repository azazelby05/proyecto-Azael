function SearchBar() {
  try {
    const [searchTerm, setSearchTerm] = React.useState('');

    const handleSearch = () => {
      if (searchTerm.trim()) {
        window.location.href = `products.html?search=${encodeURIComponent(searchTerm)}`;
      }
    };

    const handleKeyPress = (e) => {
      if (e.key === 'Enter') {
        handleSearch();
      }
    };

    return (
      <section className="relative py-20 overflow-hidden" data-name="search-bar" data-file="components/SearchBar.js">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&q=80" 
            alt="Luxury Car" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 text-white">Encuentra las Piezas que Necesitas</h1>
            <p className="text-xl text-gray-200">Miles de productos para tu vehículo al mejor precio</p>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 icon-search text-xl text-gray-400"></div>
                <input 
                  type="text" 
                  placeholder="Buscar por pieza o marca de vehículo (ej: Nissan, Mercedes-Benz)..."
                  className="input-field pl-12"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={handleKeyPress}
                />
              </div>
              <button onClick={handleSearch} className="btn-primary px-8">Buscar</button>
            </div>
            <div className="flex gap-4 mt-4 justify-center flex-wrap">
              <span className="text-sm text-gray-300">Popular:</span>
              {['Frenos', 'Filtros', 'Baterías', 'Aceites', 'Llantas'].map((term, idx) => (
                <button key={idx} className="text-sm text-white hover:underline">
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('SearchBar component error:', error);
    return null;
  }
}