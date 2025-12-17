'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, ArrowLeft, Menu, X, Shield, Eye, Database, Lock } from 'lucide-react'
import Link from 'next/link'

export default function Privacy() {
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
              <Link href="/privacy" className="text-orange-600 font-medium">Privacy</Link>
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
              <Link href="/privacy" className="block px-3 py-2 text-orange-600 hover:bg-gray-50 rounded-md">Privacy</Link>
              <Link href="/terms" className="block px-3 py-2 text-gray-700 hover:text-orange-600 hover:bg-gray-50 rounded-md">Terms</Link>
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
            <Shield className="text-orange-600" size={40} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Kebijakan Privasi <span className="text-orange-600">VELA KARYATAMA MANDIRI</span>
          </h1>
          <p className="text-xl text-gray-600">
            Perlindungan data dan privasi Anda adalah prioritas kami
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="prose prose-lg max-w-none">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Database className="mr-3 text-orange-600" size={28} />
                Pengumpulan Informasi
              </h2>
              <p className="text-gray-600 mb-4">
                <strong>CV VELA KARYATAMA MANDIRI</strong> ("kami," "perusahaan") menghargai privasi Anda dan berkomitmen 
                untuk melindungi informasi pribadi yang Anda berikan kepada kami. Kebijakan Privasi ini menjelaskan 
                bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi Anda saat menggunakan layanan kami.
              </p>
              <p className="text-gray-600 mb-4">
                Kami dapat mengumpulkan informasi berikut:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li><strong>Informasi Identifikasi Pribadi:</strong> Nama, alamat, nomor telepon, email</li>
                <li><strong>Informasi Bisnis:</strong> Nama perusahaan, alamat kantor, nomor telepon kantor</li>
                <li><strong>Informasi Transaksi:</strong> Riwayat pembelian, detail pesanan, informasi pembayaran</li>
                <li><strong>Informasi Teknis:</strong> Alamat IP, jenis browser, waktu akses, halaman yang dikunjungi</li>
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Eye className="mr-3 text-orange-600" size={28} />
                Penggunaan Informasi
              </h2>
              <p className="text-gray-600 mb-4">
                Informasi yang kami kumpulkan digunakan untuk:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Memproses dan menyelesaikan transaksi pembelian material konstruksi</li>
                <li>Menyediakan layanan pelanggan dan dukungan teknis</li>
                <li>Mengirimkan informasi produk, penawaran khusus, dan update layanan</li>
                <li>Memperbaiki kualitas produk dan layanan kami</li>
                <li>Memenuhi persyaratan hukum dan peraturan yang berlaku</li>
                <li>Mencegah aktivitas penipuan dan melindungi keamanan sistem</li>
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Lock className="mr-3 text-orange-600" size={28} />
                Keamanan Data
              </h2>
              <p className="text-gray-600 mb-4">
                Kami menerapkan berbagai langkah keamanan untuk melindungi informasi pribadi Anda:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Enkripsi data sensitif dengan teknologi terkini</li>
                <li>Akses terbatas ke informasi pribadi hanya untuk staf yang berwenang</li>
                <li>Sistem monitoring keamanan 24/7 untuk mendeteksi ancaman</li>
                <li>Backup data rutin untuk mencegah kehilangan informasi</li>
                <li>Update sistem keamanan secara berkala</li>
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Berbagi Informasi</h2>
              <p className="text-gray-600 mb-4">
                Kami tidak menjual, menyewakan, atau membagikan informasi pribadi Anda kepada pihak ketiga 
                tanpa persetujuan Anda, kecuali dalam kondisi berikut:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Untuk memproses transaksi dengan mitra pembayaran dan pengiriman</li>
                <li>Jika diwajibkan oleh hukum atau perintah pengadilan</li>
                <li>Untuk melindungi hak, properti, atau keselamatan kami atau pelanggan lain</li>
                <li>Dengan afiliasi perusahaan untuk tujuan operasional internal</li>
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Hak Anda</h2>
              <p className="text-gray-600 mb-4">
                Sebagai pengguna layanan kami, Anda memiliki hak untuk:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Mengakses dan melihat informasi pribadi yang kami simpan tentang Anda</li>
                <li>Memperbaiki informasi yang tidak akurat atau tidak lengkap</li>
                <li>Menghapus akun dan informasi pribadi Anda (dengan pengecualian tertentu)</li>
                <li>Menolak pemasaran langsung dari kami</li>
                <li>Meminta salinan data pribadi Anda</li>
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies dan Teknologi Pelacakan</h2>
              <p className="text-gray-600 mb-4">
                Website kami menggunakan cookies untuk meningkatkan pengalaman pengguna. Cookies adalah 
                file teks kecil yang disimpan di browser Anda. Kami menggunakan cookies untuk:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Mengingat preferensi dan pengaturan Anda</li>
                <li>Menganalisis traffic website dan penggunaan layanan</li>
                <li>Menyediakan konten yang dipersonalisasi</li>
                <li>Memperbaiki performa website</li>
              </ul>
              <p className="text-gray-600 mt-4">
                Anda dapat mengatur browser untuk menolak cookies atau memberitahu saat cookies dikirim.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Perubahan Kebijakan</h2>
              <p className="text-gray-600">
                Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Perubahan akan 
                diberitahukan melalui website atau email Anda. Penggunaan layanan kami setelah 
                perubahan berarti Anda menyetujui kebijakan yang diperbarui.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Hubungi Kami</h2>
              <p className="text-gray-600 mb-4">
                Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini atau perlakuan kami 
                terhadap informasi pribadi Anda, silakan hubungi kami:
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
                      <p className="text-gray-600">privacy@velakaryatama.com</p>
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
                <strong>Kebijakan Privasi ini berlaku efektif sejak 1 Januari 2024</strong><br/>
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
              <Link href="/privacy" className="text-orange-400 ml-1">Privacy Policy</Link> | 
              <Link href="/terms" className="hover:text-orange-400 ml-1">Terms & Conditions</Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}