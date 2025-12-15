function PaymentModal({ total, onClose, onSuccess }) {
  try {
    const [paymentMethod, setPaymentMethod] = React.useState('efectivo');
    const [cashReceived, setCashReceived] = React.useState('');
    const [processing, setProcessing] = React.useState(false);
    const [cardNumber, setCardNumber] = React.useState('');
    const [cardName, setCardName] = React.useState('');
    const [expiryDate, setExpiryDate] = React.useState('');
    const [cvv, setCvv] = React.useState('');
    const [securityPattern, setSecurityPattern] = React.useState('');
    const [error, setError] = React.useState('');

    const change = cashReceived ? (parseFloat(cashReceived) - total).toFixed(2) : '0.00';

    const validateCard = () => {
      if (cardNumber.replace(/\s/g, '').length !== 16) {
        setError('Número de tarjeta inválido');
        return false;
      }
      if (!cardName.trim()) {
        setError('Ingrese el nombre del titular');
        return false;
      }
      if (!/^\d{2}\/\d{2}$/.test(expiryDate)) {
        setError('Fecha de vencimiento inválida (MM/AA)');
        return false;
      }
      if (cvv.length !== 3 && cvv.length !== 4) {
        setError('CVV inválido');
        return false;
      }
      if (securityPattern.length !== 4) {
        setError('Ingrese su patrón de seguridad de 4 dígitos');
        return false;
      }
      return true;
    };

    const handlePayment = () => {
      setError('');
      
      if (paymentMethod === 'tarjeta' && !validateCard()) {
        return;
      }
      
      setProcessing(true);
      setTimeout(() => {
        localStorage.setItem('cart', JSON.stringify([]));
        window.dispatchEvent(new Event('cartUpdated'));
        onSuccess();
        setProcessing(false);
      }, 1500);
    };

    const formatCardNumber = (value) => {
      const numbers = value.replace(/\s/g, '');
      const formatted = numbers.match(/.{1,4}/g);
      return formatted ? formatted.join(' ') : numbers;
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" data-name="payment-modal" data-file="components/PaymentModal.js">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 sm:p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold">Procesar Pago</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 hover:scale-110 transition-all">
              <div className="icon-x text-3xl"></div>
            </button>
          </div>

          <div className="mb-8">
            <p className="text-4xl sm:text-5xl font-bold text-center text-[var(--primary-color)]">${total.toFixed(2)}</p>
            <p className="text-lg text-center text-[var(--text-secondary)] mt-2">Total a pagar</p>
          </div>

          <div className="mb-8">
            <label className="block text-base sm:text-lg font-medium mb-4">Método de Pago</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setPaymentMethod('efectivo')}
                className={`p-5 sm:p-6 rounded-lg border-2 hover:scale-105 transition-all ${paymentMethod === 'efectivo' ? 'border-[var(--primary-color)] bg-[var(--secondary-color)]' : 'border-gray-300 dark:border-gray-600'}`}
              >
                <div className="icon-banknote text-3xl sm:text-4xl mx-auto mb-2"></div>
                <p className="font-medium text-base sm:text-lg">Efectivo</p>
              </button>
              <button
                onClick={() => setPaymentMethod('tarjeta')}
                className={`p-5 sm:p-6 rounded-lg border-2 hover:scale-105 transition-all ${paymentMethod === 'tarjeta' ? 'border-[var(--primary-color)] bg-[var(--secondary-color)]' : 'border-gray-300 dark:border-gray-600'}`}
              >
                <div className="icon-credit-card text-3xl sm:text-4xl mx-auto mb-2"></div>
                <p className="font-medium text-base sm:text-lg">Tarjeta</p>
              </button>
            </div>
          </div>

          {paymentMethod === 'efectivo' && (
            <div className="mb-8">
              <label className="block text-base sm:text-lg font-medium mb-3">Efectivo Recibido</label>
              <input
                type="number"
                step="0.01"
                className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 rounded-lg text-xl sm:text-2xl"
                placeholder="0.00"
                value={cashReceived}
                onChange={(e) => setCashReceived(e.target.value)}
              />
              {cashReceived && parseFloat(cashReceived) >= total && (
                <div className="mt-4 p-4 bg-green-50 dark:bg-green-900 dark:bg-opacity-30 rounded-lg">
                  <p className="text-base sm:text-lg text-green-700 dark:text-green-300">Cambio: <span className="font-bold text-2xl sm:text-3xl">${change}</span></p>
                </div>
              )}
            </div>
          )}

          {paymentMethod === 'tarjeta' && (
            <div className="mb-8 space-y-5">
              <div>
                <label className="block text-base sm:text-lg font-medium mb-3">Número de Tarjeta</label>
                <input
                  type="text"
                  maxLength="19"
                  className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 rounded-lg text-base sm:text-lg"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                />
              </div>
              <div>
                <label className="block text-base sm:text-lg font-medium mb-3">Nombre del Titular</label>
                <input
                  type="text"
                  className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 rounded-lg text-base sm:text-lg"
                  placeholder="NOMBRE APELLIDO"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value.toUpperCase())}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-base sm:text-lg font-medium mb-3">Vencimiento</label>
                  <input
                    type="text"
                    maxLength="5"
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 rounded-lg text-base sm:text-lg"
                    placeholder="MM/AA"
                    value={expiryDate}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, '');
                      if (value.length >= 2) {
                        value = value.slice(0, 2) + '/' + value.slice(2, 4);
                      }
                      setExpiryDate(value);
                    }}
                  />
                </div>
                <div>
                  <label className="block text-base sm:text-lg font-medium mb-3">CVV</label>
                  <input
                    type="password"
                    maxLength="4"
                    className="w-full px-5 py-4 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 rounded-lg text-base sm:text-lg"
                    placeholder="123"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                  />
                </div>
              </div>
              <div className="border-t pt-5">
                <label className="block text-base sm:text-lg font-medium mb-3 flex items-center gap-2">
                  <div className="icon-shield-check text-xl text-green-600"></div>
                  Patrón de Seguridad (4 dígitos)
                </label>
                <input
                  type="password"
                  maxLength="4"
                  className="w-full px-5 py-4 border-2 border-green-200 dark:border-green-700 dark:bg-gray-700 rounded-lg focus:border-green-500 text-base sm:text-lg"
                  placeholder="****"
                  value={securityPattern}
                  onChange={(e) => setSecurityPattern(e.target.value.replace(/\D/g, ''))}
                />
                <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mt-2">Ingrese su código de seguridad personal</p>
              </div>
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900 dark:bg-opacity-30 text-red-700 dark:text-red-300 rounded-lg text-base sm:text-lg flex items-center gap-3">
              <div className="icon-alert-circle text-2xl"></div>
              {error}
            </div>
          )}

          <button
            onClick={handlePayment}
            disabled={processing || (paymentMethod === 'efectivo' && (!cashReceived || parseFloat(cashReceived) < total))}
            className="w-full px-6 py-4 sm:py-5 bg-white text-black border-2 border-gray-300 rounded-lg font-bold text-lg sm:text-xl hover:bg-gray-50 hover:scale-105 hover:shadow-lg active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {processing ? 'Procesando...' : 'Confirmar Pago'}
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('PaymentModal component error:', error);
    return null;
  }
}