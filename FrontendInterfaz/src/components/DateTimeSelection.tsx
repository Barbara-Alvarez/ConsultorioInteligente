import { Calendar, Clock, ChevronLeft } from 'lucide-react';
import { useState } from 'react';

interface DateTimeSelectionProps {
  specialty: string;
  onSelectDateTime: (date: string, time: string) => void;
  onBack: () => void;
}

export function DateTimeSelection({ specialty, onSelectDateTime, onBack }: DateTimeSelectionProps) {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');

  const dates = [
    { date: '2025-10-24', display: 'Viernes 24' },
    { date: '2025-10-27', display: 'Lunes 27' },
    { date: '2025-10-28', display: 'Martes 28' },
    { date: '2025-10-29', display: 'Miércoles 29' },
    { date: '2025-10-30', display: 'Jueves 30' },
    { date: '2025-10-31', display: 'Viernes 31' },
  ];

  const times = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
  ];

  const handleContinue = () => {
    if (selectedDate && selectedTime) {
      onSelectDateTime(selectedDate, selectedTime);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
        Volver
      </button>

      <div className="bg-sky-100 rounded-2xl p-4 mb-8">
        <p className="text-gray-700">Especialidad seleccionada: <span className="text-gray-900">{specialty}</span></p>
      </div>

      <h2 className="text-3xl mb-8 text-gray-800">Selecciona fecha y hora:</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Date Selection */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-6 h-6 text-sky-500" />
            <h3 className="text-xl text-gray-800">Fecha</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {dates.map((date) => (
              <button
                key={date.date}
                onClick={() => setSelectedDate(date.date)}
                className={`p-4 rounded-xl transition-all ${
                  selectedDate === date.date
                    ? 'bg-sky-400 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-sky-50'
                }`}
              >
                {date.display}
              </button>
            ))}
          </div>
        </div>

        {/* Time Selection */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-6 h-6 text-sky-500" />
            <h3 className="text-xl text-gray-800">Hora</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {times.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`p-3 rounded-xl transition-all ${
                  selectedTime === time
                    ? 'bg-sky-400 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-sky-50'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={handleContinue}
        disabled={!selectedDate || !selectedTime}
        className="mt-8 w-full bg-sky-500 text-white py-4 rounded-xl hover:bg-sky-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        Continuar
      </button>
    </div>
  );
}
