import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PROPERTY_ICONS } from '../components/propertyIcons';

const withBase = (path) =>
    !path || path.startsWith('http')
        ? path
        : `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export default function PropertyCard({ property, autoSlide = true }) {
    const navigate = useNavigate();

    const images = property.images && property.images.length > 0
        ? property.images
        : [property.image];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [prevIndex, setPrevIndex] = useState(null);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const isUnavailable =
        !property.price ||
        property.price.includes('Não disponível') ||
        property.price.includes('Indisponível');

    useEffect(() => {
        if (!autoSlide || images.length <= 1) return;

        const interval = setInterval(() => {
            setPrevIndex(currentIndex);
            setIsTransitioning(false);

            setCurrentIndex((prev) => (prev + 1) % images.length);

            requestAnimationFrame(() => {
                setIsTransitioning(true);
            });

            setTimeout(() => {
                setPrevIndex(null);
                setIsTransitioning(false);
            }, 800);
        }, 4000);

        return () => clearInterval(interval);
    }, [autoSlide, images, currentIndex]);

    return (
        <article
            className="listing"
            onClick={() => {
                if (!isUnavailable) {
                    navigate(`/property/${property.id}`);
                }
            }}
            style={{ cursor: isUnavailable ? 'default' : 'pointer', opacity: isUnavailable ? 0.7 : 1 }}
        >
            <div
                className="listing-img"
                style={{
                    pointerEvents: 'none',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                <img
                    src={withBase(images[currentIndex])}
                    alt={property.title}
                    loading="lazy"
                    onContextMenu={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: isUnavailable ? 'grayscale(100%)' : 'none'
                    }}
                />

                {prevIndex !== null && (
                    <img
                        src={withBase(images[prevIndex])}
                        alt=""
                        onContextMenu={(e) => e.preventDefault()}
                        onDragStart={(e) => e.preventDefault()}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            opacity: isTransitioning ? 0 : 1,
                            transition: 'opacity 1s ease-in-out',
                            filter: isUnavailable ? 'grayscale(100%)' : 'none',
                            zIndex: 2
                        }}
                    />
                )}

                <span className={`listing-badge ${String(property.badge || property.type).toLowerCase() === 'novo' ? 'novo' : ''}`} style={{ zIndex: 3 }}>
                    {property.badge || property.type}
                </span>
            </div>
            <div className="listing-body">
                <p className="listing-loc">{property.city} - {property.uf}</p>
                <h3>{property.type} | {property.subtype && `${property.subtype}, `}{property.neighborhood} {property.code && ` (${property.code}) `}</h3>
                <p className="listing-loc">{property.company} • {property.name}</p>
                <div className="listing-specs">
                    {property.suites !== "" && property.suites != null && (
                        <span>
                            {PROPERTY_ICONS.suites}
                            {property.suites}
                        </span>
                    )}
                    {property.area !== "" && property.area != null && (
                        <span>
                            {PROPERTY_ICONS.area}
                            {property.area}m²
                        </span>
                    )}
                    {property.floor !== "" && property.floor != null && (
                        <span>
                            {PROPERTY_ICONS.floor}
                            {property.floor}º
                        </span>
                    )}
                    {property.garage !== "" && property.garage != null && (
                        <span>
                            {PROPERTY_ICONS.garage}
                            {property.garage}
                        </span>
                    )}
                </div>
                <div className="listing-foot">
                    <span className="listing-price">
                        {PROPERTY_ICONS.price}
                        {property.price}
                    </span>
                </div>
            </div>
        </article>
    );
}