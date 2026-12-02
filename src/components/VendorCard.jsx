
function VendorCard({ vendor }) {
  return (
    <div className="vendor-card">
      <img
        src={vendor.image}
        alt={vendor.name}
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />

      <div className="vendor-info">
        <span className="category">
          {vendor.category}
        </span>

        <h3>{vendor.name}</h3>

        <p>{vendor.description}</p>

        <p>📍 {vendor.location}</p>

        <p>💰 {vendor.price}</p>

        <p>🛵 {vendor.delivery}</p>

        {vendor.whatsapp ? (
          <a
            className="whatsapp-button"
            href={`https://wa.me/${vendor.whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            Pesan via WhatsApp
          </a>
        ) : (
          <p className="contact-empty">
            Kontak belum tersedia
          </p>
        )}
      </div>
    </div>
  );
}

export default VendorCard;
