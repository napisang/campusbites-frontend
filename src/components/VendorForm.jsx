
import { useState } from "react";

function VendorForm({ onAdd }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Makanan Berat");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [delivery, setDelivery] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newVendor = {
      id: Date.now(),
      name: name,
      category: category,
      location: location,
      price: price,
      delivery: delivery,
      whatsapp: whatsapp.replace(/^0/, "62"),
      description: description,
      image: "/images/default.jpg"
    };

    onAdd(newVendor);

    setName("");
    setCategory("Makanan Berat");
    setLocation("");
    setPrice("");
    setDelivery("");
    setWhatsapp("");
    setDescription("");

    alert("Rekomendasi berhasil ditambahkan!");
  }

  return (
    <section id="tambah" className="form-container">
      <h2>Punya rekomendasi tempat makan?</h2>

      <p>
        Yuk, bantu teman-teman mahasiswa menemukan
        tempat makan yang menyediakan delivery.
      </p>

      <form onSubmit={handleSubmit}>
        <label>Nama Tempat Makan</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Kategori</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Makanan Berat</option>
          <option>Jajanan</option>
          <option>Minuman</option>
          <option>Dessert</option>
        </select>

        <label>Lokasi</label>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Contoh: Sukabirus"
          required
        />

        <label>Kisaran Harga</label>
        <input
          type="text"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Rp10.000 - Rp20.000"
          required
        />

        <label>Informasi Delivery</label>
        <input
          type="text"
          value={delivery}
          onChange={(e) => setDelivery(e.target.value)}
          placeholder="Contoh: Free delivery Sukapura"
          required
        />

        <label>Nomor WhatsApp Bisnis</label>
        <input
          type="tel"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          placeholder="08xxxxxxxxxx"
          pattern="(08|628)[0-9]{7,12}"
          required
        />

        <label>Deskripsi Makanan</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button type="submit">
          Kirim Rekomendasi
        </button>
      </form>
    </section>
  );
}

export default VendorForm;
