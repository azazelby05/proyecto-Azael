function Stats() {
  try {
    const stats = [
      { number: '500+', label: 'Vehículos Gestionados' },
      { number: '1,200+', label: 'Clientes Satisfechos' },
      { number: '98%', label: 'Tasa de Satisfacción' },
      { number: '24/7', label: 'Soporte Disponible' }
    ];

    return (
      <section className="py-20 bg-[var(--primary-color)] text-white" data-name="stats" data-file="components/Stats.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-blue-100 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Stats component error:', error);
    return null;
  }
}