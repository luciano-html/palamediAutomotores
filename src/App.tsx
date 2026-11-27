import { useEffect, useMemo, useRef, useState } from 'react';
import { AdminPanel } from './components/AdminPanel';
import {
  CalendarIcon,
  CheckSealIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  InstagramIcon,
  MapPinIcon,
  PalamediEmblem,
  SearchIcon,
  SlidersIcon,
  SpeedometerIcon,
  WhatsAppIcon,
} from './components/Icons';
import { ShowroomMap } from './components/ShowroomMap';
import { VehicleCard } from './components/VehicleCard';
import { VehicleModal } from './components/VehicleModal';
import {
  CatalogFilters,
  DealershipConfig,
  Vehicle,
  VehicleCategory,
  VehicleStatus,
} from './types/vehicle';
import {
  loadConfig,
  loadVehicles,
  resetDemoData,
  saveConfig,
  saveVehicles,
} from './utils/storage';
import {
  buildWhatsAppVehicleUrl,
  formatVehiclePrice,
  getStatusLabel,
} from './utils/whatsapp';

const INITIAL_FILTERS: CatalogFilters = {
  query: '',
  category: 'Todas',
  brand: 'Todas',
  minYear: 0,
  maxKm: 250000,
  hideSold: false,
};

function normalizeFeaturedRanks(list: Vehicle[]): Vehicle[] {
  const featured = list
    .filter((v) => v.featuredRank !== null)
    .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));
  const rankMap = new Map<string, number>();
  featured.forEach((v, idx) => rankMap.set(v.id, idx + 1));

  return list.map((v) => ({
    ...v,
    featuredRank: rankMap.get(v.id) ?? null,
  }));
}

export function App() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => loadVehicles());
  const [config, setConfig] = useState<DealershipConfig>(() => loadConfig());
  const [isAdminView, setIsAdminView] = useState<boolean>(
    () => typeof window !== 'undefined' && window.location.hash === '#admin'
  );
  const [filters, setFilters] = useState<CatalogFilters>(INITIAL_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState<boolean>(false);
  const filterDeckRef = useRef<HTMLElement>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [toastMessage, setToastMessage] = useState<string>('');
  const [heroIndex, setHeroIndex] = useState<number>(0);
  const [heroPaused, setHeroPaused] = useState<boolean>(false);
  const [heroCycleKey, setHeroCycleKey] = useState<number>(0);

  useEffect(() => {
    saveVehicles(vehicles);
  }, [vehicles]);

  useEffect(() => {
    saveConfig(config);
  }, [config]);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#admin') {
        setIsAdminView(true);
      }
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 2800);
  };

  const toggleView = (admin: boolean) => {
    setIsAdminView(admin);
    if (typeof window !== 'undefined') {
      if (admin) {
        window.history.replaceState(null, '', '#admin');
      } else if (window.location.hash === '#admin') {
        window.history.replaceState(null, '', window.location.pathname);
      }
      window.scrollTo({ top: 0 });
    }
  };

  const availableBrands = useMemo(() => {
    const set = new Set(vehicles.map((v) => v.brand));
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'es'));
  }, [vehicles]);

  const featuredVehicles = useMemo(() => {
    return vehicles
      .filter((v) => v.featuredRank !== null && v.status !== 'vendido')
      .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));
  }, [vehicles]);

  const heroSlides = useMemo(() => {
    if (featuredVehicles.length > 0) return featuredVehicles;
    const fallback =
      vehicles.find((v) => v.status === 'disponible') ?? vehicles[0];
    return fallback ? [fallback] : [];
  }, [featuredVehicles, vehicles]);

  const safeHeroIndex =
    heroSlides.length > 0 ? ((heroIndex % heroSlides.length) + heroSlides.length) % heroSlides.length : 0;

  const heroVehicle = heroSlides[safeHeroIndex];
  const heroTimerPaused = isAdminView || Boolean(selectedVehicle) || heroPaused || heroSlides.length <= 1;

  const goToHeroSlide = (nextIdx: number) => {
    if (heroSlides.length === 0) return;
    setHeroIndex(((nextIdx % heroSlides.length) + heroSlides.length) % heroSlides.length);
    setHeroCycleKey((k) => k + 1);
  };

  // Fallback timer only for prefers-reduced-motion: reduce (otherwise driven by bar onAnimationEnd)
  useEffect(() => {
    if (heroTimerPaused || typeof window === 'undefined') return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) return;

    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [heroTimerPaused, heroSlides.length]);

  const secondaryFeatured = useMemo(() => {
    const leadId = heroSlides[0]?.id;
    return featuredVehicles.filter((v) => v.id !== leadId);
  }, [featuredVehicles, heroSlides]);

  const filteredVehicles = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const statusWeight = (s: VehicleStatus) =>
      s === 'disponible' ? 0 : s === 'reservado' ? 1 : 2;

    return vehicles
      .filter((v) => {
        if (filters.hideSold && v.status === 'vendido') return false;
        if (filters.category !== 'Todas' && v.category !== filters.category) return false;
        if (filters.brand !== 'Todas' && v.brand !== filters.brand) return false;
        if (filters.minYear > 0 && v.year < filters.minYear) return false;
        if (filters.maxKm < 250000 && v.km > filters.maxKm) return false;
        if (q) {
          const hay = `${v.brand} ${v.model} ${v.version} ${v.year} ${v.category}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort(
        (a, b) =>
          statusWeight(a.status) - statusWeight(b.status) ||
          b.year - a.year ||
          a.km - b.km
      );
  }, [vehicles, filters]);

  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.category !== 'Todas' ||
    filters.brand !== 'Todas' ||
    filters.minYear > 0 ||
    filters.maxKm < 250000 ||
    filters.hideSold;

  useEffect(() => {
    if (!filtersOpen || hasActiveFilters || typeof document === 'undefined') return;
    const onPointerDown = (e: PointerEvent) => {
      if (filterDeckRef.current && !filterDeckRef.current.contains(e.target as Node)) {
        setFiltersOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [filtersOpen, hasActiveFilters]);

  // Admin handlers
  const handleStatusChange = (id: string, status: VehicleStatus) => {
    setVehicles((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status } : v))
    );
    showToast(`Estado actualizado a "${getStatusLabel(status)}"`);
  };

  const handleSaveVehicle = (saved: Vehicle) => {
    setVehicles((prev) => {
      const exists = prev.some((v) => v.id === saved.id);
      const next = exists
        ? prev.map((v) => (v.id === saved.id ? saved : v))
        : [saved, ...prev];
      return normalizeFeaturedRanks(next);
    });
    showToast('Vehículo guardado en el catálogo');
  };

  const handleDeleteVehicle = (id: string) => {
    setVehicles((prev) => normalizeFeaturedRanks(prev.filter((v) => v.id !== id)));
    showToast('Unidad eliminada del stock');
  };

  const handleToggleFeatured = (id: string) => {
    setVehicles((prev) => {
      const maxRank = prev.reduce(
        (acc, v) => Math.max(acc, v.featuredRank ?? 0),
        0
      );
      const updated = prev.map((v) => {
        if (v.id !== id) return v;
        return {
          ...v,
          featuredRank: v.featuredRank !== null ? null : maxRank + 1,
        };
      });
      return normalizeFeaturedRanks(updated);
    });
    showToast('Portada de Destacados actualizada');
  };

  const handleMoveFeatured = (id: string, direction: 'up' | 'down') => {
    setVehicles((prev) => {
      const featured = prev
        .filter((v) => v.featuredRank !== null)
        .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));
      const idx = featured.findIndex((v) => v.id === id);
      if (idx === -1) return prev;
      const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= featured.length) return prev;

      const copy = [...featured];
      const [moved] = copy.splice(idx, 1);
      copy.splice(swapIdx, 0, moved);

      const rankMap = new Map<string, number>();
      copy.forEach((v, i) => rankMap.set(v.id, i + 1));

      return prev.map((v) => ({
        ...v,
        featuredRank: rankMap.get(v.id) ?? null,
      }));
    });
  };

  const handleUpdateWhatsApp = (phone: string) => {
    setConfig((prev) => ({ ...prev, whatsappNumber: phone }));
    showToast('Número de WhatsApp actualizado');
  };

  const handleResetDemo = () => {
    const fresh = resetDemoData();
    setVehicles(fresh.vehicles);
    setConfig(fresh.config);
    setFilters(INITIAL_FILTERS);
    showToast('Inventario original restaurado');
  };

  const activeAvailableCount = vehicles.filter((v) => v.status === 'disponible').length;

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#inicio"
            className="brand-link"
            onClick={(e) => {
              if (isAdminView) {
                e.preventDefault();
                toggleView(false);
              }
            }}
          >
            <PalamediEmblem size={38} />
            <div className="brand-wordmark">
              <span className="brand-name">
                <span className="brand-slash" aria-hidden="true" />
                <span className="brand-title-text">PALAMEDI AUTOMOTORES</span>
              </span>
              <span className="brand-sub">
                {config.address} · Santo Tomé
              </span>
            </div>
          </a>

          <button
            type="button"
            className="btn-mode-toggle"
            aria-pressed={isAdminView}
            onClick={() => toggleView(!isAdminView)}
          >
            <SlidersIcon size={17} />
            <span>{isAdminView ? 'Salir de Gestión' : 'Panel Gestión'}</span>
            <span className="count-pill">{vehicles.length}</span>
          </button>

          {!isAdminView && (
            <nav className="header-nav" aria-label="Navegación principal">
              <a href="#destacados" className="nav-link">
                Destacados
              </a>
              <a href="#catalogo" className="nav-link">
                Catálogo
              </a>
              <a href="#sucursal" className="nav-link">
                Ubicación
              </a>
            </nav>
          )}
        </div>
      </header>

      <main id="inicio">
        {isAdminView ? (
          <AdminPanel
            vehicles={vehicles}
            config={config}
            onStatusChange={handleStatusChange}
            onSaveVehicle={handleSaveVehicle}
            onDeleteVehicle={handleDeleteVehicle}
            onToggleFeatured={handleToggleFeatured}
            onMoveFeatured={handleMoveFeatured}
            onUpdateWhatsApp={handleUpdateWhatsApp}
            onResetDemo={handleResetDemo}
            onBackToCatalog={() => toggleView(false)}
          />
        ) : (
          <>
            {heroVehicle && (
              <section
                className="vidriera-section"
                data-thesis="vidriera"
                aria-roledescription={heroSlides.length > 1 ? 'carousel' : undefined}
                aria-label="Carrusel de unidades destacadas en salón"
              >
                <div className="container">
                  <div className="vidriera-frame">
                    <div className="vidriera-viewport">
                      <div
                        className="vidriera-track"
                        style={{ transform: `translate3d(-${safeHeroIndex * 100}%, 0, 0)` }}
                      >
                        {heroSlides.map((slide, idx) => {
                          const isActive = idx === safeHeroIndex;
                          const TitleTag = idx === 0 ? 'h1' : 'h2';
                          return (
                            <div
                              key={slide.id}
                              className="vidriera-slide"
                              aria-hidden={!isActive}
                            >
                              <div className="vidriera-copy">
                                <div>
                                  <TitleTag className="vidriera-title">
                                    {slide.brand} {slide.model}{' '}
                                    <span className="tabular">{slide.year}</span>
                                  </TitleTag>
                                  <p className="vidriera-subtitle">
                                    {slide.version} · Tu próximo vehículo está en{' '}
                                    <strong>{config.address}</strong>, {config.city}.
                                  </p>
                                </div>

                                <div className="diagonal-plates">
                                  <span className="spec-plate">
                                    <CalendarIcon size={17} />
                                    AÑO: {slide.year}
                                  </span>
                                  <span className="spec-plate">
                                    <SpeedometerIcon size={18} />
                                    KM: {slide.km.toLocaleString('es-AR')}
                                  </span>
                                  <span className="spec-plate spec-plate-transfer">
                                    <CheckSealIcon size={17} />
                                    {getStatusLabel(slide.status)}
                                  </span>
                                </div>

                                <div
                                  className="vidriera-actions"
                                  onMouseEnter={() => setHeroPaused(true)}
                                  onMouseLeave={() => setHeroPaused(false)}
                                >
                                  <a
                                    href={buildWhatsAppVehicleUrl(slide, config)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-primary"
                                    data-action={isActive ? 'primary-whatsapp' : undefined}
                                    tabIndex={isActive ? undefined : -1}
                                  >
                                    <WhatsAppIcon size={19} />
                                    Consultar unidad por WhatsApp
                                  </a>
                                  <button
                                    type="button"
                                    className="btn-secondary"
                                    tabIndex={isActive ? undefined : -1}
                                    onClick={() => setSelectedVehicle(slide)}
                                  >
                                    Ver {slide.images.length} fotos y ficha
                                  </button>
                                </div>
                              </div>

                              <div className="vidriera-media">
                                <img
                                  src={slide.images[0] || './vehicles/corolla-cross-2025-1.jpg'}
                                  alt={`${slide.brand} ${slide.model} ${slide.year} en salón Palamedi Automotores`}
                                  width={960}
                                  height={640}
                                  draggable={false}
                                  {...(idx === 0 ? ({ fetchpriority: 'high' } as Record<string, string>) : {})}
                                />
                                <a
                                  href={buildWhatsAppVehicleUrl(slide, config)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="vidriera-price-tag"
                                  tabIndex={isActive ? undefined : -1}
                                  aria-label={`Consultar valor de ${slide.brand} ${slide.model} por WhatsApp`}
                                >
                                  {formatVehiclePrice(slide)}
                                </a>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {heroSlides.length > 1 && (
                      <div
                        className="vidriera-carousel-bar"
                        onMouseEnter={() => setHeroPaused(true)}
                        onMouseLeave={() => setHeroPaused(false)}
                        onFocus={() => setHeroPaused(true)}
                        onBlur={() => setHeroPaused(false)}
                      >
                        <span className="vidriera-counter tabular">
                          Destacado {safeHeroIndex + 1} de {heroSlides.length}
                        </span>

                        <nav className="hero-markers" aria-label="Elegir unidad destacada">
                          {heroSlides.map((slide, idx) => {
                            const isCurrent = safeHeroIndex === idx;
                            return (
                              <button
                                key={slide.id}
                                type="button"
                                className="hero-marker"
                                aria-label={`Mostrar ${slide.brand} ${slide.model}`}
                                aria-current={isCurrent ? 'true' : undefined}
                                onClick={() => goToHeroSlide(idx)}
                              >
                                <span className="hero-marker-track">
                                  {isCurrent && (
                                    <span
                                      key={`fill-${safeHeroIndex}-${heroCycleKey}`}
                                      className="hero-marker-fill"
                                      style={{
                                        animationPlayState: heroTimerPaused ? 'paused' : 'running',
                                      }}
                                      onAnimationEnd={() => goToHeroSlide(safeHeroIndex + 1)}
                                    />
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </nav>

                        <div className="vidriera-nav-group">
                          <button
                            type="button"
                            className="vidriera-nav-btn"
                            onClick={() => goToHeroSlide(safeHeroIndex - 1)}
                            aria-label="Destacado anterior"
                          >
                            <ChevronLeftIcon size={18} />
                          </button>
                          <button
                            type="button"
                            className="vidriera-nav-btn"
                            onClick={() => goToHeroSlide(safeHeroIndex + 1)}
                            aria-label="Siguiente destacado"
                          >
                            <ChevronRightIcon size={18} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            )}

            {secondaryFeatured.length > 0 && (
              <section id="destacados" className="destacados-section">
                <div className="container">
                  <div className="section-head">
                    <h2 className="section-title destacados-title">
                      <span className="brand-slash" aria-hidden="true" />
                      Destacados de Salón
                    </h2>
                    <p className="section-meta">
                      Selección principal ordenada desde el Panel de Gestión
                    </p>
                  </div>

                  <div className="vehicle-grid">
                    {secondaryFeatured.slice(0, 3).map((vehicle, idx) => (
                      <VehicleCard
                        key={vehicle.id}
                        vehicle={vehicle}
                        config={config}
                        onSelect={setSelectedVehicle}
                        prioritizeImage={idx === 0}
                      />
                    ))}
                  </div>
                </div>
              </section>
            )}

            <section id="catalogo" className="catalog-section">
              <div className="container">
                <div className="section-head">
                  <h2 className="section-title">
                    {hasActiveFilters ? 'Resultados del filtro' : 'Catálogo Completo'}
                  </h2>
                  <p className="section-meta tabular">
                    {filteredVehicles.length}{' '}
                    {filteredVehicles.length === 1 ? 'vehículo encontrado' : 'vehículos encontrados'}
                  </p>
                </div>

                <search
                  ref={filterDeckRef}
                  className="filter-deck"
                  data-expanded={filtersOpen ? 'true' : 'false'}
                  aria-label="Buscador y filtros de inventario"
                >
                  <form
                    className="filter-form"
                    action="#catalogo"
                    method="GET"
                    onSubmit={(e) => e.preventDefault()}
                  >
                    <div className="field-group filter-search-row">
                      <label htmlFor="filter-query" className="field-label">
                        Buscar modelo o versión
                      </label>
                      <div className="search-input-wrap">
                        <SearchIcon size={16} />
                        <input
                          id="filter-query"
                          name="q"
                          type="search"
                          value={filters.query}
                          aria-expanded={filtersOpen}
                          aria-controls="catalog-advanced-filters"
                          onFocus={() => setFiltersOpen(true)}
                          onClick={() => setFiltersOpen(true)}
                          onKeyDown={(e) => {
                            if (e.key === 'Escape' && !hasActiveFilters) {
                              setFiltersOpen(false);
                              e.currentTarget.blur();
                            }
                          }}
                          onChange={(e) =>
                            setFilters((prev) => ({ ...prev, query: e.target.value }))
                          }
                          placeholder="Corolla Cross, S10, 208, Cronos..."
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          enterKeyHint="search"
                        />
                      </div>
                    </div>

                    <div
                      id="catalog-advanced-filters"
                      className="filter-collapsible"
                      data-open={filtersOpen ? 'true' : 'false'}
                      aria-hidden={!filtersOpen}
                    >
                      <div className="filter-collapsible-inner">
                        <div className="filter-advanced-grid">
                          <fieldset className="category-fieldset">
                            <legend className="field-label">Categoría</legend>
                            <div className="category-radios">
                              {(['Todas', 'Auto', 'SUV', 'Pick-up'] as const).map((cat) => (
                                <label key={cat} className="category-pill">
                                  <input
                                    type="radio"
                                    name="category"
                                    value={cat}
                                    className="visually-hidden"
                                    tabIndex={filtersOpen ? undefined : -1}
                                    checked={filters.category === cat}
                                    onChange={() =>
                                      setFilters((prev) => ({
                                        ...prev,
                                        category: cat as 'Todas' | VehicleCategory,
                                      }))
                                    }
                                  />
                                  <span>{cat === 'Todas' ? 'Todas' : cat}</span>
                                </label>
                              ))}
                            </div>
                          </fieldset>

                          <div className="field-group">
                            <label htmlFor="filter-brand" className="field-label">
                              Marca
                            </label>
                            <select
                              id="filter-brand"
                              name="brand"
                              tabIndex={filtersOpen ? undefined : -1}
                              value={filters.brand}
                              onChange={(e) =>
                                setFilters((prev) => ({ ...prev, brand: e.target.value }))
                              }
                            >
                              <option value="Todas">Todas las marcas</option>
                              {availableBrands.map((brand) => (
                                <option key={brand} value={brand}>
                                  {brand}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="field-group">
                            <label htmlFor="filter-year" className="field-label">
                              Año desde
                            </label>
                            <select
                              id="filter-year"
                              name="minYear"
                              tabIndex={filtersOpen ? undefined : -1}
                              value={filters.minYear}
                              onChange={(e) =>
                                setFilters((prev) => ({
                                  ...prev,
                                  minYear: Number(e.target.value),
                                }))
                              }
                            >
                              <option value={0}>Todos los años</option>
                              <option value={2022}>2022 o más nuevo</option>
                              <option value={2019}>2019 o más nuevo</option>
                              <option value={2015}>2015 o más nuevo</option>
                              <option value={2012}>2012 o más nuevo</option>
                            </select>
                          </div>

                          <div className="field-group">
                            <label htmlFor="filter-km" className="field-label">
                              Kilometraje máx.
                            </label>
                            <select
                              id="filter-km"
                              name="maxKm"
                              tabIndex={filtersOpen ? undefined : -1}
                              value={filters.maxKm}
                              onChange={(e) =>
                                setFilters((prev) => ({
                                  ...prev,
                                  maxKm: Number(e.target.value),
                                }))
                              }
                            >
                              <option value={250000}>Sin tope de KM</option>
                              <option value={60000}>Hasta 60.000 km</option>
                              <option value={100000}>Hasta 100.000 km</option>
                              <option value={150000}>Hasta 150.000 km</option>
                              <option value={200000}>Hasta 200.000 km</option>
                            </select>
                          </div>
                        </div>

                        <div className="filter-footer">
                          <div role="status" aria-live="polite" className="tabular">
                            Mostrando <strong>{filteredVehicles.length}</strong> de{' '}
                            {vehicles.length} unidades ({activeAvailableCount} listas para transferir)
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                            <label className="toggle-check" htmlFor="filter-hide-sold">
                              <input
                                id="filter-hide-sold"
                                type="checkbox"
                                className="fallback-check"
                                tabIndex={filtersOpen ? undefined : -1}
                                checked={filters.hideSold}
                                onChange={(e) =>
                                  setFilters((prev) => ({ ...prev, hideSold: e.target.checked }))
                                }
                              />
                              <span>Ocultar vendidos</span>
                            </label>

                            {hasActiveFilters && (
                              <button
                                type="button"
                                className="btn-text-reset"
                                tabIndex={filtersOpen ? undefined : -1}
                                onClick={() => setFilters(INITIAL_FILTERS)}
                              >
                                Limpiar filtros
                              </button>
                            )}

                            <button
                              type="button"
                              className="btn-text-reset"
                              tabIndex={filtersOpen ? undefined : -1}
                              onClick={() => setFiltersOpen(false)}
                            >
                              Ocultar filtros
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                </search>

                {filteredVehicles.length === 0 ? (
                  <div className="empty-state">
                    <h3 style={{ fontSize: '1.65rem', textTransform: 'uppercase', margin: 0 }}>
                      Ninguna unidad coincide con esos filtros
                    </h3>
                    <p style={{ color: 'var(--color-ink-secondary)', margin: 0 }}>
                      Probá ampliar el rango de kilometraje o año, o escribinos por WhatsApp para avisarte apenas ingrese lo que buscás.
                    </p>
                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => setFilters(INITIAL_FILTERS)}
                      >
                        Restablecer filtros
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="vehicle-grid">
                    {filteredVehicles.map((vehicle) => (
                      <VehicleCard
                        key={vehicle.id}
                        vehicle={vehicle}
                        config={config}
                        onSelect={setSelectedVehicle}
                      />
                    ))}
                  </div>
                )}
              </div>
            </section>

            <ShowroomMap config={config} />
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <PalamediEmblem size={38} />
            <div>
              <strong style={{ color: 'var(--color-white)' }}>Palamedi Automotores</strong> ·{' '}
              <span>
                {config.address}, {config.city}
              </span>
              <div style={{ fontSize: '0.82rem', color: 'var(--color-ink-muted)' }}>
                WhatsApp: {config.whatsappDisplayPrimary} · Tel: {config.landlineDisplay} · {config.servicesSummary}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <a
              href={config.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <InstagramIcon size={16} />
              {config.instagramHandle}
            </a>
            <a
              href="#sucursal"
              onClick={() => {
                if (isAdminView) toggleView(false);
              }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <MapPinIcon size={16} />
              {config.address}
            </a>
          </div>
        </div>
      </footer>

      <VehicleModal
        vehicle={selectedVehicle}
        config={config}
        onClose={() => setSelectedVehicle(null)}
      />

      {toastMessage && (
        <div role="status" aria-live="polite" className="toast-banner">
          {toastMessage}
        </div>
      )}
    </>
  );
}
export default App;
