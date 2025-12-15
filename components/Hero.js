function Hero() {
  try {
    return (
      <section id="inicio" className="bg-gradient-to-br from-blue-50 to-white py-20" data-name="hero" data-file="components/Hero.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6 text-shadow">
                Gestiona tu Concesionario de Forma Inteligente
              </h1>
              <p className="text-xl text-[var(--text-secondary)] mb-8">
                Sistema completo para administrar inventario, ventas, clientes y servicios de tu empresa de automóviles
              </p>
              <div className="flex gap-4">
                <a href="dashboard.html" className="btn-primary">Comenzar Ahora</a>
                <button className="btn-secondary">Ver Demo</button>
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=800&q=80" 
                   alt="Gestión de concesionario" 
                   className="rounded-2xl shadow-2xl"/>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}