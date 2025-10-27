import { useState } from "react";
import "./GuidancePage.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Guidance() {
    const [count, setCount] = useState(0);

  return (
    <>
    <div className="guidance-container">
      <Header />
      <main className="guidance-main">
      {/* Title */}
      <h1 className="title">Guidance</h1>

      {/* Box Container */}
      <div className="guidance-box">
        <div className="card1">
          <h2 className="card-title">Cara Drop Off Limbah</h2>
          <ul>
            <li>Pilih Titik Drop Off Terdekat</li>
            <li>Lihat Jam Operasional</li>
            <li>Bawa Limbah ke Lokasi</li>
          </ul>
        </div>
        <div className="card2">
          <h2 className="card-title">Jenis Limbah yang Diterima</h2>
          <ul>
            <li>Kertas Bekas, Koran (20 ribu per kilogram)</li>
            <li>Botol Kaleng, Plastik, Beling (30 ribu per kilogram)</li>
            <li>Barang Elektronik (50 ribu per kilogram)</li>
          </ul>
        </div>
        <div className="card3">
          <h2 className="card-title">Layanan Penjemputan</h2>
          <ul>
            <li>Perusahaan Membuat Jadwal</li>
            <li>Tim BClean Datang Sesuai Jadwal</li>
            <li>Limbah Diangkut ke Pusat Penampungan</li>
          </ul>
        </div>
        <div className="card4">
          <h2 className="card-title">Cara Klaim Insentif</h2>
          <ul>
            <li>Setelah Melakukan Drop Off</li>
            <li>Admin akan Menentukan Jumlah Insentif dari Limbah</li>
            <li>Insentif akan Diberikan Secara Langsung</li>
          </ul>
        </div>
      </div>
      </main>
      <Footer />
    </div>
    </>
  )
}

export default Guidance;
