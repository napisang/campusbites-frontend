
import VendorCard from "./VendorCard";

function VendorList({ vendors }) {
  return (
    <section id="penjual">

      {vendors.length === 0 ? (
        <p className="empty">
          Belum ada data tempat makan
        </p>
      ) : (
        <div className="vendor-list">
          {vendors.map((vendor) => (
            <VendorCard
              key={vendor.id}
              vendor={vendor}
            />
          ))}
        </div>
      )}

    </section>
  );
}

export default VendorList;
