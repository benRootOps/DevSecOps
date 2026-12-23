import React, { useState } from 'react';

function SpinnerTutorial() {
  const [loading1, setLoading1] = useState(false);
  const [loading2, setLoading2] = useState(false);
  const [loading3, setLoading3] = useState(false);
  const [loading4, setLoading4] = useState(false);

  const simulateLoading = (setLoadingState) => {
    setLoadingState(true);
    setTimeout(() => setLoadingState(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-12">
          Guide Complet des Spinners React
        </h1>

        {/* Section 1: Spinner CSS basique */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/20">
          <h2 className="text-2xl font-bold text-white mb-6">1. Spinner CSS Basique</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-200 mb-4">Code CSS :</h3>
              <div className="bg-gray-800 rounded-lg p-4 text-sm text-green-400 font-mono overflow-x-auto">
                <pre>{`.spinner {
  width: 24px;
  height: 24px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #3498db;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}`}</pre>
              </div>
            </div>
            
            <div className="flex flex-col items-center justify-center">
              <h3 className="text-lg font-semibold text-gray-200 mb-4">Résultat :</h3>
              <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
              <button
                onClick={() => simulateLoading(setLoading1)}
                disabled={loading1}
                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
              >
                {loading1 && <div className="w-4 h-4 border-2 border-gray-300 border-t-white rounded-full animate-spin"></div>}
                {loading1 ? 'Chargement...' : 'Tester'}
              </button>
            </div>
          </div>
        </div>

        {/* Section 2: Spinner avec points */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/20">
          <h2 className="text-2xl font-bold text-white mb-6">2. Spinner avec Points Animés</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-200 mb-4">Composant React :</h3>
              <div className="bg-gray-800 rounded-lg p-4 text-sm text-green-400 font-mono overflow-x-auto">
                <pre>{`const DotsSpinner = () => (
  <div className="flex space-x-1">
    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
  </div>
);`}</pre>
              </div>
            </div>
            
            <div className="flex flex-col items-center justify-center">
              <h3 className="text-lg font-semibold text-gray-200 mb-4">Résultat :</h3>
              <div className="flex space-x-1 mb-4">
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
              <button
                onClick={() => simulateLoading(setLoading2)}
                disabled={loading2}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center gap-2"
              >
                {loading2 && (
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                )}
                {loading2 ? 'Chargement...' : 'Tester'}
              </button>
            </div>
          </div>
        </div>

        {/* Section 3: Spinner pulsant */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/20">
          <h2 className="text-2xl font-bold text-white mb-6">3. Spinner Pulsant</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-200 mb-4">CSS Custom :</h3>
              <div className="bg-gray-800 rounded-lg p-4 text-sm text-green-400 font-mono overflow-x-auto">
                <pre>{`@keyframes pulse-ring {
  0% { transform: scale(0.33); }
  80%, 100% { opacity: 0; }
}

@keyframes pulse-dot {
  0% { transform: scale(0.8); }
  50% { transform: scale(1); }
  100% { transform: scale(0.8); }
}`}</pre>
              </div>
            </div>
            
            <div className="flex flex-col items-center justify-center">
              <h3 className="text-lg font-semibold text-gray-200 mb-4">Résultat :</h3>
              <div className="relative w-12 h-12 mb-4">
                <div className="absolute inset-0 rounded-full border-4 border-purple-500 animate-ping"></div>
                <div className="absolute inset-2 rounded-full bg-purple-500 animate-pulse"></div>
              </div>
              <button
                onClick={() => simulateLoading(setLoading3)}
                disabled={loading3}
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 flex items-center gap-2"
              >
                {loading3 && (
                  <div className="relative w-5 h-5">
                    <div className="absolute inset-0 rounded-full border-2 border-white animate-ping"></div>
                    <div className="absolute inset-1 rounded-full bg-white animate-pulse"></div>
                  </div>
                )}
                {loading3 ? 'Chargement...' : 'Tester'}
              </button>
            </div>
          </div>
        </div>

        {/* Section 4: Spinner de barres */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/20">
          <h2 className="text-2xl font-bold text-white mb-6">4. Spinner de Barres</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibent text-gray-200 mb-4">Composant :</h3>
              <div className="bg-gray-800 rounded-lg p-4 text-sm text-green-400 font-mono overflow-x-auto">
                <pre>{`const BarsSpinner = () => (
  <div className="flex space-x-1">
    {[...Array(4)].map((_, i) => (
      <div
        key={i}
        className="w-1 h-6 bg-orange-500 animate-pulse"
        style={{
          animationDelay: \`\${i * 0.1}s\`,
          animationDuration: '0.6s'
        }}
      />
    ))}
  </div>
);`}</pre>
              </div>
            </div>
            
            <div className="flex flex-col items-center justify-center">
              <h3 className="text-lg font-semibold text-gray-200 mb-4">Résultat :</h3>
              <div className="flex space-x-1 mb-4">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-8 bg-orange-500 animate-pulse"
                    style={{
                      animationDelay: `${i * 0.1}s`,
                      animationDuration: '0.6s'
                    }}
                  />
                ))}
              </div>
              <button
                onClick={() => simulateLoading(setLoading4)}
                disabled={loading4}
                className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50 flex items-center gap-2"
              >
                {loading4 && (
                  <div className="flex space-x-1">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className="w-1 h-4 bg-white animate-pulse"
                        style={{
                          animationDelay: `${i * 0.1}s`,
                          animationDuration: '0.6s'
                        }}
                      />
                    ))}
                  </div>
                )}
                {loading4 ? 'Chargement...' : 'Tester'}
              </button>
            </div>
          </div>
        </div>

        {/* Bonnes pratiques */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          <h2 className="text-2xl font-bold text-white mb-6">💡 Bonnes Pratiques</h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-gray-200">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-yellow-400">État de Loading :</h3>
              <ul className="space-y-2 text-sm">
                <li>• Utilisez useState pour gérer l'état</li>
                <li>• Désactivez le bouton pendant le chargement</li>
                <li>• Changez le texte du bouton</li>
                <li>• Ajoutez une classe CSS disabled</li>
                <li>• Prévenez les double-clics</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4 text-blue-400">Accessibilité :</h3>
              <ul className="space-y-2 text-sm">
                <li>• Ajoutez aria-disabled="true"</li>
                <li>• Utilisez aria-label pour les spinners</li>
                <li>• Indiquez l'état aux lecteurs d'écran</li>
                <li>• Gardez un contraste suffisant</li>
                <li>• Respectez prefers-reduced-motion</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SpinnerTutorial;