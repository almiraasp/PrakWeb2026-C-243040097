import { useState } from "react";
import "./App.css";
import ProjectCard from "./ProjectCard";

function App() {
  const [halaman, setHalaman] = useState("home");

  return (
    <div className="app">
      <header className="navbar">
        <h2>PRAKTIKUM WEB.</h2>
        <span>Semester 5</span>
      </header>

      <main className="container">
        {halaman === "home" && (
          <>
            <section className="welcome">
              <p>MY LEARNING SPACE</p>
              <h1>Learning Dashboard 👋</h1>
              <p>Dokumentasi latihan dan tugas Praktikum Web.</p>
            </section>

            <section className="pertemuan">
              <h2>Daftar Pertemuan</h2>

              <div className="meeting-card">
                <div>
                  <span className="status">Selesai</span>
                  <h3>Pertemuan 01</h3>
                  <p>Fondasi Pengembangan Frontend</p>
                </div>

                <div className="menu-pertemuan">
                  <button onClick={() => setHalaman("latihan")}>📘 Latihan Pertemuan 01</button>

                  <button onClick={() => setHalaman("tugas")}>📋 Tugas Pertemuan 01</button>
                </div>
              </div>

              <div className="meeting-card">
                <div>
                  <span className="status belum">Belum tersedia</span>
                  <h3>Pertemuan 02</h3>
                  <p>Materi pertemuan berikutnya</p>
                </div>
              </div>
            </section>
          </>
        )}

        {halaman === "latihan" && (
          <section className="detail-page">
            <button className="back-button" onClick={() => setHalaman("home")}>
              ← Kembali ke Dashboard
            </button>

            <h1>Latihan Pertemuan 01</h1>
            <p>Fondasi Pengembangan Frontend</p>

            <div className="meeting-card">
              <h3>Daftar Latihan</h3>
              <p>Latihan komponen React, props, dan materi praktikum lainnya.</p>
              {/* Tambahkan daftar latihan di sini */}
            </div>
          </section>
        )}

        {halaman === "tugas" && (
          <section className="detail-page">
            <button className="back-button" onClick={() => setHalaman("home")}>
              ← Kembali ke Dashboard
            </button>

            {/* Hero Section */}
            <section className="portofolio-hero">
              <p className="hero-label">MY PORTOFOLIO</p>
              <h1>Hello, I'm Almiraa!</h1>
              <h3>Informatics Engineering Student</h3>
              <p className="hero-description">Berikut merupakan beberapa proyek yang pernah saya kerjakan selama perkuliahan.</p>
            </section>

            {/* Project Section */}
            <section className="portofolio-projects">
              <div className="section-heading">
                <h2>My Projects</h2>
                <p>Explore my work and learning journey.</p>
              </div>

              <div className="project-list">
                {/* Project 1 */}
                <ProjectCard
                  nama="Pengembangan Aplikasi Berbasis Web"
                  deskripsi="2025 | Proyek Kuliah - Pemrograman Web. Mengembangkan website menggunakan HTML, CSS, dan PHP untuk mengelola informasi dan kebutuhan fungsional website."
                  teknologi={["PHP", "HTML", "CSS"]}
                  repository="https://github.com/almiraasp/pw2025_tubes_243040097"
                />

                {/* Project 2 */}
                <ProjectCard
                  nama="Perancangan dan Konfigurasi Jaringan"
                  deskripsi="2026 | Praktikum Kuliah - Infrastruktur Pendukung Aplikasi. Merancang topologi jaringan, melakukan konfigurasi perangkat, pengalamatan IP, serta pengujian konektivitas menggunakan Cisco Packet Tracer."
                  teknologi={["Cisco Packet Tracer", "IP Addressing", "Network Configuration"]}
                  repository="https://github.com/almiraasp/PrakWeb2026-C-243040097"
                />

                {/* Project 3 */}
                <ProjectCard
                  nama="Perancangan Sistem dan Prototype"
                  deskripsi="2026 | Proyek Kuliah - Sistem Berorientasi Objek. Mengidentifikasi kebutuhan pengguna, merancang alur sistem menggunakan UML, serta membuat prototipe antarmuka aplikasi."
                  teknologi={["Use Case Diagram", "UML", "Activity Diagram", "Figma"]}
                  repository="https://github.com/almiraasp/PrakWeb2026-C-243040097"
                />

                {/* Project 4 */}
                <ProjectCard
                  nama="Analisis Sistem Informasi"
                  deskripsi="2026 | Proyek Kuliah - Analisis Sistem. Menganalisis proses bisnis penjualan makanan dan mengidentifikasi kebutuhan sistem untuk merancang sistem informasi yang sesuai."
                  teknologi={["Business Process", "System Analysis", "System Design"]}
                  repository="https://github.com/almiraasp/PrakWeb2026-C-243040097"
                />

                {/* Project 5 */}
                <ProjectCard
                  nama="Pengembangan Aplikasi Koperasi Simpan Pinjam"
                  deskripsi="2026 | Proyek Kuliah - Pemrograman Berorientasi Objek. Mengembangkan aplikasi koperasi simpan pinjam menggunakan Java dengan antarmuka Java Swing dan basis data MySQL."
                  teknologi={["Java", "Java Swing", "MySQL"]}
                  repository="https://github.com/almiraasp/PrakWeb2026-C-243040097"
                />
              </div>
            </section>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
