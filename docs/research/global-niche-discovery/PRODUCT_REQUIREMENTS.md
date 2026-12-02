# Product Requirements Document (PRD) — GN-01 Global Expansion

**Tarih:** 2026-12-01  
**Kapsam:** Mevcut `Pre/Post Results Builder` (`/tools/education/pre-post-results/`) MVP'sinin küresel eğitim, STK ve araştırma pazarlarına ölçeklenebilir evrimi + sinerjik ikinci araç (`GN-06` Quiz/Sınav Madde Analizi).  
**Mimari Kısıt:** Vite 5 MPA korunur, backend/veritabanı eklenmez, tüm analiz istemci tarafında (`pre-post-core.mjs` ve saf ES modülleri) çalışır.

---

## 1. User Personas & Jobs-to-be-Done (JTBD)

1. **Maya (ABD / Kanada / BK Okul Danışmanı veya Öğretmen):**  
   - *JTBD:* Ders ünitesi veya küçük grup çalışması sonrası 25–150 öğrencilik Google Forms çıktısını yöneticilere/RAMP dosyasına koyulacak temiz bir grafik ve özet paragrafa çevirmek — öğrenci isimlerini hiçbir bulut uygulamasına yüklemeden.
2. **Carlos / Priya (STK / Eğitim Programı Değerlendiricisi — Küresel):**  
   - *JTBD:* KoboToolbox veya Excel'den gelen metin tabanlı Likert yanıtlarını ("Strongly Agree" .. "Strongly Disagree") sayıya çevirmek, anonim katılımcı kodlarındaki küçük yazım farklarını kontrol etmek, hibe/bağışçı raporuna istatistiksel test (Wilcoxon / Paired t-test + etki büyüklüğü) eklemek.
3. **Dr. Elif / Öğrenci Araştırmacı (Üniversite / UX):**  
   - *JTBD:* SPSS lisansı veya R kodu yazmadan alt ölçek toplamları oluşturmak, Cronbach alfa iç tutarlılığı görmek ve tek madde vs bileşik ölçek için doğru parametrik/non-parametrik testi seçmek.

---

## 2. Fonksiyonel Gereksinimler (Mevcut MVP Üzerine Öncelikli Artışlar)

| ID | Gereksinim | Öncelik | Durum (2026-12-01) |
|---|---|---|---|
| **FR-01** | CSV/TSV/Sheets yapıştırma + sütun otomatik tip tahmini + PII (isim/e-posta/telefon) uyarısı | P0 | **MEVCUT (MVP'de çalışıyor)** |
| **FR-02** | Büyük/küçük harf duyarsız kod eşleştirme, ters puanlama, hedef yüzdesi, SVG/PNG/CSV çıktı | P0 | **MEVCUT (MVP'de çalışıyor)** |
| **FR-03** | **Tekrarlı katılımcı kodu (Duplicate ID) tespiti ve uyarısı** (sessiz üzerine yazmayı önleme) | P0 | **YENİ — Hemen uygulanabilir güvenlik/doğruluk iyileştirmesi** |
| **FR-04** | **Metin Likert Etiket Otomatik Eşleme:** `"Strongly Disagree" .. "Strongly Agree"` / `"Kesinlikle Katılmıyorum" .. "Kesinlikle Katılıyorum"` dizgelerini otomatik 1–5 ölçeğine dönüştürme | P1 | PLANLANDI |
| **FR-05** | **İstatistiksel Yardımcı Katman (Saf JS):** Küçük/orta örneklemlerde alt ölçek/bileşik skor için Eşleştirilmiş t-testi (Paired t-test + Cohen's $d_z$) ve sıralı veriler için **Wilcoxon Signed-Rank Test** ($W$, $Z$, $p$-değeri, $r$ etki büyüklüğü) + otomatik dağılım/ölçek uyarısı | P1 | PLANLANDI |
| **FR-06** | **Anonimleştirilmiş Temiz CSV Dışa Aktarma:** Tespit edilen PII sütunlarını çıkararak veya deterministik yerel takma kod (`P001`, `P002`) ile değiştirerek paylaşılabilir temiz CSV indirme | P1 | PLANLANDI |
| **FR-07** | **Çok Dilli Destek (EN / TR başta):** Mevcut i18n sözleşmesine uygun Türkçe arayüz ve Rehber Öğretmen şablonu (G-R2 paralel test sonucuna bağlı) | P2 | DOĞRULAMA SONRASI |
| **FR-08** | **Sinerjik İkinci Araç (`GN-06`): Quiz & Sınav Madde Analizi** (`/tools/education/item-analysis/`) — Google Forms/CSV'den soru zorluk indeksi ($p$), ayırt edicilik ($D$), çeldirici dağılımı | P2 | FAZ 2 |

---

## 3. Fonksiyonel Olmayan, Güvenlik ve Gizlilik Gereksinimleri

- **Zero-Network Veri Sınırı:** Kullanıcı yanıtları, başlıkları, katılımcı kodları asla `fetch`, `XMLHttpRequest`, `sendBeacon`, `localStorage` veya `gtag` parametrelerine yazılmaz (`tests/pre-post-results.mjs` ile test edilir).
- **Bilimsel Dürüstlük Kuralı:** Tüm istatistik çıktılarında varsayım sınırları (ör. *"Bu sonuçlar nedensellik kanıtlamaz; yalnızca örneklemdeki değişimi ve istatistiksel fark olasılığını raporlar"*) açıkça yer alır.
- **Erişilebilirlik & Performans:** WCAG 2.1/2.2 AA (klavye erişimi, kontrast, `aria-live` durum bildirimleri), sıfır harici runtime bağımlılığı, JS transfer bütçesi <= 200 KB.
- **SEO & AdSense Hazırlığı:** `AdsEligible: false` kuralı hukuki/vergi kapısı (`D-014`) çözülene dek araç sayfasında korunur. Rehber makaleler özgün örnekler, gerçek metodoloji açıklamaları ve iç bağlantılarla yayınlanır.
