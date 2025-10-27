import React from "react";
import "./ContentPage.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const ContentPage = () => {
  const baseVideos = [
    "https://www.youtube.com/embed/ts0DYCU5cM8",
    "https://www.youtube.com/embed/YGjRvts84QI",
    "https://www.youtube.com/embed/6jQ7y_qQYUA",
    "https://www.youtube.com/embed/BAU61b9HxdE",
    "https://www.youtube.com/embed/2fBwIgBozi0",
    "https://www.youtube.com/embed/y0OakCkAXCw",
    "https://www.youtube.com/embed/CGd3lgxReFE",
    "https://www.youtube.com/embed/LPKToHZ5fuI",
    "https://www.youtube.com/embed/9ZkQE8JIRZc",
    "https://www.youtube.com/embed/Sa5GUwV1BBY",
    "https://www.youtube.com/embed/xsmxGso6N-8",
    "https://www.youtube.com/embed/YcieMLXbtyU",
    "https://www.youtube.com/embed/r8HE21gI2E8",
    "https://www.youtube.com/embed/7O86SeLOEAQ",
    "https://www.youtube.com/embed/gCmmf9hL7R8",
    "https://www.youtube.com/embed/xpAnLXc_bIU",
  ];

  const videoLabels = [
    "5 Tips Daur Ulang Sampah di Rumah",
    "Animasi Daur Ulang Sampah Plastik | Makin Pinter | #pinterdimanaaja",
    "Daur Ulang untuk Anak | Daur Ulang Plastik, Kaca dan Kertas | Simbol Daur Ulang | Akademi Anak-Anak",
    "Animasi Gammawaste daur ulang sampah",
    "Kenapa Banyak Masyarakat Buang Sampah Ke Sungai? | Animasi Daur Ulang",
    "Samsi dan Kotak Daur Ulang",
    "Video Animasi Cara Pengelolaan Sampah, Sampahku Tanggung Jawabku",
    "Ayo Kelola Sampah! | Pengelolaan Sampah Metode 4R | Video Animasi Edukasi Anak | Ara dan Peri Daur",
    "VIDEO ANIMASI 3D DAUR ULANG SAMPAH PLASTIK",
    "Produk Dari Sampah Yang Jarang Diketahui Orang - Animasi Daur Ulang",
    "Lagu Sampah Organik & Nonorganik (Petualangan Glen & Bina Bersama Cican)",
    "TPS, TPS 3R, TPST, TPA : Bedanya Apa? | Animasi Daur Ulang",
    "Tempat Sampah Tertinggi di Dunia | Animasi Daur Ulang",
    "Seberapa Banyak Sampah di Indonesia | Animasi Daur Ulang",
    "#SampahkuTanggungJawabku - Belajar 3R (Reduce, Reuse, Recycle)",
    "Pentingnya Daur Ulang - Video Animasi Untuk Anak",
  ];

  const videos = Array.from({ length: 16 }, (_, index) => baseVideos[index % baseVideos.length]);
  const labels = Array.from({ length: 16 }, (_, index) => videoLabels[index % videoLabels.length]);

return (
  <div className="page-container content-layout">
    <Header />
    <main className="content-main">
      <h2>Video Edukasi Daur Ulang</h2>
      <div className="video-grid-4x4">
        {videos.map((src, index) => (
          <div key={index} className="video-box">
            <div className="video-frame-wrapper">
              <iframe
                src={src}
                title={`video-${index}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <p className="video-title">{labels[index]}</p>
          </div>
        ))}
      </div>
    </main>
    <Footer />
  </div>
);

};

export default ContentPage;
