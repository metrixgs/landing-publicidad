import React from 'react';
import {
  CARGO_OPTIONS,
  DEMO_REGISTRATION,
  PARTY_OPTIONS,
  ROLE_OPTIONS,
  TERRITORIES_BY_CARGO,
} from '../../data/mockData';
import type {
  MediaFormatInterest,
  RegistrationFormData,
} from '../../types/metrix';
import { Button } from '../ui/Button';

interface RegistrationViewProps {
  formData: RegistrationFormData;
  loading?: boolean;
  error?: string | null;
  onChange: (next: RegistrationFormData) => void;
  onSubmit: () => void;
}

const FORMAT_OPTIONS: { id: MediaFormatInterest; label: string }[] = [
  { id: 'ambos', label: 'Lonas y bardas' },
  { id: 'lonas', label: 'Solo lonas' },
  { id: 'bardas', label: 'Solo bardas' },
];

export const RegistrationView: React.FC<RegistrationViewProps> = ({
  formData,
  loading = false,
  error = null,
  onChange,
  onSubmit,
}) => {
  const completedFields = [
    formData.nombre.trim(),
    formData.rol.trim(),
    formData.partido.trim(),
    formData.cargo.trim(),
    formData.territorio.trim(),
    formData.whatsapp.trim(),
    formData.correo.trim(),
  ].filter(Boolean).length;

  const progressPct = Math.round((completedFields / 7) * 100);
  const isComplete = completedFields === 7 && formData.aceptaPrivacidad;

  const territories = formData.cargo
    ? TERRITORIES_BY_CARGO[formData.cargo] ?? ['Municipio de Querétaro']
    : [];

  const updateField = <K extends keyof RegistrationFormData>(
    key: K,
    value: RegistrationFormData[K]
  ) => {
    if (key === 'cargo') {
      const nextTerritories = TERRITORIES_BY_CARGO[String(value)] ?? [];
      onChange({
        ...formData,
        cargo: String(value),
        territorio: nextTerritories[0] ?? '',
      });
      return;
    }
    onChange({ ...formData, [key]: value });
  };

  const handleFillDemo = () => {
    onChange({
      ...DEMO_REGISTRATION,
      formatoInteres: formData.formatoInteres || 'ambos',
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isComplete || loading) {
      return;
    }
    onSubmit();
  };

  const inputBaseClass =
    'mt-1.5 w-full rounded-[10px] border border-[#E1E5DD] bg-[#F2F4EF] px-3.5 py-2.5 text-[13.5px] font-medium text-[#0C130C] placeholder:text-[#868E83] focus:border-[#7AC11E] focus:bg-white focus:outline-none transition-colors';

  return (
    <main className="mx-auto max-w-[580px] px-4 py-10 sm:px-6 md:py-12">
      <p className="eyebrow-label">REGISTRO / ACCESO GRATUITO</p>
      <h1 className="mt-2 text-[32px] font-extrabold tracking-[-0.03em] text-[#0C130C] sm:text-[38px]">
        Encuentra tu sección n.º 1
      </h1>
      <p className="mt-2 text-[14.5px] text-[#5A6257]">
        Completa tus datos para personalizar tu diagnóstico de lonas y bardas en
        Querétaro.
      </p>

      <form
        onSubmit={handleFormSubmit}
        className="mt-6 rounded-[20px] border border-[#E1E5DD] bg-white p-5 sm:p-7"
      >
        {/* Progress Indicator */}
        <div>
          <p className="eyebrow-label text-[10px]">
            {completedFields} DE 7 CAMPOS COMPLETOS
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E9ECE5]">
            <div
              className="h-full rounded-full bg-[#7AC11E] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Format interest pill selector */}
        <div className="mt-5">
          <span className="block text-[12px] font-bold text-[#0C130C]">
            Formato de interés
          </span>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {FORMAT_OPTIONS.map((opt) => {
              const active = formData.formatoInteres === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateField('formatoInteres', opt.id)}
                  className={`rounded-[10px] border px-3 py-2 text-[12px] font-bold transition-colors ${
                    active
                      ? 'border-[#0C130C] bg-[#0C130C] text-white'
                      : 'border-[#E1E5DD] bg-[#F2F4EF] text-[#485343] hover:border-[#7AC11E]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 7 Form Fields */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="reg-nombre"
              className="block text-[12px] font-bold text-[#0C130C]"
            >
              Nombre
            </label>
            <input
              id="reg-nombre"
              type="text"
              value={formData.nombre}
              onChange={(e) => updateField('nombre', e.target.value)}
              placeholder="Tu nombre completo"
              className={inputBaseClass}
            />
          </div>

          <div>
            <label
              htmlFor="reg-rol"
              className="block text-[12px] font-bold text-[#0C130C]"
            >
              Rol
            </label>
            <select
              id="reg-rol"
              value={formData.rol}
              onChange={(e) => updateField('rol', e.target.value)}
              className={inputBaseClass}
            >
              <option value="">Selecciona tu rol</option>
              {ROLE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="reg-partido"
              className="block text-[12px] font-bold text-[#0C130C]"
            >
              Partido
            </label>
            <select
              id="reg-partido"
              value={formData.partido}
              onChange={(e) => updateField('partido', e.target.value)}
              className={inputBaseClass}
            >
              <option value="">Selecciona tu partido</option>
              {PARTY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="reg-cargo"
              className="block text-[12px] font-bold text-[#0C130C]"
            >
              Cargo
            </label>
            <select
              id="reg-cargo"
              value={formData.cargo}
              onChange={(e) => updateField('cargo', e.target.value)}
              className={inputBaseClass}
            >
              <option value="">Selecciona el cargo</option>
              {CARGO_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="reg-territorio"
              className="block text-[12px] font-bold text-[#0C130C]"
            >
              Territorio según cargo
            </label>
            <select
              id="reg-territorio"
              value={formData.territorio}
              disabled={!formData.cargo}
              onChange={(e) => updateField('territorio', e.target.value)}
              className={`${inputBaseClass} disabled:cursor-not-allowed disabled:opacity-65`}
            >
              <option value="">
                {formData.cargo
                  ? 'Selecciona territorio'
                  : 'Primero elige un cargo'}
              </option>
              {territories.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="reg-whatsapp"
              className="block text-[12px] font-bold text-[#0C130C]"
            >
              WhatsApp
            </label>
            <input
              id="reg-whatsapp"
              type="tel"
              value={formData.whatsapp}
              onChange={(e) => updateField('whatsapp', e.target.value)}
              placeholder="10 dígitos"
              className={inputBaseClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="reg-correo"
              className="block text-[12px] font-bold text-[#0C130C]"
            >
              Correo
            </label>
            <input
              id="reg-correo"
              type="email"
              value={formData.correo}
              onChange={(e) => updateField('correo', e.target.value)}
              placeholder="nombre@ejemplo.com"
              className={inputBaseClass}
            />
          </div>
        </div>

        {/* Privacy Checkbox */}
        <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-[12.5px] font-semibold text-[#0C130C]">
          <input
            type="checkbox"
            checked={formData.aceptaPrivacidad}
            onChange={(e) => updateField('aceptaPrivacidad', e.target.checked)}
            className="h-4 w-4 rounded border-[#C5CCC0] accent-[#4F584C]"
          />
          <span>
            {formData.aceptaPrivacidad
              ? 'Aviso de privacidad aceptado'
              : 'Acepto el aviso de privacidad'}
          </span>
        </label>

        {error && (
          <div className="mt-4 rounded-[12px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] font-medium text-red-700">
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="mt-5 flex flex-col gap-2.5">
          {isComplete ? (
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={loading}
            >
              {loading ? 'Guardando registro...' : 'Analizar mi territorio'}{' '}
              <span aria-hidden="true">↗</span>
            </Button>
          ) : (
            <>
              <Button
                type="button"
                variant="primary"
                size="lg"
                fullWidth
                onClick={onSubmit}
                disabled={!isComplete || loading}
              >
                Continuar <span aria-hidden="true">↗</span>
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="lg"
                fullWidth
                onClick={handleFillDemo}
              >
                Llenar con datos de demostración
              </Button>
            </>
          )}
        </div>
      </form>
    </main>
  );
};
