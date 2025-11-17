import { User, Phone, Mail, CreditCard, ChevronLeft } from 'lucide-react';
import { useState } from 'react';

interface PatientInfoProps {
  onSubmit: (info: PatientData) => void;
  onBack: () => void;
}

export interface PatientData {
  fullName: string;
  idNumber: string;
  phone: string;
  email: string;
}

export function PatientInfo({ onSubmit, onBack }: PatientInfoProps) {
  const [formData, setFormData] = useState<PatientData>({
    fullName: '',
    idNumber: '',
    phone: '',
    email: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isFormValid = formData.fullName && formData.idNumber && formData.phone && formData.email;

  return (
    <div className="max-w-3xl mx-auto p-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
        Volver
      </button>

      <h2 className="text-3xl mb-8 text-gray-800">Información del paciente:</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <User className="w-5 h-5 text-sky-500" />
            <label htmlFor="fullName" className="text-gray-700">
              Nombre completo
            </label>
          </div>
          <input
            type="text"
            id="fullName"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="Ingrese su nombre completo"
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <CreditCard className="w-5 h-5 text-sky-500" />
            <label htmlFor="idNumber" className="text-gray-700">
              Número de identificación
            </label>
          </div>
          <input
            type="text"
            id="idNumber"
            value={formData.idNumber}
            onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
            placeholder="Ingrese su DNI o cédula"
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <Phone className="w-5 h-5 text-sky-500" />
            <label htmlFor="phone" className="text-gray-700">
              Teléfono
            </label>
          </div>
          <input
            type="tel"
            id="phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="Ingrese su número de teléfono"
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <Mail className="w-5 h-5 text-sky-500" />
            <label htmlFor="email" className="text-gray-700">
              Correo electrónico
            </label>
          </div>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="Ingrese su correo electrónico"
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>

        <button
          type="submit"
          disabled={!isFormValid}
          className="w-full bg-sky-500 text-white py-4 rounded-xl hover:bg-sky-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Confirmar reserva
        </button>
      </form>
    </div>
  );
}
