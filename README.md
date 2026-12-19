# e-Kokurikulum SKST 2027
Pelancar untuk portal guru SK Seri Tunjong. Ikon menggunakan singkatan SKST. Selepas pemasangan, tekan Buka portal guru untuk membuka Google Sites dalam pelayar. Akses guru dan semua urusan rekod kekal di sistem asal.

## Terbit melalui GitHub Pages
1. Ekstrak ZIP. Log masuk di https://github.com/new dan cipta repositori e-kokurikulum-skst-2027. Jika memilih Public, semua orang boleh melihat fail dan alamat portal. Pastikan sekolah membenarkan perkongsian alamat ini dahulu.
2. Pilih uploading an existing file atau Add file → Upload files. Muat naik keenam-enam fail di peringkat teratas. Pastikan index.html terus kelihatan di situ. Klik Commit changes.
3. Buka Settings → Pages → Build and deployment → Deploy from a branch. Pilih main dan / (root), kemudian Save.
4. Selepas penerbitan selesai, gunakan Visit site. Buka alamat GitHub Pages pada telefon untuk memasang pelancar. Jangan pasang dari halaman editor.
5. Uji Buka portal guru dan log masuk dengan akaun yang diluluskan. Selepas kunjungan pertama, buka semula pelancar dalam mod kapal terbang untuk menyemak amaran luar talian. Sambung internet sebelum membuka portal.

## Google Sites
Benaman lama di Google Sites memuatkan Apps Script terus dalam tiga lapis iframe dan turut mencuba alamat domain moe-dl.edu.my. Ini punca skrin kosong dan halaman Google Drive pada telefon yang mempunyai beberapa akaun Google. Gantikan dengan google-sites-embed.html:
1. Buka editor Google Sites, klik benaman lama, kemudian padam.
2. Sisip → Benam → Benamkan kod. Tampal seluruh isi google-sites-embed.html dan klik Seterusnya → Sisipkan.
3. Klik Terbitkan.

## Masalah masuk guru
- "Kod tidak sepadan": kod salah atau telah ditukar. Kod tidak mengandungi 0 atau 1. Keluarkan kod baharu dari Apps Script jika perlu.
- "Sambungan ke portal terganggu" atau halaman Google Drive: beberapa akaun Google dalam pelayar. Pelancar menyediakan mod serasi (iframe tanpa kuki Google) dan mengingati pilihan itu pada peranti.
- Skrin kosong: pelancar menunggu 12 saat, beralih ke mod serasi secara automatik, kemudian memaparkan panduan jika masih gagal.

## Penyelenggaraan
Jika URL berubah, kemas kini href dalam index.html. Naikkan nombor version dalam sw.js apabila mengubah fail supaya salinan luar talian diganti. Jangan masukkan data murid, pautan khas yang memberi akses terus, token atau kata laluan ke repositori. Pelancar tidak menyegerakkan kod Google Sites. Mengubah kod pelancar hanya mengubah halaman GitHub Pages.

Panduan rasmi https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
