import { useState } from 'react';
import { Plus } from 'lucide-react';
import { SpecialtySelection } from './components/SpecialtySelection';
import { DateTimeSelection } from './components/DateTimeSelection';
import { PatientInfo, PatientData } from './components/PatientInfo';
import { Confirmation } from './components/Confirmation';

type Screen = 'specialty' | 'datetime' | 'patient' | 'confirmation';

interface AppointmentData {
  specialty: string;
  date: string;
  time: string;
  patientInfo: PatientData | null;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('specialty');
  const [appointmentData, setAppointmentData] = useState<AppointmentData>({
    specialty: '',
    date: '',
    time: '',
    patientInfo: null,
  });

  const handleSelectSpecialty = (specialty: string) => {
    setAppointmentData({ ...appointmentData, specialty });
    setCurrentScreen('datetime');
  };

  const handleSelectDateTime = (date: string, time: string) => {
    setAppointmentData({ ...appointmentData, date, time });
    setCurrentScreen('patient');
  };

  const handleSubmitPatientInfo = (patientInfo: PatientData) => {
    setAppointmentData({ ...appointmentData, patientInfo });
    setCurrentScreen('confirmation');
  };

  const handleNewAppointment = () => {
    setAppointmentData({
      specialty: '',
      date: '',
      time: '',
      patientInfo: null,
    });
    setCurrentScreen('specialty');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-gray-700 to-gray-600 text-white py-6 px-8 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-white/10 p-2 rounded-lg">
              <Plus className="w-8 h-8 rotate-0" strokeWidth={2.5} />
            </div>
            <h1 className="text-2xl">CENTRO MÉDICO DEL VALLE - RESERVA DE TURNOS</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-12">
        {currentScreen === 'specialty' && (
          <SpecialtySelection onSelectSpecialty={handleSelectSpecialty} />
        )}

        {currentScreen === 'datetime' && (
          <DateTimeSelection
            specialty={appointmentData.specialty}
            onSelectDateTime={handleSelectDateTime}
            onBack={() => setCurrentScreen('specialty')}
          />
        )}

        {currentScreen === 'patient' && (
          <PatientInfo
            onSubmit={handleSubmitPatientInfo}
            onBack={() => setCurrentScreen('datetime')}
          />
        )}

        {currentScreen === 'confirmation' && appointmentData.patientInfo && (
          <Confirmation
            specialty={appointmentData.specialty}
            date={appointmentData.date}
            time={appointmentData.time}
            patientInfo={appointmentData.patientInfo}
            onNewAppointment={handleNewAppointment}
          />
        )}
      </main>
    </div>
  );
}
