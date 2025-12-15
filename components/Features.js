function Features() {
  try {
    const features = [
      { icon: 'package', title: 'Inventario', desc: 'Control completo de vehículos disponibles' },
      { icon: 'users', title: 'Clientes', desc: 'Gestión de base de datos de clientes' },
      { icon: 'dollar-sign', title: 'Ventas', desc: 'Registro y seguimiento de ventas' },
      { icon: 'wrench', title: 'Servicios', desc: 'Administración de servicios y mantenimiento' },
      { icon: 'chart-bar', title: 'Reportes', desc: 'Análisis y estadísticas en tiempo real' },
      { icon: 'calendar', title: 'Citas', desc: 'Calendario de pruebas de manejo y servicios' }
    ];

    return (
      <section id="funciones" className="py-20 bg-white" data-name="features" data-file="components/Features.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Funciones Principales</h2>
            <p className="text-xl text-[var(--text-secondary)]">Todo lo que necesitas para gestionar tu negocio</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 bg-[var(--secondary-color)]">
                  <div className={`icon-${feature.icon} text-2xl text-[var(--primary-color)]`}></div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-[var(--text-secondary)]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Features component error:', error);
    return null;
  }
}