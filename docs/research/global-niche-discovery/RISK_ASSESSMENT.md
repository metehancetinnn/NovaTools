# Risk Assessment — Global Niche Candidates

**Tarih:** 2026-12-01  
**Notasyon:** Şiddet: Yüksek (H) / Orta (M) / Düşük (L).

| Aday | Yüksek Rekabet | İçerik Maliyeti | Yasal / Düzenleyici Risk | Gizlilik (FERPA/GDPR/KVKK) | Yanlış Bilgi / İddia Riski | Mevsimsellik | Platform Bağımlılığı | AdSense Politika Riski | Genel Risk Profili |
|---|---|---|---|---|---|---|---|---|---|
| **GN-01 (Küresel Pre/Post & Anket Değerlendirme)** | **M** (İstatistik siteleri var ama ham CSV/Forms eşleştirme boş) | **M** (Özgün metodoloji rehberleri gerekir, seri AI spam yasak) | **H (Gelir aşamasında 657 md. 28 — D-014)**; Ürün kullanımı **L** | **L** (Tarayıcıda kalır, PII uyarısı var; sunucu kaydı yok) | **M** (Nedensellik iddiası veya yanlış test yorumu riski -> katı betimsel & varsayım uyarısı) | **M** (Okullar Aug-Sep/May-Jun yoğun; STK/araştırma yıl boyu) | **L** (CSV/TSV standart, tek LMS'e bağlı değil) | **L** (YMYL tıbbi/hukuki tavsiye yok; yüksek eğitici değer) | **DÜŞÜK–ORTA (Yönetilebilir)** |
| **GN-03 (Sınır Ötesi E-Ticaret Marj/İade)** | **H** (eRank, Alura, Shopify, OmniCalculator) | **M** | **M** (Vergi/tarife/VAT hesap hatası beklentisi) | **L** (Yerel CSV/sayı) | **H** (Ücret/vergi oranları sık değişir, eski veri kullanıcıyı zarara sokar) | **L** (Q4 yoğun) | **H** (Etsy/Shopify politika ve komisyon değişiklikleri) | **L–M** (Finans/ticaret uyarısı şart) | **ORTA–YÜKSEK** |
| **GN-06 (Sınıf Quiz Madde Analizi)** | **M** (Canvas/Moodle yerleşik; Google Forms açık) | **L–M** | **L** (657 md. 28 hariç) | **L** (Öğrenci kodlarıyla yerel) | **L** (Klasik test kuramı formülleri sabit) | **M** (Okul dönemleri) | **M** (Google Forms/Classroom CSV formatı) | **L** | **DÜŞÜK** |
| **GN-02 (i18n QA Checker)** | **H** (MultiLocale, FlutterLocalisation, IDE eklentileri) | **L** | **L** | **L** | **L** | **L** | **M** (JSON/ARB/ICU) | **M** (Yüksek adblocker, düşük oturum süresi) | **ORTA** |
| **GN-05 (VPAT 2.5 / ACR Builder)** | **M–H** (VPATify, Stark, AllAccessible) | **M** | **H** (Hukuki/satın alma uyumluluk iddiası sorumluluğu) | **L** | **H** (Otomatik "Supports" beyanı dava/ihale riski doğurur) | **L** | **L** | **M** (Hukuk/uyumluluk YMYL yakınlığı) | **YÜKSEK** |

## Kritik Azaltım Önlemleri (GN-01 İçin)
1. **657 md. 28 & Vergi (D-014):** Ücretsiz doğrulama fazı tamamlanana ve hukuk/mali müşavir görüşü alınana kadar **sıfır monetizasyon** (`AdsEligible: false` korunur).
2. **İstatistiksel Dürüstlük:** Paired t-test / Wilcoxon / betimsel sonuçlarda nedensellik ("bu ders değişime neden oldu") iddiası kesinlikle kullanılmaz; küçük örneklem ($n < 10$) ve normallik varsayımı ihlali otomatik uyarılır.
3. **Gizlilik Kalkanı:** Öğrenci/katılımcı yanıtları asla sunucuya gönderilmez ve `localStorage`'a sessizce yazılmaz; `tests/pre-post-results.mjs` gibi otomatik gizlilik testleriyle korunur.
