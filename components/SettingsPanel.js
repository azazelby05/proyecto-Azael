function SettingsPanel() {
  try {
    const [storeName, setStoreName] = React.useState('AutoPartes Market');
    const [storePhone, setStorePhone] = React.useState('+1 (555) 123-4567');
    const [storeEmail, setStoreEmail] = React.useState('ventas@autopartes.com');
    const [currency, setCurrency] = React.useState('MXN');
    const [darkMode, setDarkMode] = React.useState(localStorage.getItem('darkMode') === 'true');
    const [saved, setSaved] = React.useState(false);

    React.useEffect(() => {
      if (darkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }, [darkMode]);

    const handleSave = () => {
      localStorage.setItem('darkMode', darkMode);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    };

    const toggleDarkMode = () => {
      const newMode = !darkMode;
      setDarkMode(newMode);
      localStorage.setItem('darkMode', newMode);
      if (newMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-name="settings-panel" data-file="components/SettingsPanel.js">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Configuración del Sistema</h1>
          <a href="pos.html" className="btn-primary">Ir a Punto de Venta</a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="card">
            <h2 className="text-xl font-bold mb-4">Información de Tienda</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nombre de Tienda</label>
                <input type="text" className="input-field" value={storeName} onChange={(e) => setStoreName(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Teléfono</label>
                <input type="tel" className="input-field" value={storePhone} onChange={(e) => setStorePhone(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input type="email" className="input-field" value={storeEmail} onChange={(e) => setStoreEmail(e.target.value)} />
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold mb-4">Apariencia</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-sm font-medium mb-1">Modo de Visualización</label>
                  <p className="text-sm text-[var(--text-secondary)]">Cambia entre modo claro y oscuro</p>
                </div>
                <button
                  onClick={toggleDarkMode}
                  className={`relative w-16 h-8 rounded-full transition-colors ${
                    darkMode ? 'bg-[var(--primary-color)]' : 'bg-gray-300'
                  }`}
                >
                  <div className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white transition-transform flex items-center justify-center ${
                    darkMode ? 'translate-x-8' : 'translate-x-0'
                  }`}>
                    <div className={`text-sm ${darkMode ? 'icon-moon text-[var(--primary-color)]' : 'icon-sun text-yellow-500'}`}></div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold mb-4">Configuración Regional</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Moneda</label>
                <select className="input-field" value={currency} onChange={(e) => setCurrency(e.target.value)}>
                  <option value="MXN">MXN - Peso Mexicano</option>
                  <option value="USD">USD - Dólar</option>
                  <option value="EUR">EUR - Euro</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {saved && (
          <div className="mt-6 bg-green-50 text-green-700 px-6 py-4 rounded-lg">
            Configuración guardada exitosamente
          </div>
        )}

        <div className="mt-6">
          <button onClick={handleSave} className="btn-primary">Guardar Cambios</button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('SettingsPanel component error:', error);
    return null;
  }
}