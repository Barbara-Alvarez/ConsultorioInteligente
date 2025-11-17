import { CheckCircle, Calendar, Clock, User, Phone, Mail, FileText } from 'lucide-react';
import { PatientData } from './PatientInfo';

interface ConfirmationProps {
  specialty: string;
  date: string;
  time: string;
  patientInfo: PatientData;
  onNewAppointment: () => void;
}

export function Confirmation({ specialty, date, time, patientInfo, onNewAppointment }: ConfirmationProps) {
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('es-ES', options);
  };

  const turnNumber = Math.floor(Math.random() * 900) + 100;

  return (
    <div className="max-w-3xl mx-auto p-8">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-400 to-green-500 rounded-full mb-4">
          <CheckCircle className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-3xl text-gray-800 mb-2">¡Reserva confirmada!</h2>
        <p className="text-gray-600">Tu turno ha sido registrado exitosamente</p>
      </div>

      <div className="bg-gradient-to-br from-green-400 to-green-500 rounded-2xl p-6 mb-6 text-white">
        <div className="text-center">
          <p className="text-sm opacity-90 mb-1">Tu número de turno</p>
          <p className="text-5xl">{turnNumber}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="bg-sky-100 p-3 rounded-xl">
              <FileText className="w-6 h-6 text-sky-500" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Especialidad</p>
              <p className="text-gray-800">{specialty}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="bg-sky-100 p-3 rounded-xl">
              <Calendar className="w-6 h-6 text-sky-500" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Fecha</p>
              <p className="text-gray-800 capitalize">{formatDate(date)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="bg-sky-100 p-3 rounded-xl">
              <Clock className="w-6 h-6 text-sky-500" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Hora</p>
              <p className="text-gray-800">{time} hs</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="bg-sky-100 p-3 rounded-xl">
              <User className="w-6 h-6 text-sky-500" />
            </div>
            <div className="flex-1">
              <p className="text-gray-500 text-sm">Paciente</p>
              <p className="text-gray-800">{patientInfo.fullName}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Phone className="w-4 h-4" />
                  {patientInfo.phone}
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-4 h-4" />
                  {patientInfo.email}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 p-6 bg-sky-50 rounded-2xl">
        <p className="text-gray-700 text-sm text-center">
          Se ha enviado un correo de confirmación a <span className="text-gray-900">{patientInfo.email}</span> con los detalles de tu turno.
        </p>
      </div>

      <button
        onClick={onNewAppointment}
        className="w-full mt-6 bg-white border-2 border-sky-500 text-sky-500 py-4 rounded-xl hover:bg-sky-50 transition-colors"
      >
        Reservar otro turno
      </button>
    </div>
  );
}
