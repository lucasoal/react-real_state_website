import { PROPERTY_ICONS } from './propertyIcons';

export default function ContactCard({ role, name, phone, phoneRaw, whatsappText }) {
    return (
        <div className="contact">
            <p className="city">{role}</p>
            <h2>{name}</h2>
            <p className="contact-phone">{phone}</p>
            <div className="contact-actions">
                <a
                    className="btn btn-brass"
                    href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(whatsappText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {PROPERTY_ICONS.whatsapp} WhatsApp
                </a>
                <a className="btn btn-brass" href={`tel:+${phoneRaw}`}>
                    {PROPERTY_ICONS.call_white} Ligar
                </a>
            </div>
        </div>
    );
}