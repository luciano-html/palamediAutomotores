import React, { useEffect, useId, useRef, useState } from 'react';
import {
  CurrencyCode,
  PriceMode,
  Vehicle,
  VehicleCategory,
  VehicleStatus,
} from '../types/vehicle';
import { compressImageFile } from '../utils/imageUpload';
import { CameraIcon, CloseIcon } from './Icons';

interface AdminVehicleDialogProps {
  open: boolean;
  editingVehicle: Vehicle | null;
  nextFeaturedRank: number;
  onSave: (vehicle: Vehicle) => void;
  onClose: () => void;
}

interface FormState {
  brand: string;
  model: string;
  version: string;
  category: VehicleCategory;
  year: string;
  km: string;
  priceMode: PriceMode;
  currency: CurrencyCode;
  priceAmount: string;
  status: VehicleStatus;
  isFeatured: boolean;
  transmission: 'Manual' | 'Automática';
  fuel: 'Nafta' | 'Diésel' | 'Híbrido' | 'Nafta / GNC';
  color: string;
  description: string;
  highlightsText: string;
  images: string[];
  imageUrlInput: string;
}

const COMMON_BRANDS = [
  'Toyota',
  'Chevrolet',
  'Fiat',
  'Peugeot',
  'Citroën',
  'Jeep',
  'Kia',
  'Volkswagen',
  'Ford',
  'Renault',
  'Honda',
  'Nissan',
];

function createEmptyState(): FormState {
  return {
    brand: 'Toyota',
    model: '',
    version: '',
    category: 'Auto',
    year: '2022',
    km: '',
    priceMode: 'consultar',
    currency: 'USD',
    priceAmount: '',
    status: 'disponible',
    isFeatured: false,
    transmission: 'Manual',
    fuel: 'Nafta',
    color: 'Blanco',
    description: '',
    highlightsText: 'Documentación al día lista para transferir\nService reciente',
    images: [],
    imageUrlInput: '',
  };
}

export const AdminVehicleDialog: React.FC<AdminVehicleDialogProps> = ({
  open,
  editingVehicle,
  nextFeaturedRank,
  onSave,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const brandListId = useId();

  const [form, setForm] = useState<FormState>(createEmptyState);
  const [formError, setFormError] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (editingVehicle) {
      setForm({
        brand: editingVehicle.brand,
        model: editingVehicle.model,
        version: editingVehicle.version,
        category: editingVehicle.category,
        year: String(editingVehicle.year),
        km: String(editingVehicle.km),
        priceMode: editingVehicle.priceMode,
        currency: editingVehicle.currency,
        priceAmount: editingVehicle.priceAmount ? String(editingVehicle.priceAmount) : '',
        status: editingVehicle.status,
        isFeatured: editingVehicle.featuredRank !== null,
        transmission: editingVehicle.transmission,
        fuel: editingVehicle.fuel,
        color: editingVehicle.color,
        description: editingVehicle.description,
        highlightsText: editingVehicle.highlights.join('\n'),
        images: editingVehicle.images,
        imageUrlInput: '',
      });
    } else {
      setForm(createEmptyState());
    }
    setFormError('');
  }, [editingVehicle, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
        window.requestAnimationFrame(() => firstInputRef.current?.focus());
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handlePhotoFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setFormError('');
    try {
      const compressed = await Promise.all(
        Array.from(files).slice(0, 6).map((file) => compressImageFile(file))
      );
      setForm((prev) => ({
        ...prev,
        images: [...prev.images, ...compressed],
      }));
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'No se pudieron procesar las fotos.'
      );
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAddImageUrl = () => {
    const trimmed = form.imageUrlInput.trim();
    if (!trimmed) return;
    setForm((prev) => ({
      ...prev,
      images: [...prev.images, trimmed],
      imageUrlInput: '',
    }));
  };

  const handleRemoveImage = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const brand = form.brand.trim();
    const model = form.model.trim();
    const yearNum = Number.parseInt(form.year, 10);
    const kmNum = Number.parseInt(form.km.replace(/\D/g, ''), 10);

    if (!brand || !model) {
      setFormError('Completá la marca y el modelo del vehículo.');
      firstInputRef.current?.focus();
      return;
    }
    if (Number.isNaN(yearNum) || yearNum < 1980 || yearNum > 2027) {
      setFormError('Ingresá un año válido entre 1980 y 2027.');
      return;
    }
    if (Number.isNaN(kmNum) || kmNum < 0) {
      setFormError('Ingresá el kilometraje del vehículo (usá 0 si es 0km).');
      return;
    }

    const parsedAmount = Number.parseInt(form.priceAmount.replace(/\D/g, ''), 10);
    if (form.priceMode !== 'consultar' && (Number.isNaN(parsedAmount) || parsedAmount <= 0)) {
      setFormError('Ingresá un monto mayor a cero o elegí la opción "Consultar".');
      return;
    }

    const fallbackPhoto =
      form.category === 'Pick-up'
        ? './vehicles/chevrolet-s10-2025-1.jpg'
        : form.category === 'SUV'
        ? './vehicles/corolla-cross-2025-1.jpg'
        : './vehicles/peugeot-208-2024-1.jpg';

    const highlights = form.highlightsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const saved: Vehicle = {
      id:
        editingVehicle?.id ??
        `${brand.toLowerCase().replace(/\s+/g, '-')}-${model
          .toLowerCase()
          .replace(/\s+/g, '-')}-${Date.now()}`,
      brand,
      model,
      version: form.version.trim() || 'Versión Seleccionada',
      category: form.category,
      year: yearNum,
      km: kmNum,
      priceMode: form.priceMode,
      currency: form.currency,
      priceAmount: form.priceMode !== 'consultar' ? parsedAmount : undefined,
      priceNote:
        form.priceMode === 'anticipo'
          ? editingVehicle?.priceNote ?? 'Saldo financiado con DNI · Aceptamos canje'
          : undefined,
      status: form.status,
      featuredRank: form.isFeatured
        ? editingVehicle?.featuredRank ?? nextFeaturedRank
        : null,
      transmission: form.transmission,
      fuel: form.fuel,
      color: form.color.trim() || 'A confirmar',
      description:
        form.description.trim() ||
        `${brand} ${model} año ${yearNum} con ${kmNum.toLocaleString(
          'es-AR'
        )} km reales, revisado en nuestro salón de Av. Luján 3822, Santo Tomé.`,
      highlights:
        highlights.length > 0 ? highlights : ['Documentación lista para transferir'],
      images: form.images.length > 0 ? form.images : [fallbackPhoto],
      createdAt: editingVehicle?.createdAt ?? new Date().toISOString(),
    };

    onSave(saved);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
    >
      <div className="modal-shell">
        <div className="modal-topbar">
          <h1 id={titleId} style={{ fontSize: '1.55rem', textTransform: 'uppercase', margin: 0 }}>
            {editingVehicle ? 'Editar unidad del stock' : 'Cargar nuevo vehículo'}
          </h1>
          <button
            type="button"
            className="btn-icon-close"
            onClick={onClose}
            aria-label="Cerrar formulario"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{ overflowY: 'auto', padding: '1.25rem 1.4rem' }}
          noValidate
        >
          {formError && (
            <div
              role="alert"
              style={{
                padding: '0.75rem 1rem',
                marginBottom: '1rem',
                backgroundColor: 'rgba(240, 78, 35, 0.16)',
                border: '1px solid var(--color-crimson-vivid)',
                color: '#ffffff',
                fontSize: '0.92rem',
              }}
            >
              {formError}
            </div>
          )}

          <div className="admin-form-grid">
            <div className="field-group span-full">
              <label htmlFor="veh-photos" className="field-label">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <CameraIcon size={16} /> Fotografías (cámara del celular o galería)
                </span>
              </label>
              <input
                id="veh-photos"
                name="photos"
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoFiles}
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.45rem' }}>
                <input
                  type="url"
                  name="imageUrl"
                  value={form.imageUrlInput}
                  onChange={(e) => setForm({ ...form, imageUrlInput: e.target.value })}
                  placeholder="O pegar URL de foto (opcional)"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  style={{ flex: '1 1 200px', minWidth: 0 }}
                />
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleAddImageUrl}
                >
                  Agregar URL
                </button>
              </div>
              {uploading && (
                <span role="status" style={{ fontSize: '0.88rem', color: 'var(--color-ink-secondary)' }}>
                  Optimizando fotografías...
                </span>
              )}
              {form.images.length > 0 && (
                <div className="photo-preview-strip">
                  {form.images.map((src, idx) => (
                    <div key={idx} className="photo-preview-item">
                      <img src={src} alt={`Previsualización ${idx + 1}`} />
                      <button
                        type="button"
                        className="photo-remove-btn"
                        onClick={() => handleRemoveImage(idx)}
                        aria-label={`Quitar foto ${idx + 1}`}
                      >
                        <CloseIcon size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="veh-brand" className="field-label">
                Marca *
              </label>
              <input
                ref={firstInputRef}
                id="veh-brand"
                name="brand"
                list={brandListId}
                value={form.brand}
                onChange={(e) => {
                  setFormError('');
                  setForm({ ...form, brand: e.target.value });
                }}
                required
                placeholder="Ej. Volkswagen"
              />
              <datalist id={brandListId}>
                {COMMON_BRANDS.map((b) => (
                  <option key={b} value={b} />
                ))}
              </datalist>
            </div>

            <div className="field-group">
              <label htmlFor="veh-model" className="field-label">
                Modelo *
              </label>
              <input
                id="veh-model"
                name="model"
                value={form.model}
                onChange={(e) => {
                  setFormError('');
                  setForm({ ...form, model: e.target.value });
                }}
                required
                placeholder="Ej. Amarok Trendline / Cruze Premier"
              />
            </div>

            <div className="field-group">
              <label htmlFor="veh-version" className="field-label">
                Versión / Motorización
              </label>
              <input
                id="veh-version"
                name="version"
                value={form.version}
                onChange={(e) => setForm({ ...form, version: e.target.value })}
                placeholder="Ej. 1.4 Turbo AT6 / 2.0 TDI 4x2"
              />
            </div>

            <div className="field-group">
              <label htmlFor="veh-category" className="field-label">
                Categoría *
              </label>
              <select
                id="veh-category"
                name="category"
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as VehicleCategory })
                }
              >
                <option value="Auto">Auto</option>
                <option value="SUV">SUV / Familiar</option>
                <option value="Pick-up">Pick-up / Utilitario</option>
              </select>
            </div>

            <div className="field-group">
              <label htmlFor="veh-year" className="field-label">
                Año *
              </label>
              <input
                id="veh-year"
                name="year"
                type="text"
                inputMode="numeric"
                pattern="[0-9]{4}"
                value={form.year}
                onChange={(e) => {
                  setFormError('');
                  setForm({ ...form, year: e.target.value });
                }}
                required
                placeholder="Ej. 2023"
              />
            </div>

            <div className="field-group">
              <label htmlFor="veh-km" className="field-label">
                Kilometraje (KM) *
              </label>
              <input
                id="veh-km"
                name="km"
                type="text"
                inputMode="numeric"
                value={form.km}
                onChange={(e) => {
                  setFormError('');
                  setForm({ ...form, km: e.target.value });
                }}
                required
                placeholder="Ej. 92900"
              />
            </div>

            <div className="field-group">
              <label htmlFor="veh-price-mode" className="field-label">
                Modalidad de Precio
              </label>
              <select
                id="veh-price-mode"
                name="priceMode"
                value={form.priceMode}
                onChange={(e) =>
                  setForm({ ...form, priceMode: e.target.value as PriceMode })
                }
              >
                <option value="consultar">Mostrar &quot;Consultar&quot; (estilo Instagram)</option>
                <option value="anticipo">Entrega + saldo con DNI</option>
                <option value="monto">Precio total contado</option>
              </select>
            </div>

            <div className="field-group">
              <label htmlFor="veh-status" className="field-label">
                Estado Comercial *
              </label>
              <select
                id="veh-status"
                name="status"
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value as VehicleStatus })
                }
              >
                <option value="disponible">Listo para transferir (Disponible)</option>
                <option value="reservado">Reservado</option>
                <option value="vendido">Vendido</option>
              </select>
            </div>

            {form.priceMode !== 'consultar' && (
              <div className="field-group span-full">
                <label htmlFor="veh-price-amount" className="field-label">
                  {form.priceMode === 'anticipo' ? 'Monto de Entrega / Anticipo *' : 'Moneda e Importe *'}
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '96px minmax(0, 1fr)', gap: '0.45rem' }}>
                  <select
                    aria-label="Moneda"
                    name="currency"
                    value={form.currency}
                    onChange={(e) =>
                      setForm({ ...form, currency: e.target.value as CurrencyCode })
                    }
                  >
                    <option value="USD">USD</option>
                    <option value="ARS">ARS $</option>
                  </select>
                  <input
                    id="veh-price-amount"
                    name="priceAmount"
                    type="text"
                    inputMode="numeric"
                    value={form.priceAmount}
                    onChange={(e) => setForm({ ...form, priceAmount: e.target.value })}
                    placeholder="Ej. 21500"
                  />
                </div>
              </div>
            )}

            <div className="field-group">
              <label htmlFor="veh-transmission" className="field-label">
                Transmisión
              </label>
              <select
                id="veh-transmission"
                name="transmission"
                value={form.transmission}
                onChange={(e) =>
                  setForm({
                    ...form,
                    transmission: e.target.value as 'Manual' | 'Automática',
                  })
                }
              >
                <option value="Manual">Manual</option>
                <option value="Automática">Automática</option>
              </select>
            </div>

            <div className="field-group">
              <label htmlFor="veh-fuel" className="field-label">
                Combustible
              </label>
              <select
                id="veh-fuel"
                name="fuel"
                value={form.fuel}
                onChange={(e) =>
                  setForm({
                    ...form,
                    fuel: e.target.value as 'Nafta' | 'Diésel' | 'Híbrido' | 'Nafta / GNC',
                  })
                }
              >
                <option value="Nafta">Nafta</option>
                <option value="Diésel">Diésel</option>
                <option value="Híbrido">Híbrido</option>
                <option value="Nafta / GNC">Nafta / GNC</option>
              </select>
            </div>

            <div className="field-group span-full">
              <label className="toggle-check" htmlFor="veh-featured">
                <input
                  id="veh-featured"
                  name="isFeatured"
                  type="checkbox"
                  className="fallback-check"
                  checked={form.isFeatured}
                  onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                />
                <span>
                  Mostrar en la sección <strong>Destacados</strong> de la portada
                </span>
              </label>
            </div>

            <div className="field-group span-full">
              <label htmlFor="veh-desc" className="field-label">
                Descripción para el comprador
              </label>
              <textarea
                id="veh-desc"
                name="description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Estado general, mantenimiento, equipamiento destacado..."
              />
            </div>

            <div className="field-group span-full">
              <label htmlFor="veh-highlights" className="field-label">
                Puntos clave (uno por línea)
              </label>
              <textarea
                id="veh-highlights"
                name="highlights"
                value={form.highlightsText}
                onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
                style={{ minHeight: '4.75rem' }}
              />
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'flex-end',
              gap: '0.75rem',
              marginTop: '1.35rem',
              paddingTop: '1rem',
              borderTop: '1px solid var(--color-border)',
            }}
          >
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-primary">
              {editingVehicle ? 'Guardar cambios' : 'Publicar vehículo'}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
};
