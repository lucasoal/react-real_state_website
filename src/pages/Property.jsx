import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PROPERTY_ICONS } from '../components/propertyIcons';

const withBase = (path) =>
  !path || path.startsWith('http')
    ? path
    : `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export default function Property() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(null);
  const [activeTab, setActiveTab] = useState('info');

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}properties.json`)
      .then(res => res.json())
      .then(data => {
        const found = data.find(p => p.id === id) || data[0];
        setProperty(found);
      });
  }, [id]);

  if (!property) return <div style={{ padding: '100px', textAlign: 'center' }}>Carregando...</div>;

  const titleParts = property.title.split(' ');
  const buildingFeaturesList = property.diferenciaiscondominio
    ? property.diferenciaiscondominio.split(',').map(s => s.trim()).filter(Boolean)
    : property.buildingFeatures;

  const imagesList = Array.isArray(property.images) && property.images.length > 0
    ? property.images
    : [property.image];
  const displayedImages = imagesList.slice(0, 3);
  const remainingCount = imagesList.length - 3;

  const plantaImages = imagesList
    .filter(img => img.toLowerCase().includes('planta'))
    .sort((a, b) => a.localeCompare(b));

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev + 1) % imagesList.length);
  };

  const handlePrev = () => {
    setActiveImageIndex((prev) => (prev - 1 + imagesList.length) % imagesList.length);
  };

  return (
    <main>
      <section className="property-hero">
        <p className="crumbs"><Link to="/">IMOB</Link> · <Link to="/listings">Portfólio</Link> · {property.city}</p>
        <h1>
          {titleParts[0]} <span className="italic">{titleParts.slice(1).join(' ')}</span>
        </h1>
        <p className="loc">{property.company} • {property.name} <br /> {property.location}</p>

        <div className="price-row">
          <span className="price">
            {PROPERTY_ICONS.price}
            {property.price}
          </span>
          <div className="specs-pill">
            {property.suites !== "" && property.suites != null && (
              <span>
                {PROPERTY_ICONS.suites}
                {property.suites}
              </span>
            )}
            {property.bathrooms !== "" && property.bathrooms != null && (
              <span>
                {PROPERTY_ICONS.bathrooms}
                {property.bathrooms}
              </span>
            )}
            {property.area !== "" && property.area != null && (
              <span>
                {PROPERTY_ICONS.area}
                {property.area}m²
              </span>
            )}
            {property.landArea !== "" && property.landArea != null && (
              <span>
                {PROPERTY_ICONS.landArea}
                {property.landArea}m²
              </span>
            )}
            {property.garage !== "" && property.garage != null && (
              <span>
                {PROPERTY_ICONS.garage}
                {property.garage}
              </span>
            )}
            {property.floor !== "" && property.floor != null && (
              <span>
                {PROPERTY_ICONS.floor}
                {property.floor}º
              </span>
            )}
            {property.year && (
              <span>
                {PROPERTY_ICONS.year}
                {property.year}
              </span>
            )}
          </div>
        </div>
      </section>

      <div className="property-gallery" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', padding: '0 5% 40px' }}>
        {displayedImages.map((imgUrl, index) => {
          const isLast = index === 2 && remainingCount > 0;
          return (
            <div
              key={index}
              onClick={() => setActiveImageIndex(index)}
              style={{ width: '100%', height: '220px', overflow: 'hidden', borderRadius: '8px', position: 'relative', cursor: 'pointer' }}
            >
              <img
                src={withBase(imgUrl)}
                alt={`${property.title} - Foto ${index + 1}`}
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: isLast ? 'brightness(50%)' : 'none' }}
              />
              {isLast && (
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '18px', fontWeight: 'bold', background: '#1A213969' }}>
                  +{remainingCount} imagens
                </div>
              )}
            </div>
          );
        })}
      </div>

      {activeImageIndex !== null && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.95)', zIndex: 1000, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '30px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff' }}>
            <span>{activeImageIndex + 1} / {imagesList.length}</span>
            <button
              onClick={() => setActiveImageIndex(null)}
              style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '28px', cursor: 'pointer' }}
            >
              ✕
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', flex: 1, maxHeight: '65vh' }}>
            <button
              onClick={handlePrev}
              style={{ position: 'absolute', left: '20px', zIndex: 10, background: 'rgba(0,0,0,0.5)', border: 'none', color: '#fff', fontSize: '24px', padding: '12px 16px', cursor: 'pointer', borderRadius: '50%' }}
            >
              ❮
            </button>
            <img
              src={withBase(imagesList[activeImageIndex])}
              alt="Imagem ampliada do imóvel"
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
              style={{ maxWidth: '80%', maxHeight: '100%', objectFit: 'contain', borderRadius: '4px' }}
            />
            <button
              onClick={handleNext}
              style={{ position: 'absolute', right: '20px', zIndex: 10, background: 'rgba(0,0,0,0.5)', border: 'none', color: '#fff', fontSize: '24px', padding: '12px 16px', cursor: 'pointer', borderRadius: '50%' }}
            >
              ❯
            </button>
          </div>

          <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '10px', justifyContent: 'center' }}>
            {imagesList.map((imgUrl, thumbIdx) => (
              <img
                key={thumbIdx}
                src={withBase(imgUrl)}
                onClick={() => setActiveImageIndex(thumbIdx)}
                alt={`Miniatura ${thumbIdx + 1}`}
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
                style={{ width: '70px', height: '50px', objectFit: 'cover', borderRadius: '4px', cursor: 'pointer', opacity: activeImageIndex === thumbIdx ? 1 : 0.5, border: activeImageIndex === thumbIdx ? '2px solid var(--brass)' : 'none' }}
              />
            ))}
          </div>
        </div>
      )}

      <section className="property-body">
        <div className="property-info">

          <div className="property-tabs" style={{ display: 'flex', gap: '12px', borderBottom: '1px solid var(--line)', marginBottom: '40px', overflowX: 'auto', paddingBottom: '8px' }}>
            <button
              onClick={() => setActiveTab('info')}
              className={`btn-tab ${activeTab === 'info' ? 'active' : ''}`}
            >
              Visão Geral
            </button>
            {plantaImages.length > 0 && (
              <button
                onClick={() => setActiveTab('plantas')}
                className={`btn-tab ${activeTab === 'plantas' ? 'active' : ''}`}
              >
                Plantas ({plantaImages.length})
              </button>
            )}
            {((property.features && property.features.length > 0) || (buildingFeaturesList && buildingFeaturesList.length > 0)) && (
              <button
                onClick={() => setActiveTab('caracteristicas')}
                className={`btn-tab ${activeTab === 'caracteristicas' ? 'active' : ''}`}
              >
                Características & Diferenciais
              </button>
            )}
            {(property.mapEmbedUrl || property.urlcondominiovideo) && (
              <button
                onClick={() => setActiveTab('localizacao')}
                className={`btn-tab ${activeTab === 'localizacao' ? 'active' : ''}`}
              >
                Vídeo & Localização
              </button>
            )}
          </div>

          {activeTab === 'info' && (
            <div className="tab-pane animate-fade">
              {property.important && property.important !== "" && (
                <p style={{ fontStyle: 'italic', color: 'var(--brass)', marginTop: '0px', marginBottom: '24px' }}>{property.important}</p>
              )}

              {property.info && property.info !== "" && (
                <>
                  <h2>Informações Adicionais</h2>
                  <p style={{ whiteSpace: 'pre-line' }}>{property.info}</p>
                </>
              )}
            </div>
          )}

          {activeTab === 'plantas' && plantaImages.length > 0 && (
            <div className="tab-pane animate-fade">
              <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>
                {plantaImages.length > 1 ? 'Plantas do Imóvel' : 'Planta do Imóvel'}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                {plantaImages.map((plantaUrl, idx) => {
                  const globalIndex = imagesList.indexOf(plantaUrl);
                  return (
                    <div
                      key={idx}
                      onClick={() => globalIndex !== -1 && setActiveImageIndex(globalIndex)}
                      style={{ width: '100%', height: '260px', overflow: 'hidden', borderRadius: '8px', position: 'relative', cursor: 'pointer', background: 'var(--surface)', border: '1px solid var(--line-soft)' }}
                    >
                      <img
                        src={withBase(plantaUrl)}
                        alt={`Planta ${idx + 1}`}
                        onContextMenu={(e) => e.preventDefault()}
                        onDragStart={(e) => e.preventDefault()}
                        style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', padding: '12px' }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'caracteristicas' && (
            <div className="tab-pane animate-fade">
              {property.features && property.features.length > 0 && (
                <>
                  <h2 style={{ marginBottom: '16px' }}>Características</h2>
                  <ul className="features-list">
                    {property.features.map((f, index) => (
                      <li key={index}>{f}</li>
                    ))}
                  </ul>
                </>
              )}

              {buildingFeaturesList && buildingFeaturesList.length > 0 && (
                <div style={{ marginTop: property.features?.length ? '48px' : '0' }}>
                  <h2 style={{ marginBottom: '16px' }}>Diferenciais do Condomínio</h2>
                  <p style={{ marginTop: '8px', marginBottom: '24px' }}>
                    <a
                      href={property.urlcondominio}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--brass)', textDecoration: 'underline', fontStyle: 'italic' }}
                    >
                      {property.company} • {property.name}
                    </a>
                  </p>
                  <ul className="features-list">
                    {buildingFeaturesList.map((bf, index) => (
                      <li key={index}>{bf}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {activeTab === 'localizacao' && (
            <div className="tab-pane animate-fade">
              {property.urlcondominiovideo && property.urlcondominiovideo !== "" && (
                <div className="property-video" style={{ marginBottom: '48px' }}>
                  <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Vídeo de Apresentação</h2>
                  <div style={{ position: 'relative', width: '100%', maxWidth: '720px', aspectRatio: '16/9', borderRadius: '8px', overflow: 'hidden', background: '#000' }}>
                    <iframe
                      src={property.urlcondominiovideo.includes('watch?v=')
                        ? property.urlcondominiovideo.replace('watch?v=', 'embed/')
                        : property.urlcondominiovideo}
                      width="100%"
                      height="100%"
                      style={{ position: 'absolute', top: 0, left: 0, border: 0 }}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      title="Vídeo de apresentação do imóvel"
                    ></iframe>
                  </div>
                </div>
              )}

              {property.mapEmbedUrl && property.mapEmbedUrl !== "" && (
                <div className="property-map">
                  <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Localização</h2>
                  <div className="map-container" style={{ borderRadius: '8px', overflow: 'hidden' }}>
                    <iframe
                      src={property.mapEmbedUrl}
                      width="100%"
                      height="400"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Localização do imóvel"
                    ></iframe>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </section>

      <section className="closing">
        <span className="eyebrow">Outras opções</span>
        <h2>Encontre outros imóveis que <span className="italic">combinam</span> com você</h2>
        <Link className="btn btn-brass" to="/listings">Voltar ao portfólio</Link>
      </section>
    </main>
  );
}