import { DealershipConfig, Vehicle } from '../types/vehicle';

export function formatKm(km: number): string {
  return `${km.toLocaleString('es-AR')} km`;
}

export function formatVehiclePrice(vehicle: Vehicle): string {
  if (vehicle.priceMode === 'anticipo' && vehicle.priceAmount) {
    const formatted = vehicle.priceAmount.toLocaleString('es-AR');
    const prefix = vehicle.currency === 'USD' ? `USD ${formatted}` : `$ ${formatted}`;
    return `Entrega ${prefix}`;
  }
  if (vehicle.priceMode === 'monto' && vehicle.priceAmount) {
    const formatted = vehicle.priceAmount.toLocaleString('es-AR');
    return vehicle.currency === 'USD' ? `USD ${formatted}` : `$ ${formatted}`;
  }
  return 'Consultar';
}

export function getStatusLabel(status: Vehicle['status']): string {
  switch (status) {
    case 'disponible':
      return 'Listo para transferir';
    case 'reservado':
      return 'Reservado';
    case 'vendido':
      return 'Vendido';
  }
}

export function buildWhatsAppVehicleUrl(vehicle: Vehicle, config: DealershipConfig): string {
  const digits = config.whatsappNumber.replace(/\D/g, '') || '5493426127827';
  const priceNote =
    vehicle.priceMode !== 'consultar' && vehicle.priceAmount
      ? ` (${formatVehiclePrice(vehicle)}${vehicle.priceNote ? ` · ${vehicle.priceNote}` : ''})`
      : '';
  const text = `Hola Palamedi Automotores! Vi en el catálogo web el ${vehicle.brand} ${vehicle.model} (${vehicle.version} · Año ${vehicle.year} · ${formatKm(vehicle.km)})${priceNote}. ¿Sigue disponible para coordinar una visita en ${config.address}?`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppGeneralUrl(
  config: DealershipConfig,
  customText?: string,
  overrideDigits?: string
): string {
  const digits = (overrideDigits ?? config.whatsappNumber).replace(/\D/g, '') || '5493426127827';
  const text =
    customText ??
    `Hola Palamedi Automotores! Estuve viendo su catálogo web y quería consultar por los vehículos disponibles, canje o financiación en ${config.address}, ${config.city}.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
