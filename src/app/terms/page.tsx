'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, ArrowLeft, Menu, X, FileText, AlertTriangle, CheckCircle, Gavel } from 'lucide-react'
import Link from 'next/link'

export default function Terms() {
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
              <Link href="/privacy" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">Privacy</Link>
              <Link href="/terms" className="text-orange-600 font-medium">Terms</Link>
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
              <Link href="/privacy" className="block px-3 py-2 text-gray-700 hover:text-orange-600 hover:bg-gray-50 rounded-md">Privacy</Link>
              <Link href="/terms" className="block px-3 py-2 text-orange-600 hover:bg-gray-50 rounded-md">Terms</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center text-sm">
            <Link href="/" className="text-gray-500 hover:text-orange-600 flex items-center">
              <ArrowLeft className="mr-2" size={16} />
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-100 rounded-full mb-6">
            <FileText className="text-orange-600" size={40} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Syarat & Ketentuan <span className="text-orange-600">VELA KARYATAMA MANDIRI</span>
          </h1>
          <p className="text-xl text-gray-600">
            Ketentuan penggunaan layanan dan produk kami
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="prose prose-lg max-w-none">
            <div className="bg-orange-50 border-l-4 border-orange-600 p-4 mb-8">
              <p className="text-sm text-orange-800">
                <strong>Penting:</strong> Dengan menggunakan layanan <strong>CV VELA KARYATAMA MANDIRI</strong>, 
                Anda menyetujui untuk terikat oleh syarat dan ketentuan yang diuraikan di bawah ini.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Gavel className="mr-3 text-orange-600" size={28} />
                Definisi
              </h2>
              <p className="text-gray-600 mb-4">
                Dalam Syarat & Ketentuan ini, istilah-istilah berikut memiliki makna sebagai berikut:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li><strong>"Perusahaan"</strong> atau <strong>"Kami"</strong> merujuk pada CV VELA KARYATAMA MANDIRI</li>
                <li><strong>"Pelanggan"</strong> atau <strong>"Anda"</strong> merujuk pada individu atau entitas yang menggunakan layanan kami</li>
                <li><strong>"Layanan"</strong> merujuk pada penjualan dan pengiriman material konstruksi</li>
                <li><strong>"Produk"</strong> merujuk pada bahan dan barang konstruksi yang kami jual</li>
                <li><strong>"Website"</strong> merujuk pada situs web resmi kami</li>
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <CheckCircle className="mr-3 text-orange-600" size={28} />
                Penerimaan Syarat & Ketentuan
              </h2>
              <p className="text-gray-600 mb-4">
                Dengan mengakses website kami, melakukan pemesanan, atau menggunakan layanan kami, 
                Anda menyatakan bahwa Anda telah membaca, memahami, dan menyetujui untuk terikat oleh 
                Syarat & Ketentuan ini. Jika Anda tidak menyetujui bagian dari syarat ini, 
                Anda tidak diperkenankan menggunakan layanan kami.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Kelayakan Penggunaan Layanan</h2>
              <p className="text-gray-600 mb-4">
                Untuk menggunakan layanan kami, Anda harus:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Berusia minimal 18 tahun atau memiliki persetujuan dari orang tua/wali</li>
                <li>Memiliki kapasitas hukum untuk mengikatkan diri dalam kontrak</li>
                <li>Memberikan informasi yang akurat, lengkap, dan terkini</li>
                <li>Memiliki alamat email dan nomor telepon yang valid</li>
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Produk dan Layanan</h2>
              <p className="text-gray-600 mb-4">
                Kami berusaha menyediakan informasi produk yang akurat, namun:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Warna produk dapat sedikit berbeda karena faktor pencahayaan dan monitor</li>
                <li>Spesifikasi produk dapat berubah sewaktu-waktu tanpa pemberitahuan terlebih dahulu</li>
                <li>Ketersediaan stok terbatas dan dapat berubah sewaktu-waktu</li>
                <li>Harga dapat berubah tanpa pemberitahuan sebelumnya</li>
                <li>Kami berhak menolak pesanan jika stok tidak mencukupi</li>
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Pemesanan dan Pembayaran</h2>
              <p className="text-gray-600 mb-4">
                Ketentuan mengenai pemesanan dan pembayaran:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Pemesanan dianggap sah setelah konfirmasi dari pihak kami</li>
                <li>Pembayaran harus dilakukan sesuai dengan metode yang disepakati</li>
                <li>Harga belum termasuk biaya pengiriman (jika berlaku)</li>
                <li>Pembayaran tunai dapat dilakukan saat pengiriman atau di kantor kami</li>
                <li>Untuk pembayaran transfer, bukti transfer harus dikirimkan</li>
                <li>Pesanan akan diproses setelah pembayaran diterima secara penuh</li>
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Pengiriman</h2>
              <p className="text-gray-600 mb-4">
                Ketentuan pengiriman produk:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Pengiriman hanya dilakukan untuk area Banjarmasin dan sekitarnya</li>
                <li>Biaya pengiriman ditentukan berdasarkan jarak dan volume produk</li>
                <li>Waktu pengiriman dapat bervariasi tergantung ketersediaan stok dan lokasi</li>
                <li>Pelanggan bertanggung jawab untuk menerima dan memeriksa produk saat pengiriman</li>
                <li>Klaim kerusakan harus dilakukan maksimal 24 jam setelah pengiriman</li>
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Kebijakan Pengembalian</h2>
              <p className="text-gray-600 mb-4">
                Pengembalian produk dapat dilakukan dengan ketentuan:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Produk rusak atau tidak sesuai spesifikasi yang disepakati</li>
                <li>Pengembalian harus disertai dengan bukti pembayaran</li>
                <li>Produk harus dalam kondisi asli dan belum digunakan</li>
                <li>Pengembalian akan diproses maksimal 7 hari kerja</li>
                <li>Biaya pengembalian ditanggung oleh pembeli (kecuali kesalahan kami)</li>
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <AlertTriangle className="mr-3 text-orange-600" size={28} />
                Pembatasan Tanggung Jawab
              </h2>
              <p className="text-gray-600 mb-4">
                Sejauh diizinkan oleh hukum:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Kami tidak bertanggung jawab atas kerugian tidak langsung, insidental, atau konsekuensial</li>
                <li>Tanggung jawab kami maksimal sebesar nilai pembelian produk</li>
                <li>Kami tidak menjamin website akan beroperasi tanpa gangguan</li>
                <li>Kami tidak bertanggung jawab atas keterlambatan pengiriman yang disebabkan oleh pihak ketiga</li>
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Hak Kekayaan Intelektual</h2>
              <p className="text-gray-600 mb-4">
                Semua konten di website kami, termasuk namun tidak terbatas pada teks, gambar, logo, 
                dan desain, dilindungi oleh hak cipta dan hak kekayaan intelektual lainnya. 
                Anda tidak diperkenankan menggunakan konten kami tanpa izin tertulis dari kami.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Privasi</h2>
              <p className="text-gray-600 mb-4">
                Privasi Anda penting bagi kami. Penggunaan informasi pribadi Anda diatur oleh 
                Kebijakan Privasi kami yang dapat diakses melalui link di website kami.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Perubahan Syarat & Ketentuan</h2>
              <p className="text-gray-600 mb-4">
                Kami berhak mengubah Syarat & Ketentuan ini kapan saja. Perubahan akan 
                diberlakukan segera setelah dipublikasikan di website. Penggunaan layanan 
                kami setelah perubahan berarti Anda menyetujui syarat yang diperbarui.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Hukum yang Berlaku</h2>
              <p className="text-gray-600 mb-4">
                Syarat & Ketentuan ini diatur oleh dan ditafsirkan sesuai dengan hukum 
                Republik Indonesia. Setiap sengketa akan diselesaikan melalui musyawarah 
                terlebih dahulu, dan jika tidak mencapai kesepakatan, akan diselesaikan 
                melalui pengadilan yang berwenang di Banjarmasin.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Hubungi Kami</h2>
              <p className="text-gray-600 mb-4">
                Jika Anda memiliki pertanyaan tentang Syarat & Ketentuan ini, silakan hubungi kami:
              </p>
              <div className="bg-orange-50 p-6 rounded-lg">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start">
                    <Phone className="text-orange-600 mr-3 mt-1" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Telepon</p>
                      <p className="text-gray-600">0823-1059-8347</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="text-orange-600 mr-3 mt-1" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Email</p>
                      <p className="text-gray-600">info@velakaryatama.com</p>
                    </div>
                  </div>
                  <div className="flex items-start md:col-span-2">
                    <MapPin className="text-orange-600 mr-3 mt-1" size={20} />
                    <div>
                      <p className="font-semibold text-gray-900">Alamat</p>
                      <p className="text-gray-600">
                        JL. 9 OKTOBER KOMP. NUSA INDAH GG.IV RT.017 RW.002<br/>
                        Desa/Kelurahan Pekauman, Kec. Banjarmasin Selatan<br/>
                        Kota Banjarmasin, Provinsi Kalimantan Selatan
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 p-6 rounded-lg">
              <p className="text-sm text-gray-600 text-center">
                <strong>Syarat & Ketentuan ini berlaku efektif sejak 1 Januari 2024</strong><br/>
                Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>
        </div>
      </div>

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
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4 text-orange-400">Layanan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/#produk" className="hover:text-orange-400 transition-colors">Material Struktur</Link></li>
                <li><Link href="/#produk" className="hover:text-orange-400 transition-colors">Material Finishing</Link></li>
                <li><Link href="/#produk" className="hover:text-orange-400 transition-colors">Material Penunjang</Link></li>
                <li><Link href="/#produk" className="hover:text-orange-400 transition-colors">Konsultasi Proyek</Link></li>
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
              <Link href="/terms" className="text-orange-400 ml-1">Terms & Conditions</Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}