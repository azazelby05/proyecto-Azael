function DashboardStats() {
  try {
    const stats = [
      { icon: 'car', label: 'Total Vehículos', value: '156', color: 'bg-blue-100', iconColor: 'text-blue-600' },
      { icon: 'shopping-cart', label: 'Ventas del Mes', value: '23', color: 'bg-green-100', iconColor: 'text-green-600' },
      { icon: 'users', label: 'Clientes Activos', value: '342', color: 'bg-purple-100', iconColor: 'text-purple-600' },
      { icon: 'wrench', label: 'Servicios Pendientes', value: '12', color: 'bg-orange-100', iconColor: 'text-orange-600' }
    ];

    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" data-name="dashboard-stats" data-file="components/DashboardStats.js">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[var(--text-secondary)] text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                <div className={`icon-${stat.icon} text-xl ${stat.iconColor}`}></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  } catch (error) {
    console.error('DashboardStats component error:', error);
    return null;
  }
}