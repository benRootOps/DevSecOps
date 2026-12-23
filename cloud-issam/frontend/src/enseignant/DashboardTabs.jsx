import React, { useState, useRef, useEffect } from 'react';
import { FileText, BarChart3, Calendar, Users, ChevronLeft, ChevronRight } from 'lucide-react';

const colors = {
  yellow: '#FDB913',
  blue: '#1E40AF',
  gray: '#F3F4F6'
};

const tabs = [
  { id: 'notes', label: 'Ajouter des notes', icon: FileText },
  { id: 'resultats', label: 'Voir les résultats', icon: BarChart3 },
  { id: 'etudiants', label: 'Mes étudiants', icon: Users },
  { id: 'planning', label: 'Planning', icon: Calendar }
];

export default function DashboardTabs({ activeTab, onTabChange }) {
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);
  const scrollContainerRef = useRef(null);

  // Vérifier si le scroll est nécessaire
  const checkScroll = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setShowLeftArrow(container.scrollLeft > 0);
      setShowRightArrow(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 10
      );
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = direction === 'left' ? -200 : 200;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      setTimeout(checkScroll, 300);
    }
  };

  return (
    <div className="bg-white border-b shadow-sm sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          
          {/* Flèche gauche */}
          {showLeftArrow && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-0 bottom-0 z-10 bg-gradient-to-r from-white via-white to-transparent pl-2 pr-8 flex items-center"
            >
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
                style={{ backgroundColor: colors.blue }}
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </div>
            </button>
          )}

          {/* Onglets scrollables */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScroll}
            className="flex gap-2 overflow-x-auto scrollbar-hide py-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium whitespace-nowrap transition-all ${
                    isActive ? 'shadow-md transform scale-105' : 'hover:bg-gray-100'
                  }`}
                  style={{
                    background: isActive 
                      ? `linear-gradient(135deg, ${colors.blue}, ${colors.yellow})`
                      : 'transparent',
                    color: isActive ? 'white' : colors.blue
                  }}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Flèche droite */}
          {showRightArrow && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-0 bottom-0 z-10 bg-gradient-to-l from-white via-white to-transparent pr-2 pl-8 flex items-center"
            >
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
                style={{ backgroundColor: colors.blue }}
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </div>
            </button>
          )}
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}