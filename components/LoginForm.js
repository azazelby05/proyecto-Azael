function LoginForm() {
  try {
    const [isLogin, setIsLogin] = React.useState(true);
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [name, setName] = React.useState('');
    const [message, setMessage] = React.useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      if (isLogin) {
        setMessage('Inicio de sesión exitoso');
        setTimeout(() => window.location.href = 'index.html', 1500);
      } else {
        setMessage('Registro exitoso');
        setTimeout(() => setIsLogin(true), 1500);
      }
    };

    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4" data-name="login-form" data-file="components/LoginForm.js">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <a href="index.html" className="inline-flex items-center space-x-2 mb-6 hover:opacity-80 transition-opacity">
              <div className="icon-wrench text-3xl text-[var(--primary-color)]"></div>
              <span className="text-3xl font-bold text-[var(--primary-color)]">AutoPartes Market</span>
            </a>
            <h2 className="text-2xl font-bold mb-2">
              {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
            </h2>
            <a href="index.html" className="text-sm text-[var(--text-secondary)] hover:text-[var(--primary-color)] flex items-center justify-center gap-1">
              <div className="icon-arrow-left text-sm"></div>
              Volver a la tienda
            </a>
          </div>

          <div className="card">
            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium mb-2">Nombre Completo</label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Juan Pérez"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium mb-2">Correo Electrónico</label>
                <input
                  type="email"
                  className="input-field"
                  placeholder="correo@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Contraseña</label>
                <input
                  type="password"
                  className="input-field"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {message && (
                <div className="bg-green-50 text-green-700 px-4 py-2 rounded-lg text-sm">
                  {message}
                </div>
              )}
              <button type="submit" className="w-full btn-primary">
                {isLogin ? 'Iniciar Sesión' : 'Registrarse'}
              </button>
            </form>
            <div className="mt-6 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-[var(--primary-color)] hover:underline hover:scale-105 active:scale-95 text-sm transition-all duration-200"
              >
                {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('LoginForm component error:', error);
    return null;
  }
}