import { useEffect, useMemo, useState } from 'react';
import CountryDetails from './components/CountryDetails';

import {
  Globe2,
  Search,
  SlidersHorizontal,
  Users,
  MapPin,
  Heart,
  RefreshCw,
  Moon,
  Sun
} from 'lucide-react';

const numberFormat = new Intl.NumberFormat('en-US');

const populationRanges = {
  all: {
    label: 'All populations',
    min: 0,
    max: Infinity
  },
  under1m: {
    label: 'Under 1 million',
    min: 0,
    max: 1000000
  },
  '1m-10m': {
    label: '1M - 10M',
    min: 1000000,
    max: 10000000
  },
  '10m-100m': {
    label: '10M - 100M',
    min: 10000000,
    max: 100000000
  },
  above100m: {
    label: 'Above 100 million',
    min: 100000000,
    max: Infinity
  }
};

export default function App() {
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);

  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState('all');
  const [region, setRegion] = useState('All regions');
  const [populationFilter, setPopulationFilter] = useState('all');
  const [sort, setSort] = useState('name');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [favorites, setFavorites] = useState([]);
  const [favoritesLoading, setFavoritesLoading] = useState(true);
  const [favoritesError, setFavoritesError] = useState('');
  const [showFavorites, setShowFavorites] = useState(false);

  const [dark, setDark] = useState(true);

  // LOAD COUNTRIES
  async function loadCountries() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/countries');

      if (!response.ok) {
        throw new Error(
          'Country data could not be loaded. Please try again.'
        );
      }

      const data = await response.json();

      setCountries(
        Array.isArray(data.countries)
          ? data.countries
          : []
      );
    } catch (err) {
      setError(
        err.message ||
          'Something went wrong while loading countries.'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCountries();
  }, []);

  // LOAD FAVORITES
  useEffect(() => {
    async function loadFavorites() {
      try {
        const response = await fetch('/api/favorites');

        if (!response.ok) {
          throw new Error('Unable to load favorites');
        }

        const data = await response.json();

        setFavorites(
          Array.isArray(data.favorites)
            ? data.favorites.map(
                (favorite) => favorite.countryCode
              )
            : []
        );
      } catch (err) {
        setFavoritesError(err.message);
      } finally {
        setFavoritesLoading(false);
      }
    }

    loadFavorites();
  }, []);

  // REGIONS
  const regions = useMemo(() => {
    return [
      'All regions',
      ...new Set(
        countries
          .map((country) => country.region)
          .filter(Boolean)
          .sort()
      )
    ];
  }, [countries]);

  // FILTER COUNTRIES
  const visibleCountries = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const selectedRange = populationRanges[populationFilter];

    return countries
      .filter((country) => {
        if (!normalizedQuery) return true;

        let searchableFields = [];

        if (searchType === 'name') {
          searchableFields = [country.name];
        } else if (searchType === 'capital') {
          searchableFields = [country.capital];
        } else {
          searchableFields = [
            country.name,
            country.capital,
            country.region,
            country.subregion
          ];
        }

        return searchableFields.some((value) =>
          String(value ?? '')
            .toLowerCase()
            .includes(normalizedQuery)
        );
      })
      .filter((country) => {
        return (
          region === 'All regions' ||
          country.region === region
        );
      })
      .filter((country) => {
        if (populationFilter === 'all') return true;

        if (
          country.population == null ||
          country.population === ''
        ) {
          return false;
        }

        const population = Number(country.population);

        return (
          Number.isFinite(population) &&
          population >= selectedRange.min &&
          population < selectedRange.max
        );
      })
      .filter((country) => {
        return (
          !showFavorites ||
          favorites.includes(country.code)
        );
      })
      .sort((a, b) => {
        if (sort === 'population') {
          return (
            Number(b.population || 0) -
            Number(a.population || 0)
          );
        }

        if (sort === 'area') {
          return (
            Number(b.area || 0) -
            Number(a.area || 0)
          );
        }

        return String(a.name ?? '').localeCompare(
          String(b.name ?? '')
        );
      });
  }, [
    countries,
    query,
    searchType,
    region,
    populationFilter,
    sort,
    showFavorites,
    favorites
  ]);

  // TOGGLE FAVORITES
  async function toggleFavorite(country) {
    const code = country.code;
    const isFavorite = favorites.includes(code);

    setFavoritesError('');

    try {
      const url = isFavorite
        ? '/api/favorites/' + encodeURIComponent(code)
        : '/api/favorites';

      const options = {
        method: isFavorite ? 'DELETE' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      };

      if (!isFavorite) {
        options.body = JSON.stringify({
          countryCode: code,
          countryName: country.name,
          flag: country.flag || '',
          region: country.region || '',
          capital: country.capital || ''
        });
      }

      const response = await fetch(url, options);

      if (!response.ok) {
        throw new Error('Unable to update favorites');
      }

      setFavorites((current) =>
        isFavorite
          ? current.filter((item) => item !== code)
          : [...current, code]
      );
    } catch (err) {
      setFavoritesError(
        err.message || 'Unable to update favorites'
      );
    }
  }

  // RESET FILTERS
  function resetFilters() {
    setQuery('');
    setSearchType('all');
    setRegion('All regions');
    setPopulationFilter('all');
    setSort('name');
    setShowFavorites(false);
  }

  const hasActiveFilters =
    query.trim() !== '' ||
    searchType !== 'all' ||
    region !== 'All regions' ||
    populationFilter !== 'all' ||
    sort !== 'name' ||
    showFavorites;

  return (
    <div className={dark ? 'app dark' : 'app light'}>

      {/* HEADER */}
      <header className="topbar">
        <a
          className="brand"
          href="#"
          aria-label="World Explorer home"
        >
          <span className="brand-icon">
            <Globe2 size={22} />
          </span>

          <span>
            World
            <span className="brand-accent">
              Explorer
            </span>
          </span>
        </a>

        <div className="top-actions">
          <button
            type="button"
            className="icon-button"
            onClick={() =>
              setDark((value) => !value)
            }
            aria-label={
              dark
                ? 'Switch to light mode'
                : 'Switch to dark mode'
            }
          >
            {dark ? (
              <Sun size={18} />
            ) : (
              <Moon size={18} />
            )}
          </button>

          <button
            type="button"
            className={
              'favorites-toggle' +
              (showFavorites ? ' active' : '')
            }
            onClick={() =>
              setShowFavorites((value) => !value)
            }
          >
            <Heart size={16} />
            Favorites
            <span>{favorites.length}</span>
          </button>
        </div>
      </header>

      <main className="main-content">
        {selectedCountry ? (
          <CountryDetails
            country={selectedCountry}
            onBack={() => setSelectedCountry(null)}
          />
        ) : (
          <>

            {/* HERO */}
            <section className="hero">
              <div className="hero-copy">
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  YOUR WINDOW TO THE WORLD
                </p>

                <h1>
                  Discover the world,
                  <br />
                  <span>one country at a time.</span>
                </h1>

                <p className="hero-description">
                  Explore countries, uncover fascinating facts,
                  and find your next destination.
                </p>
              </div>

              <div className="hero-stat">
                <Globe2 size={22} />

                <div>
                  <strong>
                    {countries.length || '—'}
                  </strong>
                  <span>countries to explore</span>
                </div>
              </div>
            </section>

            {/* SEARCH AND FILTERS */}
            <section
              className="toolbar"
              aria-label="Search and filter countries"
            >

              <label className="search-box">
                <Search size={19} />

                <span className="sr-only">
                  Search countries
                </span>

                <input
                  value={query}
                  onChange={(event) =>
                    setQuery(event.target.value)
                  }
                  placeholder="Search countries..."
                />
              </label>

              <label className="select-box">
                <span className="sr-only">
                  Search by
                </span>

                <select
                  value={searchType}
                  onChange={(event) =>
                    setSearchType(event.target.value)
                  }
                >
                  <option value="all">
                    Search: All Fields
                  </option>
                  <option value="name">
                    Country Name
                  </option>
                  <option value="capital">
                    Capital City
                  </option>
                </select>
              </label>

              <label className="select-box">
                <SlidersHorizontal size={17} />

                <span className="sr-only">
                  Filter by region
                </span>

                <select
                  value={region}
                  onChange={(event) =>
                    setRegion(event.target.value)
                  }
                >
                  {regions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="select-box">
                <Users size={17} />

                <span className="sr-only">
                  Filter by population
                </span>

                <select
                  value={populationFilter}
                  onChange={(event) =>
                    setPopulationFilter(event.target.value)
                  }
                >
                  {Object.entries(populationRanges).map(
                    ([value, range]) => (
                      <option key={value} value={value}>
                        {range.label}
                      </option>
                    )
                  )}
                </select>
              </label>

              <label className="select-box">
                <span className="sr-only">
                  Sort countries
                </span>

                <select
                  value={sort}
                  onChange={(event) =>
                    setSort(event.target.value)
                  }
                >
                  <option value="name">
                    Sort: A–Z
                  </option>
                  <option value="population">
                    Largest population
                  </option>
                  <option value="area">
                    Largest area
                  </option>
                </select>
              </label>

              <button
                type="button"
                className="secondary-button"
                onClick={resetFilters}
                disabled={!hasActiveFilters}
              >
                <RefreshCw size={16} />
                Reset Filters
              </button>
            </section>

            {/* RESULTS */}
            <div className="results-row">
              <p>
                {showFavorites
                  ? 'Your favorite countries'
                  : 'Explore countries'}

                <span>
                  {' '}
                  ({visibleCountries.length} results)
                </span>
              </p>

              <span className="live-label">
                <span />
                LIVE COUNTRY DATA
              </span>
            </div>

            {/* FAVORITES LOADING */}
            {favoritesLoading && (
              <div
                className="state-panel"
                role="status"
              >
                <p>
                  Loading your favorite countries...
                </p>
              </div>
            )}

            {/* FAVORITES ERROR */}
            {favoritesError && (
              <div
                className="state-panel error-panel"
                role="alert"
              >
                <h2>
                  Unable to update favorites
                </h2>
                <p>{favoritesError}</p>
              </div>
            )}

            {/* LOADING */}
            {loading && (
              <div className="state-panel">
                <div className="spinner" />
                <h2>Mapping the world...</h2>
                <p>
                  Fetching country information for you.
                </p>
              </div>
            )}

            {/* ERROR */}
            {!loading && error && (
              <div className="state-panel error-panel">
                <h2>
                  We couldn't load the countries
                </h2>

                <p>{error}</p>

                <button
                  type="button"
                  className="primary-button"
                  onClick={loadCountries}
                >
                  <RefreshCw size={16} />
                  Try again
                </button>
              </div>
            )}

            {/* NO RESULTS */}
            {!loading &&
              !error &&
              visibleCountries.length === 0 && (
                <div className="state-panel">
                  <h2>No countries found</h2>

                  <p>
                    {showFavorites
                      ? 'No favorite countries match your filters.'
                      : 'Try another search or reset your filters.'}
                  </p>

                  <button
                    type="button"
                    className="secondary-button"
                    onClick={resetFilters}
                  >
                    <RefreshCw size={16} />
                    Clear filters
                  </button>
                </div>
              )}

            {/* COUNTRY CARDS */}
            {!loading &&
              !error &&
              visibleCountries.length > 0 && (
                <section
                  className="country-grid"
                  aria-label="Country results"
                >
                  {visibleCountries.map((country) => {
                    const isFavorite =
                      favorites.includes(country.code);

                    const isIndia =
                      country.code === 'IN' ||
                      country.code === 'IND';

                    return (
                      <article
                        className="country-card"
                        key={country.code}
                      >

                        {/* ORIGINAL FLAG */}
                        <div className="flag-wrap">
                          <img
                            src={country.flag}
                            alt={
                              country.flagAlt ||
                              'Flag of ' + country.name
                            }
                            loading="lazy"
                          />

                          <span className="region-badge">
                            {country.region || 'Other'}
                          </span>

                          <button
                            type="button"
                            className={
                              'favorite-button' +
                              (isFavorite ? ' selected' : '')
                            }
                            onClick={() =>
                              toggleFavorite(country)
                            }
                            disabled={favoritesLoading}
                            aria-label={
                              (isFavorite ? 'Remove ' : 'Add ') +
                              country.name +
                              (isFavorite
                                ? ' from favorites'
                                : ' to favorites')
                            }
                          >
                            <Heart
                              size={17}
                              fill={
                                isFavorite
                                  ? 'currentColor'
                                  : 'none'
                              }
                            />
                          </button>
                        </div>

                        <div className="country-info">
                          <h2>{country.name}</h2>

                          {/* INDIA MOTTO */}
                          {isIndia && (
                            <div
                              className="india-motto"
                              aria-label="Satyameva Jayate"
                            >
                              <strong lang="hi">
                                सत्यमेव जयते
                              </strong>
                            </div>
                          )}

                          <p className="capital">
                            <MapPin size={14} />
                            {country.capital || 'N/A'}
                          </p>

                          <div className="card-divider" />

                          <div className="fact-row">
                            <span>
                              <Users size={14} />
                              Population
                            </span>

                            <strong>
                              {numberFormat.format(
                                country.population || 0
                              )}
                            </strong>
                          </div>

                          <div className="fact-row">
                            <span>
                              <Globe2 size={14} />
                              Area
                            </span>

                            <strong>
                              {numberFormat.format(
                                Math.round(country.area || 0)
                              )}{' '}
                              km²
                            </strong>
                          </div>

                          <div className="card-footer">
                            <button
                              type="button"
                              className="secondary-button"
                              onClick={() => {
                                setSelectedCountry(country);

                                window.scrollTo({
                                  top: 0,
                                  behavior: 'smooth'
                                });
                              }}
                              style={{
                                width: '100%',
                                marginTop: '16px',
                                justifyContent: 'center'
                              }}
                            >
                              Explore Country →
                            </button>

                            <span>{country.code}</span>

                            <a
                              href={
                                country.mapUrl ||
                                'https://www.google.com/maps/search/?api=1&query=' +
                                  encodeURIComponent(country.name)
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              View on map ↗
                            </a>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </section>
              )}
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <Globe2 size={16} />
        <span>Made for curious minds.</span>
        <span className="footer-dot">•</span>
        <span>World Explorer</span>
      </footer>
    </div>
  );
}