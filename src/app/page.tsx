'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, Package, Truck, Shield, ChevronRight, Menu, X, Facebook, Instagram, Twitter } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <img src="/logo.png" alt="VELA KARYATAMA MANDIRI" className="h-12 w-auto mr-3" />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-orange-600">VELA KARYATAMA MANDIRI</span>
                <span className="text-xs text-gray-600">CV. Konstruksi & Material Terpercaya</span>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">Beranda</Link>
              <Link href="#tentang" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">Tentang</Link>
              <Link href="#produk" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">Produk</Link>
              <Link href="/privacy" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">Privacy</Link>
              <Link href="/terms" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">Terms</Link>
            </div>

            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-orange-600"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link href="/" className="block px-3 py-2 text-gray-700 hover:text-orange-600 hover:bg-gray-50 rounded-md">Beranda</Link>
              <Link href="#tentang" className="block px-3 py-2 text-gray-700 hover:text-orange-600 hover:bg-gray-50 rounded-md">Tentang</Link>
              <Link href="#produk" className="block px-3 py-2 text-gray-700 hover:text-orange-600 hover:bg-gray-50 rounded-md">Produk</Link>
              <Link href="/privacy" className="block px-3 py-2 text-gray-700 hover:text-orange-600 hover:bg-gray-50 rounded-md">Privacy</Link>
              <Link href="/terms" className="block px-3 py-2 text-gray-700 hover:text-orange-600 hover:bg-gray-50 rounded-md">Terms</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-orange-600 to-orange-700 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-yellow-300">VELA</span> KARYATAMA MANDIRI
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-orange-100">
              Solusi Terpercaya untuk Kebutuhan Konstruksi Anda
            </p>
            <p className="text-lg mb-8 max-w-3xl mx-auto text-orange-50">
              Spesialis dalam perdagangan eceran bahan dan barang konstruksi berkualitas tinggi. 
              Melayani kebutuhan proyek Anda dengan material terbaik dan harga kompetitif.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:082310598347" 
                className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
              >
                <Phone className="mr-2" size={20} />
                Hubungi Kami
              </a>
              <a 
                href="#produk" 
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors inline-flex items-center justify-center"
              >
                Lihat Produk
                <ChevronRight className="ml-2" size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="tentang" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tentang <span className="text-orange-600">VELA KARYATAMA MANDIRI</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Perusahaan terpercaya dalam penyediaan material konstruksi berkualitas tinggi
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Mengapa Memilih Kami?</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                <strong>CV VELA KARYATAMA MANDIRI</strong> adalah perusahaan yang bergerak dalam bidang 
                perdagangan eceran bahan dan barang konstruksi. Dengan pengalaman dan komitmen 
                terhadap kualitas, kami menjadi mitra terpercaya untuk berbagai proyek konstruksi.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Kami menyediakan berbagai jenis material konstruksi dengan kualitas terjamin dan 
                harga yang kompetitif. Tim kami siap membantu Anda menemukan solusi terbaik untuk 
                kebutuhan proyek konstruksi Anda.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <Shield className="text-orange-600 mr-3 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-900">Kualitas Terjamin</h4>
                    <p className="text-gray-600">Semua produk kami telah melalui quality control yang ketat</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Truck className="text-orange-600 mr-3 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-900">Pengiriman Tepat Waktu</h4>
                    <p className="text-gray-600">Layanan pengiriman cepat dan tepat waktu ke lokasi proyek</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Package className="text-orange-600 mr-3 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold text-gray-900">Produk Lengkap</h4>
                    <p className="text-gray-600">Berbagai jenis material konstruksi dalam satu tempat</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-2xl">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Informasi Kontak</h4>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <MapPin className="text-orange-600 mr-3" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Alamat</p>
                      <p className="text-gray-600 text-sm">
                        JL. 9 OKTOBER KOMP. NUSA INDAH GG.IV RT.017 RW.002<br/>
                        Desa/Kelurahan Pekauman, Kec. Banjarmasin Selatan<br/>
                        Kota Banjarmasin, Provinsi Kalimantan Selatan
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Phone className="text-orange-600 mr-3" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Telepon</p>
                      <p className="text-gray-600">0823-1059-8347</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Mail className="text-orange-600 mr-3" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Email</p>
                      <p className="text-gray-600">info@velakaryatama.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="produk" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Produk <span className="text-orange-600">Unggulan</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Berbagai jenis material konstruksi berkualitas tinggi untuk kebutuhan proyek Anda
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-orange-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                <Package className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Material Struktur</h3>
              <p className="text-gray-600 mb-4">
                Besi, beton, baja, dan material struktur lainnya dengan kualitas terbaik untuk fondasi bangunan yang kuat.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Besi Beton Various Sizes</li>
                <li>• Baja Ringan</li>
                <li>• Wiremesh</li>
                <li>• Dan lainnya</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-orange-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                <Package className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Material Finishing</h3>
              <p className="text-gray-600 mb-4">
                Cat, keramik, granit, dan material finishing untuk hasil akhir yang sempurna dan estetis.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Cat Tembok & Kayu</li>
                <li>• Keramik & Granit</li>
                <li>• Sanitari</li>
                <li>• Dan lainnya</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-orange-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                <Package className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Material Penunjang</h3>
              <p className="text-gray-600 mb-4">
                Semen, pasir, batu, dan material penunjang lainnya untuk kelengkapan konstruksi Anda.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Semen Various Brands</li>
                <li>• Pasir & Batu</li>
                <li>• Bata Merah/Batako</li>
                <li>• Dan lainnya</li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">
              Butuh material lainnya? Hubungi kami untuk informasi lengkap produk yang tersedia.
            </p>
            <a 
              href="tel:082310598347" 
              className="bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors inline-flex items-center"
            >
              <Phone className="mr-2" size={20} />
              Konsultasi Gratis
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Siap Memulai Proyek Konstruksi Anda?
          </h2>
          <p className="text-xl mb-8 text-orange-100">
            Dapatkan material konstruksi berkualitas dengan harga terbaik dari <strong>VELA KARYATAMA MANDIRI</strong>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:082310598347" 
              className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
            >
              <Phone className="mr-2" size={20} />
              Hubungi Sekarang
            </a>
            <a 
              href="mailto:info@velakaryatama.com" 
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors inline-flex items-center justify-center"
            >
              <Mail className="mr-2" size={20} />
              Kirim Email
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <img src="/logo.png" alt="VELA KARYATAMA MANDIRI" className="h-10 w-auto mr-3" />
                <div>
                  <h3 className="text-xl font-bold text-orange-400">VELA KARYATAMA MANDIRI</h3>
                  <p className="text-sm text-gray-400">CV. Konstruksi & Material Terpercaya</p>
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Perusahaan terpercaya dalam perdagangan eceran bahan dan barang konstruksi 
                berkualitas tinggi di Banjarmasin.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                  <Facebook size={24} />
                </a>
                <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                  <Instagram size={24} />
                </a>
                <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                  <Twitter size={24} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4 text-orange-400">Layanan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#produk" className="hover:text-orange-400 transition-colors">Material Struktur</a></li>
                <li><a href="#produk" className="hover:text-orange-400 transition-colors">Material Finishing</a></li>
                <li><a href="#produk" className="hover:text-orange-400 transition-colors">Material Penunjang</a></li>
                <li><a href="#produk" className="hover:text-orange-400 transition-colors">Konsultasi Proyek</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4 text-orange-400">Kontak</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start">
                  <Phone className="mr-2 mt-1" size={16} />
                  <span>0823-1059-8347</span>
                </li>
                <li className="flex items-start">
                  <Mail className="mr-2 mt-1" size={16} />
                  <span>info@velakaryatama.com</span>
                </li>
                <li className="flex items-start">
                  <MapPin className="mr-2 mt-1" size={16} />
                  <span className="text-sm">
                    JL. 9 OKTOBER KOMP. NUSA INDAH GG.IV<br/>
                    Banjarmasin Selatan, Kalsel
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p className="text-sm">
              © 2024 CV VELA KARYATAMA MANDIRI. All rights reserved. | 
              <Link href="/privacy" className="hover:text-orange-400 ml-1">Privacy Policy</Link> | 
              <Link href="/terms" className="hover:text-orange-400 ml-1">Terms & Conditions</Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}