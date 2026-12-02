
import { useState } from "react";
import Header from "./components/Header";
import VendorSummary from "./components/VendorSummary";
import VendorList from "./components/VendorList";
import VendorForm from "./components/VendorForm";
import "./App.css";

function App() {
 
const [vendors, setVendors] = useState([
  {
    id: 1,
    name: "Ka-Jima Streetfood",
    category: "Jajanan",
    location: "Sukapura",
    price: "Tanyakan harga",
    delivery: "Free delivery, cek area",
    whatsapp: "6281312869600",
    description: "Aneka pilihan makanan streetfood.",
    image: "/images/kajima.png"
  },
  {
    id: 2,
    name: "Soto Betawi Pak Odang",
    category: "Makanan Berat",
    location: "Sukabirus",
    price: "Tanyakan harga",
    delivery: "Hubungi penjual",
    whatsapp: "6282316603490",
    description: "Soto betawi dengan kuah gurih.",
    image: "/images/soto.png"
  },
  {
    id: 3,
    name: "MirukiWay",
    category: "Minuman",
    location: "Sukapura",
    price: "Mulai Rp5.000",
    delivery: "Tersedia delivery",
    whatsapp: "",
    description: "Minuman boba, es krim dan paket makanan.",
    image: "/images/miruki.png"
  },
  {
    id: 4,
    name: "Ayam Crisbar",
    category: "Makanan Berat",
    location: "Sukapura",
    price: "Tanyakan harga",
    delivery: "Delivery online",
    whatsapp: "",
    description: "Nasi ayam crispy dengan pilihan sambal.",
    image: "/images/crisbar.png"
  },
  {
    id: 5,
    name: "RM Sang Palito",
    category: "Makanan Berat",
    location: "Sukabirus",
    price: "Tanyakan harga",
    delivery: "Delivery online",
    whatsapp: "",
    description: "Nasi padang dengan berbagai pilihan lauk.",
    image: "/images/palito.png"
  },
  {
    id: 6,
    name: "Rumah Makan Podomoro",
    category: "Makanan Berat",
    location: "Sukapura",
    price: "Tanyakan harga",
    delivery: "Konfirmasi layanan delivery",
    whatsapp: "",
    description: "Nasi dengan aneka lauk dan sayuran.",
    image: "/images/podomoro.png"
  },
  {
    id: 7,
    name: "Chicken Katsu'Na",
    category: "Makanan Berat",
    location: "Pujasera Telkom",
    price: "Tanyakan harga",
    delivery: "Delivery online",
    whatsapp: "",
    description: "Chicken katsu dan aneka rice bowl.",
    image: "/images/katsu.png"
  },
  {
    id: 8,
    name: "Saip Kitchen",
    category: "Makanan Berat",
    location: "Sukapura",
    price: "Tanyakan harga",
    delivery: "Tersedia delivery",
    whatsapp: "",
    description: "Nasi ayam, nasi telur dan masakan rumahan.",
    image: "/images/saip.png"
  },
  {
    id: 9,
    name: "Warteg Ponggol",
    category: "Makanan Berat",
    location: "Sukapura",
    price: "Tanyakan harga",
    delivery: "Delivery online",
    whatsapp: "",
    description: "Aneka lauk dan sayur untuk makan sehari-hari.",
    image: "/images/ponggol.png"
  },
  {
    id: 10,
    name: "BMC Juice x Lamak",
    category: "Makanan Berat",
    location: "Sukapura",
    price: "Tanyakan harga",
    delivery: "Tersedia delivery",
    whatsapp: "",
    description: "Sate padang dan pilihan minuman jus.",
    image: "/images/lamak.png"
  }
]);


  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [showForm, setShowForm] = useState(false);

  function addVendor(newVendor) {
    setVendors([...vendors, newVendor]);
  }

  const filteredVendors = vendors.filter((vendor) => {
    const cocokNama =
      vendor.name.toLowerCase().includes(search.toLowerCase()) ||
      vendor.description.toLowerCase().includes(search.toLowerCase());

    const cocokKategori =
      category === "Semua" || vendor.category === category;

    return cocokNama && cocokKategori;
  });

  return (
    <div>
      <Header />

      <main className="container">

        <section id="beranda" className="hero">
          <div>
            <p className="hero-label">
              FOOD DELIVERY TEL-U
            </p>

            <h1>Lapar tapi mager keluar kos?</h1>

            <p>
              Temukan tempat makan yang menyediakan
              delivery di sekitar Telkom University
              Bandung.
            </p>

            <a href="#penjual" className="hero-button">
              Cari Makanan
            </a>
          </div>
        </section>

        <div className="search-container">
          <input
            type="text"
            placeholder="Cari tempat makan atau menu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter">
          {["Semua", "Makanan Berat", "Jajanan", "Minuman", "Dessert"].map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <VendorSummary total={filteredVendors.length} />

        <VendorList vendors={filteredVendors} />

        <section id="tambah" className="recommendation">
          <h2>Ada tempat makan favoritmu?</h2>

          <p>
            Bagikan rekomendasimu kepada mahasiswa lainnya.
          </p>

          <button onClick={() => setShowForm(!showForm)}>
            {showForm
              ? "Tutup Form"
              : "+ Rekomendasikan Tempat Makan"}
          </button>
        </section>

        {showForm && <VendorForm onAdd={addVendor} />}

      </main>

      <footer>
        <h3>CampusBites</h3>
        <p>Direktori makanan sekitar Telkom University Bandung.</p>
        <p>Dari mahasiswa, untuk mahasiswa.</p>
      </footer>
    </div>
  );
}

export default App;
