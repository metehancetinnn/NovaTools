# Global Niche Discovery — Research Methodology

**Tarih:** 2026-12-01  
**Kapsam:** NovaTools (`mc-novatools.com`) için sıfırdan küresel dijital ürün nişi keşfi, bilimsel doğrulama, AdSense politika uyumluluğu ve sürdürülebilir gelir modeli tasarımı.  
**Önceki Araştırma ile İlişki:** `docs/research/reset-2026-11-27/` altında 2026-11-27/28 tarihinde yürütülen sıfırlama araştırması (`H01–H25`) korunur ve kaynak olarak kullanılır. Bu yeni çalışma, kapsamı yalnızca ABD/TR okul rehberliği veya eski dosya araçlarıyla sınırlamadan **küresel ölçekte (ABD, Birleşik Krallık, Kanada, Avustralya, AB, Japonya, Güney Kore, Hindistan, Güneydoğu Asya, Latin Amerika)** tekrar eden, yüksek gelir ve AdSense potansiyelli nişleri karşılaştırmalı olarak sınar.

---

## 1. Araştırma Tasarımı ve Bilimsel Protokol

### 1.1. Standart Hipotez Çerçevesi (H1–H8)
Her finalist niş adayı şu 8 yanlışlanabilir hipotez üzerinden test edilir:

| Kod | Hipotez | Ölçülebilir Değişken | Kabul Kriteri | Reddetme Kriteri |
|---|---|---|---|---|
| **H1** | Problem belirli bir küresel hedef kitlede yaygındır | Resmî işgücü/sektör istatistiği (UNESCO, OECD, BLS, Dünya Bankası) | Küresel hedef kitle ≥ 1M veya yüksek WTP'li ≥ 100K profesyonel | Çok küçük (< 50K) veya dar tek-ülke nişi |
| **H2** | Kullanıcılar mevcut çözümlerden memnun değildir | Reddit/forum/ürün yorumlarındaki spesifik şikâyet temaları | Tekrarlayan, belgelenmiş iş akışı darboğazı (manuel hata, gizlilik, ücret duvarı) | "Sheets/mevcut ücretsiz araç yeterli" konsensüsü |
| **H3** | Kullanıcılar çözüm için arama motorlarına yönelmektedir | Arama niyeti analizi ve mevcut web aracı/şablon ekosistemi | Net problem-çözüm arama niyeti (bilgi + araç) | Yalnızca uygulama içi veya CLI ile çözülen akış |
| **H4** | Rakiplerin çözmediği belirgin bir boşluk vardır | Rakip özellik/fiyat matrisi | En az 2 doğrulanmış eksiklik (yerel gizlilik, eşleştirme, çoklu-kriter, maliyet) | İlk 5 ücretsiz rakip tüm işi zaten eksiksiz yapıyorsa |
| **H5** | Özgün, tarayıcı-öncelikli bir ürün bu boşluğu daha iyi çözer | Vite MPA + client-side teknik uygulanabilirlik | Sunucusuz/tarayıcıda gerçek çıktı kalitesi ve hız avantajı | Zorunlu ağır backend, gizli API maliyeti veya native SDK gereksinimi |
| **H6** | Sürdürülebilir organik trafik elde edilebilir | SERP doygunluğu, içerik derinliği ve kümeleme potansiyeli | Özgün rehber + vaka + şablon kümeleriyle rekabet edilebilir uzun kuyruk | Dev platformların (Adobe, Shopify, Microsoft) tüm sorguları kilitlemesi |
| **H7** | Ürün Google AdSense ve yasal politikalarla uyumludur | AdSense Program Policies, EU User Consent (TCF v2.3), KVKK/GDPR/YMYL | Özgün değer, sıfır thin/doorway riski, düşük YMYL/tıbbi/hukuki sorumluluk | YMYL klinik/hukuki tavsiye, telif riski veya yüksek adblock/düşük RPM |
| **H8** | Birden fazla ülke/dile ve çoklu gelir kanalına ölçeklenebilir | Çoklu dil/ülke geçerliliği + AdSense + Pro/kit gelir uyumu | En az 3+ büyük dijital pazarda geçerli, tekrar kullanımlı iş akışı | Tek ülke mevzuatına hapsolmuş veya tek seferlik kullanım |

### 1.2. Kanıt Sınıflandırma Standardı
- **Sınıf A (Birincil Resmî Kaynak):** Devlet istatistik kurumları (BLS, NCES), uluslararası kuruluşlar (UNESCO, OECD, World Bank), resmî platform politikaları (Google AdSense Help, mevzuat.gov.tr, eur-lex.europa.eu), resmî meslek örgütü belgeleri (ASCA).
- **Sınıf B (Akademik / Bağımsız Araştırma):** Hakemli çalışmalar veya metodolojik olarak şeffaf bağımsız sektör araştırmaları.
- **Sınıf C (Güvenilir Sektör / Platform Verisi):** Shopify/Etsy kamuya açık finansal raporları, resmi ürün fiyatlandırma sayfaları, yerleşik medya/analiz raporları (TechCrunch, UpGuard, K-12 Dive, Ahrefs).
- **Sınıf D (Topluluk & Kullanıcı Deneyimi):** Reddit (`r/schoolcounseling`, `r/AskStatistics`, `r/Teachers`, `r/Etsy`, `r/Shopify`, `r/SaaS`, `r/accessibility`, `r/webdev`), GitHub issue/tartışmaları, Capterra/G2 özetleri.
- **Sınıf E (Çıkarım / Tahmin):** Doğrulanmamış modelleme varsayımları. **E sınıfı veriler hiçbir zaman doğrulanmış gerçek gibi sunulmaz; search volume verisine erişilemediğinde açıkça `UNKNOWN` yazılır.**

### 1.3. Bilişsel Yanlılık Kontrolleri
- **Confirmation bias önlemi:** Her güçlü aday için bilerek karşı-kanıt arandı (ör. ücretsiz açık kaynak rakipler, dev platform yerleşik araçları, adblocker oranları, yasal engeller).
- **Zero-fabrication kuralı:** Google Keyword Planner / Search Console erişimi olmadığı için aylık arama hacimleri tahmin edilmedi (`UNKNOWN`).
- **Tutarlılık kuralı:** Kurucunun mevcut teknik/mesleki bağlamı (`docs/research/reset-2026-11-27/turkiye-business-feasibility.md` — 657 md. 28 ve Türkiye ödeme altyapısı sınırları) karar aşamasında mutlaka hesaba katıldı.
