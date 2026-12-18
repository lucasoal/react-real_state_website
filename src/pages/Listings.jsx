import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';

export default function Listings() {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);

  const [region, setRegion] = useState('Todas');
  const [type, setType] = useState('Todos');
  const [bedrooms, setBedrooms] = useState('Todos');
  const [garage, setGarage] = useState('Todos');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('Newest');

  const [regions, setRegions] = useState([]);
  const [types, setTypes] = useState([]);
  const [bedOptions, setBedOptions] = useState([]);
  const [garageOptions, setGarageOptions] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}properties.json`)
      .then(res => res.json())
      .then(data => {
        setProperties(data);
        setFilteredProperties(data);

        const uniqueRegions = [...new Set(data.map(p => p.city).filter(Boolean))].sort((a, b) => a.localeCompare(b));
        setRegions(uniqueRegions);

        const uniqueTypes = [...new Set(data.map(p => p.type).filter(Boolean))].sort((a, b) => a.localeCompare(b));
        setTypes(uniqueTypes);

        const uniqueBeds = [...new Set(data.map(p => p.suites).filter(val => val !== "" && val != null))].sort((a, b) => a - b);
        setBedOptions(uniqueBeds);

        const uniqueGarage = [...new Set(data.map(p => p.garage).filter(val => val !== "" && val != null))].sort((a, b) => a - b);
        setGarageOptions(uniqueGarage);
      })
      .catch(err => console.error("Erro ao carregar imóveis:", err));
  }, []);

  const handleFilter = (e) => {
    if (e) e.preventDefault();

    let result = [...properties];

    if (region !== 'Todas') {
      result = result.filter(p => p.city === region || p.uf === region);
    }

    if (type !== 'Todos') {
      result = result.filter(p => p.type === type);
    }

    if (bedrooms !== 'Todos') {
      const minBeds = parseInt(bedrooms);
      result = result.filter(p => Number(p.suites) >= minBeds);
    }

    if (garage !== 'Todos') {
      const minGarage = parseInt(garage);
      result = result.filter(p => Number(p.garage) >= minGarage);
    }

    if (search.trim() !== '') {
      const term = search.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(term) ||
        p.city.toLowerCase().includes(term) ||
        (p.subtype && p.subtype.toLowerCase().includes(term)) ||
        (p.diferenciaiscondominio && p.diferenciaiscondominio.toLowerCase().includes(term))
      );
    }

    if (sortBy === 'Price ↑') {
      result.sort((a, b) => {
        if (a.price.includes('Sob Consulta') || a.price.includes('Não disponível')) return 1;
        if (b.price.includes('Sob Consulta') || b.price.includes('Não disponível')) return -1;
        return 0;
      });
    }

    setFilteredProperties(result);
  };

  const handleClearFilters = () => {
    setRegion('Todas');
    setType('Todos');
    setBedrooms('Todos');
    setGarage('Todos');
    setSearch('');
    setSortBy('Newest');
    setFilteredProperties(properties);
  };

  return (
    <main>
      <section className="page-title">
        <p className="crumbs"><Link to="/">IMOB</Link> · Portfólio</p>
        <h1><span className="italic">Imóveis</span></h1>
      </section>

      <form
        className="filters-bar"
        onSubmit={handleFilter}
        style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'flex-end' }}
      >
        <div className="form-field" style={{ flex: '1 1 200px' }}>
          <label htmlFor="f-loc">Região / Cidade</label>
          <select id="f-loc" value={region} onChange={e => setRegion(e.target.value)}>
            <option>Todas</option>
            {regions.map((reg, index) => (
              <option key={index} value={reg}>{reg}</option>
            ))}
          </select>
        </div>

        {types.length > 0 && (
          <div className="form-field" style={{ flex: '1 1 160px' }}>
            <label htmlFor="f-type">Tipo</label>
            <select id="f-type" value={type} onChange={e => setType(e.target.value)}>
              <option>Todos</option>
              {types.map((t, index) => (
                <option key={index} value={t}>{t}</option>
              ))}
            </select>
          </div>
        )}

        <div className="form-field" style={{ flex: '1 1 120px' }}>
          <label htmlFor="f-beds">Suítes</label>
          <select id="f-beds" value={bedrooms} onChange={e => setBedrooms(e.target.value)}>
            <option>Todos</option>
            {bedOptions.map((b, index) => (
              <option key={index} value={b}>{b}+</option>
            ))}
          </select>
        </div>

        <div className="form-field" style={{ flex: '1 1 120px' }}>
          <label htmlFor="f-garage">Garagem</label>
          <select id="f-garage" value={garage} onChange={e => setGarage(e.target.value)}>
            <option>Todos</option>
            {garageOptions.map((g, index) => (
              <option key={index} value={g}>{g}+</option>
            ))}
          </select>
        </div>

        <div className="form-field" style={{ flex: '2 1 220px' }}>
          <label htmlFor="f-search">Palavra-chave</label>
          <input
            type="search"
            id="f-search"
            placeholder="piscina, coworking, spa..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', width: '100%', maxWidth: 'auto' }}>
          <button type="submit" className="btn btn-solid" style={{ flex: 1, minWidth: '100px', height: '42px' }}>Aplicar</button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={handleClearFilters}
          >
            Limpar
          </button>
        </div>
      </form>

      <div className="listings-grid">
        {filteredProperties.length === 0 ? (
          <p style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>
            Nenhum imóvel encontrado com os filtros selecionados.
          </p>
        ) : (
          filteredProperties.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))
        )}
      </div>
    </main>
  );
}