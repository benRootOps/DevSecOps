 import React, { createContext, useContext, useReducer, useState, useCallback } from 'react';

// Couleurs ISSAM
const colors = {
  yellow: '#FDB913',
  blue: '#1E40AF',
  lightBlue: '#3B82F6',
  white: '#FFFFFF',
  brown: '#78350F',
  gray: '#F3F4F6'
};

// Context
const RegisterContext = createContext();

const initialState = {
  nom: '',
  prenom: '',
  date_naissance: '',
  lieu_naissance: '',
  email: '',
  password: '',
  niveau: '',
  filiere: '',
  specialites: [],
  matieres: []
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE':
      return { ...state, [action.champ]: action.value };
    case 'UPDATE_ARRAY':
      return { ...state, [action.champ]: action.value };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};

function RegisterProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [etape, setEtape] = useState(1);
  const [options, setOptions] = useState({
    niveaux: ['BTS1', 'BTS2', 'LICENCE', 'MASTER', 'HND'],
    filieres: ['Informatique', 'Génie Civil', 'Commerce', 'Marketing'],
    specialites: ['Développement Web', 'Réseaux', 'Base de données', 'IA'],
    matieres: []
  });

  const handleChange = useCallback((e) => {
    dispatch({ type: 'UPDATE', champ: e.target.name, value: e.target.value });
  }, []);

  const handleArrayChange = useCallback((champ, value) => {
    dispatch({ type: 'UPDATE_ARRAY', champ, value });
  }, []);

  const nextStep = () => setEtape(prev => Math.min(prev + 1, 3));
  const prevStep = () => setEtape(prev => Math.max(prev - 1, 1));

  const fetchMatieres = async () => {
    // Simuler appel API
    const mockMatieres = [
      'Algorithmique',
      'Programmation Python',
      'Base de données SQL',
      'Réseaux informatiques',
      'Mathématiques'
    ];
    setOptions(prev => ({ ...prev, matieres: mockMatieres }));
  };

  const handleSubmit = async () => {
    console.log('Données soumises:', state);
    alert('Inscription réussie !');
  };

  return (
    <RegisterContext.Provider value={{ 
      state, 
      handleChange, 
      handleArrayChange,
      etape, 
      nextStep, 
      prevStep,
      options,
      fetchMatieres,
      handleSubmit
    }}>
      {children}
    </RegisterContext.Provider>
  );
}

// Barre de progression
function ProgressBar({ currentStep }) {
  const steps = [
    { num: 1, label: 'Informations personnelles' },
    { num: 2, label: 'Niveau & Filière' },
    { num: 3, label: 'Matières' }
  ];

  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-center relative">
        <div 
          className="absolute top-5 left-0 h-1 bg-gray-300 transition-all duration-500"
          style={{ 
            width: '100%',
            zIndex: 0
          }}
        />
        <div 
          className="absolute top-5 left-0 h-1 transition-all duration-500"
          style={{ 
            width: `${((currentStep - 1) / 2) * 100}%`,
            backgroundColor: colors.yellow,
            zIndex: 1
          }}
        />
        
        {steps.map((step) => (
          <div key={step.num} className="flex flex-col items-center relative z-10">
            <div 
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                currentStep >= step.num 
                  ? 'text-white shadow-lg' 
                  : 'bg-gray-300 text-gray-600'
              }`}
              style={{
                backgroundColor: currentStep >= step.num ? colors.yellow : undefined
              }}
            >
              {step.num}
            </div>
            <span className={`mt-2 text-xs text-center max-w-[100px] ${
              currentStep >= step.num ? 'font-semibold' : 'text-gray-500'
            }`}
            style={{ color: currentStep >= step.num ? colors.blue : undefined }}
            >
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Étape 1: Informations personnelles
function PersonnalInfo() {
  const { state, handleChange, nextStep } = useContext(RegisterContext);

  const handleNext = (e) => {
    e.preventDefault();
    if (state.nom && state.prenom && state.email && state.password) {
      nextStep();
    } else {
      alert('Veuillez remplir tous les champs obligatoires');
    }
  };

  return (
    <form onSubmit={handleNext} className="space-y-4">
      <h2 className="text-2xl font-bold mb-6" style={{ color: colors.blue }}>
        Informations Personnelles
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: colors.brown }}>
            Nom *
          </label>
          <input
            type="text"
            name="nom"
            value={state.nom}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500"
            placeholder="Votre nom"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: colors.brown }}>
            Prénom *
          </label>
          <input
            type="text"
            name="prenom"
            value={state.prenom}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500"
            placeholder="Votre prénom"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: colors.brown }}>
            Date de naissance
          </label>
          <input
            type="date"
            name="date_naissance"
            value={state.date_naissance}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: colors.brown }}>
            Lieu de naissance
          </label>
          <input
            type="text"
            name="lieu_naissance"
            value={state.lieu_naissance}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500"
            placeholder="Votre lieu de naissance"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: colors.brown }}>
            Email *
          </label>
          <input
            type="email"
            name="email"
            value={state.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500"
            placeholder="exemple@issam.com"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: colors.brown }}>
            Mot de passe *
          </label>
          <input
            type="password"
            name="password"
            value={state.password}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500"
            placeholder="••••••••"
            required
          />
        </div>
      </div>

      <div className="flex justify-end mt-6">
        <button
          type="submit"
          className="px-8 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
          style={{ backgroundColor: colors.yellow }}
        >
          Suivant →
        </button>
      </div>
    </form>
  );
}

// Étape 2: Niveau, Filière, Spécialités
function AcademicInfo() {
  const { state, handleChange, handleArrayChange, nextStep, prevStep, options, fetchMatieres } = useContext(RegisterContext);
  const [searchNiveau, setSearchNiveau] = useState('');
  const [searchFiliere, setSearchFiliere] = useState('');
  const [searchSpec, setSearchSpec] = useState('');
  const [customFiliere, setCustomFiliere] = useState('');
  const [customSpec, setCustomSpec] = useState('');

  const filteredNiveaux = options.niveaux.filter(n => 
    n.toLowerCase().includes(searchNiveau.toLowerCase())
  );

  const filteredFilieres = options.filieres.filter(f => 
    f.toLowerCase().includes(searchFiliere.toLowerCase())
  );

  const filteredSpecs = options.specialites.filter(s => 
    s.toLowerCase().includes(searchSpec.toLowerCase())
  );

  const toggleSpec = (spec) => {
    const current = state.specialites;
    if (current.includes(spec)) {
      handleArrayChange('specialites', current.filter(s => s !== spec));
    } else {
      handleArrayChange('specialites', [...current, spec]);
    }
  };

  const addCustomFiliere = () => {
    if (customFiliere.trim()) {
      handleChange({ target: { name: 'filiere', value: customFiliere } });
      setCustomFiliere('');
    }
  };

  const addCustomSpec = () => {
    if (customSpec.trim() && !state.specialites.includes(customSpec)) {
      handleArrayChange('specialites', [...state.specialites, customSpec]);
      setCustomSpec('');
    }
  };

  const handleNext = async (e) => {
    e.preventDefault();
    if (state.niveau && state.filiere && state.specialites.length > 0) {
      await fetchMatieres();
      nextStep();
    } else {
      alert('Veuillez sélectionner le niveau, la filière et au moins une spécialité');
    }
  };

  return (
    <form onSubmit={handleNext} className="space-y-6">
      <h2 className="text-2xl font-bold mb-6" style={{ color: colors.blue }}>
        Informations Académiques
      </h2>

      {/* Niveau */}
      <div>
        <label className="block text-sm font-medium mb-2" style={{ color: colors.brown }}>
          Niveau *
        </label>
        <input
          type="text"
          placeholder="Rechercher un niveau..."
          value={searchNiveau}
          onChange={(e) => setSearchNiveau(e.target.value)}
          className="w-full px-4 py-2 border-2 rounded-lg mb-2 focus:outline-none focus:border-yellow-500"
        />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {filteredNiveaux.map(niveau => (
            <button
              key={niveau}
              type="button"
              onClick={() => handleChange({ target: { name: 'niveau', value: niveau } })}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                state.niveau === niveau 
                  ? 'text-white shadow-lg' 
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
              style={{
                backgroundColor: state.niveau === niveau ? colors.blue : undefined
              }}
            >
              {niveau}
            </button>
          ))}
        </div>
      </div>

      {/* Filière */}
      <div>
        <label className="block text-sm font-medium mb-2" style={{ color: colors.brown }}>
          Filière *
        </label>
        <input
          type="text"
          placeholder="Rechercher une filière..."
          value={searchFiliere}
          onChange={(e) => setSearchFiliere(e.target.value)}
          className="w-full px-4 py-2 border-2 rounded-lg mb-2 focus:outline-none focus:border-yellow-500"
        />
        <div className="space-y-2 mb-3">
          {filteredFilieres.map(filiere => (
            <button
              key={filiere}
              type="button"
              onClick={() => handleChange({ target: { name: 'filiere', value: filiere } })}
              className={`w-full px-4 py-2 rounded-lg font-medium text-left transition-all ${
                state.filiere === filiere 
                  ? 'text-white shadow-lg' 
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}
              style={{
                backgroundColor: state.filiere === filiere ? colors.yellow : undefined
              }}
            >
              {filiere}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Ajouter une filière personnalisée..."
            value={customFiliere}
            onChange={(e) => setCustomFiliere(e.target.value)}
            className="flex-1 px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500"
          />
          <button
            type="button"
            onClick={addCustomFiliere}
            className="px-4 py-2 rounded-lg text-white font-medium"
            style={{ backgroundColor: colors.blue }}
          >
            Ajouter
          </button>
        </div>
      </div>

      {/* Spécialités */}
      <div>
        <label className="block text-sm font-medium mb-2" style={{ color: colors.brown }}>
          Spécialités * (plusieurs choix possibles)
        </label>
        <input
          type="text"
          placeholder="Rechercher une spécialité..."
          value={searchSpec}
          onChange={(e) => setSearchSpec(e.target.value)}
          className="w-full px-4 py-2 border-2 rounded-lg mb-2 focus:outline-none focus:border-yellow-500"
        />
        <div className="space-y-2 mb-3">
          {filteredSpecs.map(spec => (
            <label
              key={spec}
              className={`flex items-center px-4 py-3 rounded-lg cursor-pointer transition-all ${
                state.specialites.includes(spec)
                  ? 'shadow-md'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
              style={{
                backgroundColor: state.specialites.includes(spec) ? colors.gray : undefined,
                borderLeft: state.specialites.includes(spec) ? `4px solid ${colors.yellow}` : undefined
              }}
            >
              <input
                type="checkbox"
                checked={state.specialites.includes(spec)}
                onChange={() => toggleSpec(spec)}
                className="mr-3 w-5 h-5"
                style={{ accentColor: colors.blue }}
              />
              <span className="font-medium">{spec}</span>
            </label>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Ajouter une spécialité personnalisée..."
            value={customSpec}
            onChange={(e) => setCustomSpec(e.target.value)}
            className="flex-1 px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500"
          />
          <button
            type="button"
            onClick={addCustomSpec}
            className="px-4 py-2 rounded-lg text-white font-medium"
            style={{ backgroundColor: colors.blue }}
          >
            Ajouter
          </button>
        </div>
        {state.specialites.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {state.specialites.map(spec => (
              <span
                key={spec}
                className="px-3 py-1 rounded-full text-sm font-medium text-white"
                style={{ backgroundColor: colors.blue }}
              >
                {spec}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-between mt-6">
        <button
          type="button"
          onClick={prevStep}
          className="px-8 py-3 rounded-lg font-semibold border-2 hover:bg-gray-50 transition-colors"
          style={{ borderColor: colors.blue, color: colors.blue }}
        >
          ← Précédent
        </button>
        <button
          type="submit"
          className="px-8 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
          style={{ backgroundColor: colors.yellow }}
        >
          Suivant →
        </button>
      </div>
    </form>
  );
}

// Étape 3: Matières
function MatiereSelection() {
  const { state, handleArrayChange, prevStep, options, handleSubmit } = useContext(RegisterContext);
  const [searchMatiere, setSearchMatiere] = useState('');
  const [customMatiere, setCustomMatiere] = useState('');

  const filteredMatieres = options.matieres.filter(m => 
    m.toLowerCase().includes(searchMatiere.toLowerCase())
  );

  const toggleMatiere = (matiere) => {
    const current = state.matieres;
    if (current.includes(matiere)) {
      handleArrayChange('matieres', current.filter(m => m !== matiere));
    } else {
      handleArrayChange('matieres', [...current, matiere]);
    }
  };

  const addCustomMatiere = () => {
    if (customMatiere.trim() && !state.matieres.includes(customMatiere)) {
      handleArrayChange('matieres', [...state.matieres, customMatiere]);
      setCustomMatiere('');
    }
  };

  const handleFinalSubmit = (e) => {
    e.preventDefault();
    if (state.matieres.length > 0) {
      handleSubmit();
    } else {
      alert('Veuillez sélectionner au moins une matière');
    }
  };

  return (
    <form onSubmit={handleFinalSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold mb-6" style={{ color: colors.blue }}>
        Sélection des Matières
      </h2>

      <div className="p-4 rounded-lg mb-4" style={{ backgroundColor: colors.gray }}>
        <p className="text-sm"><strong>Niveau:</strong> {state.niveau}</p>
        <p className="text-sm"><strong>Filière:</strong> {state.filiere}</p>
        <p className="text-sm"><strong>Spécialités:</strong> {state.specialites.join(', ')}</p>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2" style={{ color: colors.brown }}>
          Matières enseignées * (plusieurs choix possibles)
        </label>
        <input
          type="text"
          placeholder="Rechercher une matière..."
          value={searchMatiere}
          onChange={(e) => setSearchMatiere(e.target.value)}
          className="w-full px-4 py-2 border-2 rounded-lg mb-3 focus:outline-none focus:border-yellow-500"
        />
        
        <div className="space-y-2 mb-3 max-h-64 overflow-y-auto">
          {filteredMatieres.map(matiere => (
            <label
              key={matiere}
              className={`flex items-center px-4 py-3 rounded-lg cursor-pointer transition-all ${
                state.matieres.includes(matiere)
                  ? 'shadow-md'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
              style={{
                backgroundColor: state.matieres.includes(matiere) ? colors.gray : undefined,
                borderLeft: state.matieres.includes(matiere) ? `4px solid ${colors.yellow}` : undefined
              }}
            >
              <input
                type="checkbox"
                checked={state.matieres.includes(matiere)}
                onChange={() => toggleMatiere(matiere)}
                className="mr-3 w-5 h-5"
                style={{ accentColor: colors.blue }}
              />
              <span className="font-medium">{matiere}</span>
            </label>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Ajouter une matière personnalisée..."
            value={customMatiere}
            onChange={(e) => setCustomMatiere(e.target.value)}
            className="flex-1 px-4 py-2 border-2 rounded-lg focus:outline-none focus:border-yellow-500"
          />
          <button
            type="button"
            onClick={addCustomMatiere}
            className="px-4 py-2 rounded-lg text-white font-medium"
            style={{ backgroundColor: colors.blue }}
          >
            Ajouter
          </button>
        </div>

        {state.matieres.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {state.matieres.map(matiere => (
              <span
                key={matiere}
                className="px-3 py-1 rounded-full text-sm font-medium text-white"
                style={{ backgroundColor: colors.blue }}
              >
                {matiere}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-between mt-6">
        <button
          type="button"
          onClick={prevStep}
          className="px-8 py-3 rounded-lg font-semibold border-2 hover:bg-gray-50 transition-colors"
          style={{ borderColor: colors.blue, color: colors.blue }}
        >
          ← Précédent
        </button>
        <button
          type="submit"
          className="px-8 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity shadow-lg"
          style={{ backgroundColor: colors.yellow }}
        >
          ✓ Terminer l'inscription
        </button>
      </div>
    </form>
  );
}

// Composant principal
function RegisterForm() {
  const { etape } = useContext(RegisterContext);

  return (
    <div className="min-h-screen py-8 px-4" style={{ backgroundColor: colors.gray }}>
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2" style={{ color: colors.blue }}>
              INSCRIPTION ENSEIGNANT
            </h1>
            <p className="text-gray-600">Institut ISSAM</p>
          </div>

          <ProgressBar currentStep={etape} />

          <div className="mt-8">
            {etape === 1 && <PersonnalInfo />}
            {etape === 2 && <AcademicInfo />}
            {etape === 3 && <MatiereSelection />}
          </div>
        </div>
      </div>
    </div>
  );
}

// App principale
export default function Appli() {
  return (
    <RegisterProvider>
      <RegisterForm />
    </RegisterProvider>
  );
}