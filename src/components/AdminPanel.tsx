import React, { useState } from 'react';
import { DealershipConfig, Vehicle, VehicleStatus } from '../types/vehicle';
import { formatKm, formatVehiclePrice } from '../utils/whatsapp';
import { AdminVehicleDialog } from './AdminVehicleDialog';
import {
  ArrowDownIcon,
  ArrowUpIcon,
  EditIcon,
  PlusIcon,
  RefreshIcon,
  StarIcon,
  TrashIcon,
  WhatsAppIcon,
} from './Icons';

interface AdminPanelProps {
  vehicles: Vehicle[];
  config: DealershipConfig;
  onStatusChange: (id: string, status: VehicleStatus) => void;
  onSaveVehicle: (vehicle: Vehicle) => void;
  onDeleteVehicle: (id: string) => void;
  onToggleFeatured: (id: string) => void;
  onMoveFeatured: (id: string, direction: 'up' | 'down') => void;
  onUpdateWhatsApp: (phone: string) => void;
  onResetDemo: () => void;
  onBackToCatalog: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  vehicles,
  config,
  onStatusChange,
  onSaveVehicle,
  onDeleteVehicle,
  onToggleFeatured,
  onMoveFeatured,
  onUpdateWhatsApp,
  onResetDemo,
  onBackToCatalog,
}) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [phoneDraft, setPhoneDraft] = useState(config.whatsappNumber);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const featuredVehicles = vehicles
    .filter((v) => v.featuredRank !== null)
    .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));

  const countAvailable = vehicles.filter((v) => v.status === 'disponible').length;
  const countReserved = vehicles.filter((v) => v.status === 'reservado').length;
  const countSold = vehicles.filter((v) => v.status === 'vendido').length;

  const openCreate = () => {
    setEditingVehicle(null);
    setDialogOpen(true);
  };

  const openEdit = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle);
    setDialogOpen(true);
  };

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateWhatsApp(phoneDraft.trim());
  };

  return (
    <section className="admin-section" aria-label="Panel de Gestión Palamedi Automotores">
      <div className="container">
        <div className="admin-header-bar">
          <div>
            <h1 className="admin-title">Panel de Gestión de Stock</h1>
            <p style={{ color: 'var(--color-ink-secondary)', margin: '0.25rem 0 0', fontSize: '0.94rem' }}>
              Administración rápida desde el celular · Cambiá estados en 1 toque o subí ingresos al instante
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            <button type="button" className="btn-secondary" onClick={onBackToCatalog}>
              Ver catálogo público
            </button>
            <button type="button" className="btn-primary" onClick={openCreate}>
              <PlusIcon size={18} />
              Cargar vehículo
            </button>
          </div>
        </div>

        <div className="admin-stats-bar">
          <div className="admin-stat-tile">
            <span className="admin-stat-num">{vehicles.length}</span>
            <span className="admin-stat-label">Unidades cargadas</span>
          </div>
          <div className="admin-stat-tile">
            <span className="admin-stat-num" style={{ color: 'var(--color-crimson-text)' }}>
              {countAvailable}
            </span>
            <span className="admin-stat-label">Listos para transferir</span>
          </div>
          <div className="admin-stat-tile">
            <span className="admin-stat-num" style={{ color: 'var(--color-amber)' }}>
              {countReserved}
            </span>
            <span className="admin-stat-label">Reservados en salón</span>
          </div>
          <div className="admin-stat-tile">
            <span className="admin-stat-num">{countSold}</span>
            <span className="admin-stat-label">Vendidos</span>
          </div>
        </div>

        <div className="admin-layout">
          <div className="admin-panel-box">
            <h2 className="admin-box-title">Inventario y estado en 1 clic</h2>

            <div className="admin-vehicle-list">
              {vehicles.map((vehicle) => (
                <div key={vehicle.id} className="admin-item">
                  <img
                    src={vehicle.images[0] || './vehicles/corolla-cross-2025-1.jpg'}
                    alt={`${vehicle.brand} ${vehicle.model}`}
                    className="admin-thumb"
                    width={160}
                    height={100}
                    loading="lazy"
                  />

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                      <strong style={{ fontSize: '1.08rem' }}>
                        {vehicle.brand} {vehicle.model}
                      </strong>
                      {vehicle.featuredRank !== null && (
                        <span
                          style={{
                            fontSize: '0.76rem',
                            padding: '0.12rem 0.45rem',
                            backgroundColor: 'var(--color-crimson)',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                          }}
                        >
                          Destacado #{vehicle.featuredRank}
                        </span>
                      )}
                    </div>
                    <p
                      className="tabular"
                      style={{
                        margin: '0.2rem 0 0',
                        fontSize: '0.88rem',
                        color: 'var(--color-ink-secondary)',
                      }}
                    >
                      Año {vehicle.year} · {formatKm(vehicle.km)} · {formatVehiclePrice(vehicle)}
                    </p>
                  </div>

                  <div className="admin-item-actions">
                    <div
                      className="status-segment"
                      role="group"
                      aria-label={`Estado de ${vehicle.brand} ${vehicle.model}`}
                    >
                      {(
                        [
                          ['disponible', 'Disponible'],
                          ['reservado', 'Reservado'],
                          ['vendido', 'Vendido'],
                        ] as const
                      ).map(([val, label]) => (
                        <button
                          key={val}
                          type="button"
                          className="status-seg-btn"
                          data-val={val}
                          data-active={vehicle.status === val ? 'true' : 'false'}
                          aria-pressed={vehicle.status === val}
                          onClick={() => onStatusChange(vehicle.id, val)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    <div style={{ display: 'flex', gap: '0.45rem', marginLeft: 'auto' }}>
                      <button
                        type="button"
                        className="icon-btn-sm"
                        onClick={() => onToggleFeatured(vehicle.id)}
                        aria-label={
                          vehicle.featuredRank !== null
                            ? `Quitar ${vehicle.model} de Destacados`
                            : `Sumar ${vehicle.model} a Destacados`
                        }
                        title="Destacar en portada"
                      >
                        <StarIcon size={17} filled={vehicle.featuredRank !== null} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn-sm"
                        onClick={() => openEdit(vehicle)}
                        aria-label={`Editar ${vehicle.brand} ${vehicle.model}`}
                        title="Editar ficha"
                      >
                        <EditIcon size={17} />
                      </button>
                      {confirmDeleteId === vehicle.id ? (
                        <button
                          type="button"
                          className="btn-primary"
                          style={{ minHeight: '38px', padding: '0.3rem 0.7rem', fontSize: '0.88rem' }}
                          onClick={() => {
                            onDeleteVehicle(vehicle.id);
                            setConfirmDeleteId(null);
                          }}
                        >
                          Confirmar baja
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="icon-btn-sm"
                          onClick={() => setConfirmDeleteId(vehicle.id)}
                          aria-label={`Eliminar ${vehicle.brand} ${vehicle.model}`}
                          title="Dar de baja"
                        >
                          <TrashIcon size={17} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="admin-panel-box">
              <h2 className="admin-box-title">Orden de Destacados en portada</h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-ink-secondary)', marginBottom: '1rem' }}>
                El puesto #1 ocupa la vitrina principal al abrir la web; el resto encabeza la sección Destacados.
              </p>

              {featuredVehicles.length === 0 ? (
                <p style={{ color: 'var(--color-ink-muted)', fontSize: '0.9rem' }}>
                  No hay unidades destacadas. Tocá el ícono de estrella en cualquier auto para destacarlo en la portada.
                </p>
              ) : (
                <div className="featured-order-list">
                  {featuredVehicles.map((veh, idx) => (
                    <div key={veh.id} className="featured-row">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', minWidth: 0 }}>
                        <span className="rank-number">{idx + 1}</span>
                        <div style={{ overflow: 'hidden' }}>
                          <strong style={{ display: 'block', fontSize: '0.96rem' }}>
                            {veh.brand} {veh.model}
                          </strong>
                          <span className="tabular" style={{ fontSize: '0.82rem', color: 'var(--color-ink-secondary)' }}>
                            {veh.year} · {formatKm(veh.km)}
                          </span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.35rem', flexShrink: 0 }}>
                        <button
                          type="button"
                          className="icon-btn-sm"
                          disabled={idx === 0}
                          onClick={() => onMoveFeatured(veh.id, 'up')}
                          aria-label={`Subir ${veh.model} en Destacados`}
                        >
                          <ArrowUpIcon size={16} />
                        </button>
                        <button
                          type="button"
                          className="icon-btn-sm"
                          disabled={idx === featuredVehicles.length - 1}
                          onClick={() => onMoveFeatured(veh.id, 'down')}
                          aria-label={`Bajar ${veh.model} en Destacados`}
                        >
                          <ArrowDownIcon size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="admin-panel-box">
              <h2 className="admin-box-title">WhatsApp de recepción</h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-ink-secondary)', marginBottom: '0.85rem' }}>
                Configurado con la línea oficial de Palamedi Automotores ({config.whatsappDisplayPrimary} · Tel. fijo salón {config.landlineDisplay}). Podés actualizar el WhatsApp receptor de consultas:
              </p>
              <form onSubmit={handlePhoneSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <label htmlFor="admin-wa-phone" className="field-label">
                  Número activo con código de país
                </label>
                <input
                  id="admin-wa-phone"
                  name="whatsappNumber"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  value={phoneDraft}
                  onChange={(e) => setPhoneDraft(e.target.value)}
                  placeholder="Ej. 5493426127827"
                />
                <button type="submit" className="btn-secondary">
                  <WhatsAppIcon size={17} />
                  Guardar WhatsApp activo
                </button>
              </form>

              <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--color-border)' }}>
                <button
                  type="button"
                  className="btn-text-reset"
                  style={{ width: '100%', minHeight: '42px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem' }}
                  onClick={() => {
                    onResetDemo();
                    setPhoneDraft('5493426127827');
                  }}
                >
                  <RefreshIcon size={16} />
                  Restaurar stock original de Instagram
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="demo-prod-note">
          <p style={{ margin: 0, maxWidth: '56ch' }}>
            <strong>Nota de arquitectura (Modo Demo Comercial):</strong> En esta demostración el Panel de Gestión se abre sin inicio de sesión y guarda los cambios en el navegador para agilizar la prueba en vivo. En la versión de producción se activa autenticación protegida, base de datos en la nube y almacenamiento CDN de imágenes (ver detalle técnico en <code>PRODUCCION.md</code>).
          </p>
        </div>
      </div>

      <AdminVehicleDialog
        open={dialogOpen}
        editingVehicle={editingVehicle}
        nextFeaturedRank={featuredVehicles.length + 1}
        onSave={(veh) => {
          onSaveVehicle(veh);
          setDialogOpen(false);
          setEditingVehicle(null);
        }}
        onClose={() => {
          setDialogOpen(false);
          setEditingVehicle(null);
        }}
      />
    </section>
  );
};
