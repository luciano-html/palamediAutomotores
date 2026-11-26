import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { DealershipConfig } from '../types/vehicle';
import { buildWhatsAppGeneralUrl } from '../utils/whatsapp';
import {
  CheckSealIcon,
  ClockIcon,
  ExternalLinkIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from './Icons';

interface ShowroomMapProps {
  config: DealershipConfig;
}

// Verified house-level coordinates via OSM Nominatim for Av. Luján 3822, Santo Tomé, Santa Fe
const PALAMEDI_COORDS: [number, number] = [-31.6817592, -60.7761155];

export const ShowroomMap: React.FC<ShowroomMapProps> = ({ config }) => {
  const mapElRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapElRef.current || mapInstanceRef.current) return;

    const map = L.map(mapElRef.current, {
      center: PALAMEDI_COORDS,
      zoom: 16,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    const showroomPin = L.divIcon({
      className: 'palamedi-map-pin',
      html: `<div style="width:42px;height:42px;border-radius:50%;background:#0d0f12;border:3px solid #f04e23;display:grid;place-items:center;box-shadow:0 8px 20px rgba(0,0,0,0.65);color:#fff;font-family:'Saira Condensed',sans-serif;font-weight:800;font-size:15px;">PA</div>`,
      iconSize: [42, 42],
      iconAnchor: [21, 21],
    });

    L.marker(PALAMEDI_COORDS, { icon: showroomPin })
      .addTo(map)
      .bindPopup(
        `<div style="font-family:'Saira',sans-serif;padding:2px 4px;">
          <strong style="font-size:14px;text-transform:uppercase;">Palamedi Automotores</strong><br/>
          <span style="font-size:12px;color:#c5cdd9;">${config.address}, ${config.city}</span><br/>
          <span style="font-size:12px;color:#ff825c;font-weight:700;">WhatsApp: ${config.whatsappDisplayPrimary} · Fijo: ${config.landlineDisplay}</span>
        </div>`
      )
      .openPopup();

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [config.address, config.city, config.landlineDisplay, config.whatsappDisplayPrimary]);

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${config.address}, ${config.city}, Argentina`
  )}`;

  return (
    <section id="sucursal" className="location-section">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Salón en Santo Tomé</h2>
          <p className="section-meta">{config.experienceNote}</p>
        </div>

        <div className="location-grid">
          <div className="location-info">
            <div className="info-blocks">
              <div className="info-row">
                <MapPinIcon size={22} />
                <div>
                  <h3 style={{ fontSize: '1.45rem', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                    {config.address}
                  </h3>
                  <p style={{ color: 'var(--color-ink-secondary)', margin: 0 }}>
                    {config.city} · Provincia de Santa&nbsp;Fe
                  </p>
                </div>
              </div>

              <div className="info-row">
                <ClockIcon size={22} />
                <div>
                  <h3 style={{ fontSize: '1.35rem', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    Horarios de atención
                  </h3>
                  <p className="tabular" style={{ color: 'var(--color-ink-secondary)', margin: 0 }}>
                    {config.hoursSchedule}
                  </p>
                </div>
              </div>

              <div className="info-row">
                <CheckSealIcon size={22} />
                <div>
                  <h3 style={{ fontSize: '1.35rem', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    0KM, Usados, Canje y Financiación
                  </h3>
                  <p style={{ color: 'var(--color-ink-secondary)', margin: 0 }}>
                    {config.servicesSummary}. Comunicate por WhatsApp o al teléfono fijo del salón:
                  </p>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.6rem' }}>
                <a
                  href={buildWhatsAppGeneralUrl(
                    config,
                    `Hola Palamedi Automotores! Quería coordinar una visita al salón de ${config.address}, ${config.city}.`,
                    config.whatsappNumber
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <WhatsAppIcon size={18} />
                  {config.whatsappDisplayPrimary}
                </a>
                <a
                  href={`tel:${config.landlinePhone}`}
                  className="btn-secondary"
                >
                  <PhoneIcon size={18} />
                  Fijo: {config.landlineDisplay}
                </a>
              </div>

              <div className="social-links">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <MapPinIcon size={17} />
                  Cómo llegar
                  <ExternalLinkIcon size={15} />
                </a>
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <InstagramIcon size={17} />
                  {config.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          <div
            ref={mapElRef}
            className="map-container"
            role="region"
            aria-label={`Mapa interactivo de Palamedi Automotores en ${config.address}, ${config.city}`}
          />
        </div>
      </div>
    </section>
  );
};
