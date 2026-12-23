# İnsan Sindirim Sistemi — İnteraktif Biyoloji Laboratuvarı & Sunumu

%100 saf (Vanilla) **HTML5, CSS3 ve JavaScript** ile geliştirilmiş, **GitHub Pages** üzerinde hiçbir derleme (build) veya sunucu gerektirmeden sorunsuz çalışan interaktif biyoloji sunum ve laboratuvar web sitesi.

## GitHub Pages Uyumluluğu Neden %100 Sorunsuz?
- Tüm dosya bağlantıları göreli (`./styles.css`, `./script.js`) yazılmıştır; alt klasör URL'lerinde (`kullanici.github.io/depo-adi/`) yol hatası vermez.
- Node.js, JSX/JSS, Webpack veya ES Module (`fetch`/CORS) bağımlılığı **yoktur**; saf tarayıcı JavaScript'i kullanır.
- Kök dizindeki `.nojekyll` dosyası sayesinde GitHub Pages dosyaları Jekyll filtresine sokmadan doğrudan yayınlar.

## İnteraktif Özellikler
1. **Canlı Organ & Lokma Kaydırıcısı:** Lokmayı sindirim kanalı boyunca manuel kaydırarak (veya otomatik yolculukla) bolus → kimüs → kilüs dönüşümünü ve kalan karbonhidrat/protein/yağ polimer oranlarını canlı izle + **400x Villus Mikroskop Yakınlaştırması**.
2. **Sanal Deney Tüpü Laboratuvarı:** Besin, fiziksel yüzey alanı (bütün / doğranmış / kıyılmış), enzim/safra, sıcaklık (`0°C – 65°C`) ve `pH (1 – 12)` ayarlayarak kabarcıklı canlı tüpte sindirim hızını ve sınav tuzaklarını (denatürasyon, sadece safra vb.) test et.
3. **Villus Emilim Yolu Oyunu:** Monomerleri ve vitaminleri sürükle-bırak (veya tıkla-gönder) ile **Kan Kılcalları** ve **Lenf Kılcalları** yollarına ayır.
4. **Adım Adım Besin Parçalayıcı:** Polimer boncuk zincirlerinin ağız, mide ve ince bağırsakta adım adım monomerlere kopuşunu görselleştir.
5. **Sunum Modu:** Klavye (`←` / `→`), **Lazer İşaretçi (`L` tuşu)**, tam ekran modu ve slayt içi açılır-kapanır sınıf soruları.
6. **Bilgi Yarışması (Quiz):** 10 soruluk sınav provası, seri sayacı ve konfeti kutlaması.

## GitHub Pages'de Yayınlama Adımları
1. GitHub'da yeni bir **Public** repo aç.
2. Bu klasördeki tüm dosyaları (`index.html`, `styles.css`, `script.js`, `.nojekyll`, `README.md`) repoya yükle.
3. Repoda **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save** seç.
4. 1–2 dakika içinde `https://<kullanici-adin>.github.io/<repo-adin>/` adresinden her yerden erişebilirsin.
