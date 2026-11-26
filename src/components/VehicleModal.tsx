import React, { useEffect, useId, useRef, useState } from 'react';
import { DealershipConfig, Vehicle } from '../types/vehicle';
import {
  buildWhatsAppVehicleUrl,
  formatKm,
  formatVehiclePrice,
  getStatusLabel,
} from '../utils/whatsapp';
import {
  CheckSealIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  WhatsAppIcon,
} from './Icons';

interface VehicleModalProps {
  vehicle: Vehicle | null;
  config: DealershipConfig;
  onClose: () => void;
}

export const VehicleModal: React.FC<VehicleModalProps> = ({
  vehicle,
  config,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [settledAnnouncement, setSettledAnnouncement] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (vehicle) {
      setActiveIndex(0);
      setSettledAnnouncement('');
      if (!dialog.open) {
        dialog.showModal();
      }
      if (trackRef.current) {
        trackRef.current.scrollTo({ left: 0, behavior: 'instant' as ScrollBehavior });
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [vehicle]);

  // Fallback for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const handleClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    dialog.addEventListener('click', handleClick);
    return () => dialog.removeEventListener('click', handleClick);
  }, []);

  // Track active slide on scroll + announce after scroll settles
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !vehicle || vehicle.images.length <= 1) return;

    let rafId = 0;
    let settleTimer: number | undefined;

    const computeIndex = () => {
      const width = track.clientWidth || 1;
      return Math.max(
        0,
        Math.min(vehicle.images.length - 1, Math.round(track.scrollLeft / width))
      );
    };

    const supportsScrollEnd = 'onscrollend' in HTMLElement.prototype;

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        setActiveIndex(computeIndex());
      });

      if (!supportsScrollEnd) {
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => {
          const idx = computeIndex();
          setSettledAnnouncement(`Foto ${idx + 1} de ${vehicle.images.length}`);
        }, 140);
      }
    };

    const onScrollEnd = () => {
      const idx = computeIndex();
      setActiveIndex(idx);
      setSettledAnnouncement(`Foto ${idx + 1} de ${vehicle.images.length}`);
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', onScrollEnd);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('scrollend', onScrollEnd);
    };
  }, [vehicle]);

  const scrollToSlide = (targetIdx: number) => {
    const track = trackRef.current;
    if (!track || !vehicle) return;
    const count = vehicle.images.length;
    const wrapped = ((targetIdx % count) + count) % count;
    setActiveIndex(wrapped);
    const slide = track.children[wrapped] as HTMLElement | undefined;
    if (slide) {
      track.scrollTo({ left: slide.offsetLeft });
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {vehicle && (
        <div className="modal-shell">
          <div className="modal-topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span className={`status-badge status-${vehicle.status}`}>
                {vehicle.status === 'disponible' && <CheckSealIcon size={15} />}
                {getStatusLabel(vehicle.status)}
              </span>
              <span className="tabular" style={{ color: 'var(--color-ink-secondary)', fontSize: '0.92rem' }}>
                {vehicle.category} · {config.address}, {config.city}
              </span>
            </div>
            <form method="dialog">
              <button
                type="submit"
                className="btn-icon-close"
                aria-label="Cerrar ficha del vehículo"
                autoFocus
              >
                <CloseIcon size={20} />
              </button>
            </form>
          </div>

          <div className="modal-content">
            <section
              className="carousel"
              aria-roledescription="carousel"
              aria-label={`Galería fotográfica de ${vehicle.brand} ${vehicle.model}`}
            >
              <div className="carousel-viewport">
                {vehicle.images.length > 1 && (
                  <div className="carousel-controls">
                    <button
                      type="button"
                      className="carousel-btn"
                      onClick={() => scrollToSlide(activeIndex - 1)}
                      aria-label="Foto anterior"
                    >
                      <ChevronLeftIcon size={20} />
                    </button>
                    <button
                      type="button"
                      className="carousel-btn"
                      onClick={() => scrollToSlide(activeIndex + 1)}
                      aria-label="Foto siguiente"
                    >
                      <ChevronRightIcon size={20} />
                    </button>
                  </div>
                )}

                <div
                  ref={trackRef}
                  className="carousel-track"
                  tabIndex={0}
                  role="group"
                  aria-label="Fotografías"
                >
                  {vehicle.images.map((src, idx) => (
                    <div
                      key={`${vehicle.id}-img-${idx}`}
                      className="carousel-slide"
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${idx + 1} de ${vehicle.images.length}`}
                    >
                      <img
                        src={src}
                        alt={`${vehicle.brand} ${vehicle.model} — Vista ${idx + 1}`}
                        width={800}
                        height={500}
                        loading={idx === 0 ? undefined : 'lazy'}
                        {...(idx === 0 ? {} : ({ fetchpriority: 'low' } as Record<string, string>))}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <p className="visually-hidden" role="status" aria-live="polite">
                {settledAnnouncement}
              </p>

              {vehicle.images.length > 1 && (
                <nav className="carousel-markers" aria-label="Elegir fotografía">
                  {vehicle.images.map((_, idx) => (
                    <button
                      key={`marker-${idx}`}
                      type="button"
                      className="carousel-marker"
                      aria-label={`Ir a foto ${idx + 1}`}
                      aria-current={activeIndex === idx ? 'true' : undefined}
                      onClick={() => scrollToSlide(idx)}
                    />
                  ))}
                </nav>
              )}
            </section>

            <div>
              <h1
                id={titleId}
                style={{ fontSize: '2.2rem', textTransform: 'uppercase', marginBottom: '0.25rem' }}
              >
                {vehicle.brand} {vehicle.model}
              </h1>
              <p style={{ color: 'var(--color-ink-secondary)', marginBottom: '0.75rem' }}>
                {vehicle.version} · Color {vehicle.color}
              </p>

              <div
                className="tabular"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.65rem',
                  color: 'var(--color-white)',
                  marginBottom: vehicle.priceNote ? '0.2rem' : '0.75rem',
                }}
              >
                Valor: {formatVehiclePrice(vehicle)}
              </div>
              {vehicle.priceNote && (
                <p style={{ color: 'var(--color-crimson-text)', fontWeight: 600, fontSize: '0.92rem', marginBottom: '0.75rem' }}>
                  {vehicle.priceNote}
                </p>
              )}

              <div className="detail-specs-grid">
                <div className="detail-spec-box">
                  <span className="detail-spec-label">Año modelo</span>
                  <span className="detail-spec-val">{vehicle.year}</span>
                </div>
                <div className="detail-spec-box">
                  <span className="detail-spec-label">Kilometraje</span>
                  <span className="detail-spec-val">{formatKm(vehicle.km)}</span>
                </div>
                <div className="detail-spec-box">
                  <span className="detail-spec-label">Transmisión</span>
                  <span className="detail-spec-val">{vehicle.transmission}</span>
                </div>
                <div className="detail-spec-box">
                  <span className="detail-spec-label">Combustible</span>
                  <span className="detail-spec-val">{vehicle.fuel}</span>
                </div>
              </div>

              <p style={{ color: 'var(--color-ink-secondary)', fontSize: '0.96rem' }}>
                {vehicle.description}
              </p>

              {vehicle.highlights.length > 0 && (
                <ul className="highlights-list">
                  {vehicle.highlights.map((item, i) => (
                    <li key={i}>
                      <CheckSealIcon size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {vehicle.status === 'vendido' ? (
                <span className="btn-primary" style={{ width: '100%', opacity: 0.55, pointerEvents: 'none' }}>
                  Unidad ya vendida
                </span>
              ) : (
                <a
                  href={buildWhatsAppVehicleUrl(vehicle, config)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ width: '100%' }}
                >
                  <WhatsAppIcon size={20} />
                  Consultar por {vehicle.brand} {vehicle.model} en WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
