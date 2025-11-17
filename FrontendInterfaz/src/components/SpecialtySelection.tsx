import { Stethoscope, Baby, Heart } from 'lucide-react';

interface SpecialtySelectionProps {
  onSelectSpecialty: (specialty: string) => void;
}

export function SpecialtySelection({ onSelectSpecialty }: SpecialtySelectionProps) {
  const specialties = [
    {
      id: 'clinica',
      name: 'CLÍNICA',
      subtitle: 'Consultorios 1 y 2',
      icon: Stethoscope,
    },
    {
      id: 'ginecologia',
      name: 'GINECOLOGÍA',
      subtitle: 'Consultorios 3 y 4',
      icon: Heart,
    },
    {
      id: 'pediatria',
      name: 'PEDIATRÍA',
      subtitle: 'Consultorios 5 y 6',
      icon: Baby,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto p-8">
      <h2 className="text-3xl mb-12 text-gray-800">¡Bienvenido! Selecciona tu especialidad:</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {specialties.map((specialty) => (
          <button
            key={specialty.id}
            onClick={() => onSelectSpecialty(specialty.name)}
            className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
          >
            <div className="bg-gradient-to-br from-sky-300 to-sky-200 h-40 flex items-center justify-center">
              <specialty.icon className="w-20 h-20 text-white" strokeWidth={1.5} />
            </div>
            <div className="p-6">
              <h3 className="text-gray-800 mb-2">{specialty.name}</h3>
              <p className="text-gray-500">{specialty.subtitle}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
