
import { useState, useEffect, useMemo  } from "react";
import Header from "./components/Header";
import VendorSummary from "./components/VendorSummary";
import VendorList from "./components/VendorList";
import VendorForm from "./components/VendorForm";
import { searchVendors, filterByCategory } from "./utils/vendorUtils";
import "./App.css";

function App() {
 

  
const [vendors, setVendors] = useState([]);

const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
  async function fetchVendors() {
    try {
      const response = await fetch(
        "http://localhost:3000/vendors"
      );

      if (!response.ok) {
        throw new Error("Gagal mengambil data");
      }

      const data = await response.json();

      setVendors(data);

    } catch (err) {
      console.error(err);
      setError("Data tempat makan gagal dimuat.");

    } finally {
      setLoading(false);
    }
  }

  fetchVendors();
}, []);




  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [showForm, setShowForm] = useState(false);

  
async function addVendor(newVendor) {
  try {
    const response = await fetch(
      "http://localhost:3000/vendors",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newVendor),
      }
    );

    if (!response.ok) {
      throw new Error("Gagal menambahkan tempat makan");
    }

    const savedVendor = await response.json();

    setVendors((prev) => [...prev, savedVendor]);
    setShowForm(false);

    alert("Tempat makan berhasil ditambahkan!");

  } catch (error) {
    console.error(error);
    alert("Gagal menyimpan data!");
  }
}


const filteredVendors = useMemo(() => {
  const searchedVendors = searchVendors(vendors, search);

  return filterByCategory(searchedVendors, category);
}, [vendors, search, category]);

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

        {loading ? (
  <p>Memuat data tempat makan...</p>
) : error ? (
  <p>{error}</p>
) : (
  <>
    <VendorSummary total={filteredVendors.length} />

    <VendorList vendors={filteredVendors} />
  </>
)}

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
