import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Loader({ text = "Chargement...", size = "md" }) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader2 className={`${sizes[size]} text-blue-600 dark:text-blue-400 animate-spin mb-3`} />
      <p className="text-sm text-gray-600 dark:text-gray-400">{text}</p>
    </div>
  );
}