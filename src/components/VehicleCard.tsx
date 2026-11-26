import React from 'react';
import { DealershipConfig, Vehicle } from '../types/vehicle';
import {
  buildWhatsAppVehicleUrl,
  formatVehiclePrice,
  getStatusLabel,
} from '../utils/whatsapp';
import {
  CalendarIcon,
  CheckSealIcon,
  SpeedometerIcon,
  StarIcon,
  WhatsAppIcon,
} from './Icons';

interface VehicleCardProps {
  vehicle: Vehicle;
  config: DealershipConfig;
  onSelect: (vehicle: Vehicle) => void;
  prioritizeImage?: boolean;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  config,
  onSelect,
  prioritizeImage = false,
}) => {
  const isSold = vehicle.status === 'vendido';
  const waUrl = buildWhatsAppVehicleUrl(vehicle, config);
  const coverSrc = vehicle.images[0] || './vehicles/corolla-cross-2025-1.jpg';

  return (
    <article className="vehicle-card" data-status={vehicle.status}>
      <button
        type="button"
        className="card-media-btn"
        onClick={() => onSelect(vehicle)}
        aria-label={`Ver ${vehicle.images.length} fotos y ficha de ${vehicle.brand} ${vehicle.model} ${vehicle.year}`}
      >
        <img
          src={coverSrc}
          alt={`${vehicle.brand} ${vehicle.model} (${vehicle.year})`}
          width={720}
          height={540}
          draggable={false}
          loading={prioritizeImage ? undefined : 'lazy'}
        />
        <div className="card-top-ribbon">
          <span className="ribbon-category">
            {vehicle.featuredRank !== null ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <StarIcon size={13} filled /> {vehicle.category}
              </span>
            ) : (
              vehicle.category
            )}
          </span>
          <span className={`status-badge status-${vehicle.status}`}>
            {vehicle.status === 'disponible' && <CheckSealIcon size={14} />}
            {getStatusLabel(vehicle.status)}
          </span>
        </div>
        <div className="card-spec-overlay">
          <span className="spec-chip">
            <CalendarIcon size={15} /> AÑO: {vehicle.year}
          </span>
          <span className="spec-chip">
            <SpeedometerIcon size={16} /> KM: {vehicle.km.toLocaleString('es-AR')}
          </span>
        </div>
      </button>

      <div className="card-body">
        <div className="card-heading-row">
          <div>
            <h3 className="card-title">
              {vehicle.brand} {vehicle.model}
            </h3>
            <p className="card-version">{vehicle.version}</p>
            {vehicle.priceNote && (
              <p style={{ fontSize: '0.82rem', color: 'var(--color-crimson-text)', fontWeight: 600, margin: '0.2rem 0 0' }}>
                {vehicle.priceNote}
              </p>
            )}
          </div>
          <span className="card-price">{formatVehiclePrice(vehicle)}</span>
        </div>

        <div className="card-actions">
          {isSold ? (
            <span className="btn-card-wa" aria-disabled="true">
              Vendido en salón
            </span>
          ) : (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-card-wa"
            >
              <WhatsAppIcon size={17} />
              Consultar WhatsApp
            </a>
          )}
          <button
            type="button"
            className="btn-card-detail"
            onClick={() => onSelect(vehicle)}
          >
            Ver {vehicle.images.length} fotos
          </button>
        </div>
      </div>
    </article>
  );
};
