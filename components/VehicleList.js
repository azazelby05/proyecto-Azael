function VehicleList() {
  try {
    const [vehicles, setVehicles] = React.useState([
      { id: 1, marca: 'Toyota', modelo: 'Camry', año: 2023, precio: '$28,500', estado: 'Disponible' },
      { id: 2, marca: 'Honda', modelo: 'Civic', año: 2023, precio: '$24,800', estado: 'Disponible' },
      { id: 3, marca: 'Ford', modelo: 'Mustang', año: 2024, precio: '$45,200', estado: 'Reservado' },
      { id: 4, marca: 'Chevrolet', modelo: 'Silverado', año: 2023, precio: '$38,900', estado: 'Disponible' }
    ]);

    return (
      <div className="card" data-name="vehicle-list" data-file="components/VehicleList.js">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Inventario de Vehículos</h2>
          <button className="btn-primary flex items-center gap-2">
            <div className="icon-plus text-lg"></div>
            Agregar Vehículo
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Marca</th>
                <th className="text-left py-3 px-4">Modelo</th>
                <th className="text-left py-3 px-4">Año</th>
                <th className="text-left py-3 px-4">Precio</th>
                <th className="text-left py-3 px-4">Estado</th>
                <th className="text-left py-3 px-4">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((vehicle) => (
                <tr key={vehicle.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{vehicle.marca}</td>
                  <td className="py-3 px-4">{vehicle.modelo}</td>
                  <td className="py-3 px-4">{vehicle.año}</td>
                  <td className="py-3 px-4">{vehicle.precio}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      vehicle.estado === 'Disponible' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {vehicle.estado}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <button className="text-blue-600 hover:text-blue-800 hover:scale-125 active:scale-95 transition-all duration-200">
                        <div className="icon-edit text-lg"></div>
                      </button>
                      <button className="text-red-600 hover:text-red-800 hover:scale-125 hover:rotate-12 active:scale-95 transition-all duration-200">
                        <div className="icon-trash text-lg"></div>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  } catch (error) {
    console.error('VehicleList component error:', error);
    return null;
  }
}