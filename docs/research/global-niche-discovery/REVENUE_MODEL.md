# Revenue Model — Three-Scenario Financial Projections

**Tarih:** 2026-12-01  
**Uyarı (Kritik Varsayım Beyanı):** Aşağıdaki tüm trafik, Page RPM, dönüşüm oranı ve gelir rakamları **modelleme varsayımlarıdır (Sınıf E çıkarım)**; garanti veya gerçekleşmiş trafik tahmini değildir. Gerçek Search Console tıklamaları ve AdSense RPM değerleri site yayına alınıp ölçümlenene kadar `UNKNOWN` kabul edilir. Ayrıca **D-014 gereği 657 md. 28 ve vergi durumu hukuken netleşmeden hiçbir reklam/ödeme sistemi etkinleştirilmeyecektir.**

**Temel AdSense Formülü:**  
`Tahmini Reklam Geliri = (Aylık Sayfa Görüntüleme / 1.000) × Karma Page RPM`

Referans Benchmarklar (`SCIENTIFIC_EVIDENCE_LEDGER.md` GE-14):
- Eğitim / Araştırma Araçları & Rehberler (ABD trafiği): $8–$22 Page RPM; Küresel karma (Tier-1 + Gelişen Pazarlar %40/%60): ~$4–$10 karma Page RPM.
- E-Ticaret / Finans Araçları (ABD trafiği): $10–$25 Page RPM; Küresel karma: ~$6–$14 karma Page RPM (yüksek SEO rekabeti nedeniyle organik trafik edinimi daha yavaştır).

---

## 1. Lider Niş: GN-01 — Küresel Ön-Test / Son-Test & Eşleştirilmiş Anket Atölyesi (+ GN-06 Madde Analizi)

**Gelir Kanalları:**
1. **Google AdSense** (Yalnızca rehber/metodoloji sayfaları + veri içermeyen genel bilgilendirme/sonuçsuz bilgi yüzeylerinde; öğrenci PII uyarısı veren giriş formunun hemen yanında tıklama tuzağı olmadan, yasal izin sonrası).
2. **Freemium / Tek Seferlik Kit & Pro (Paddle MoR üzerinden, yalnızca hukuki/vergi onayı sonrası):**
   - Ücretsiz çekirdek: Tam istemci taraflı analiz, 1 proje/oturum, PNG/SVG/CSV dışa aktarma.
   - Pro / Rapor Kiti ($15 tek seferlik şablon & örnek madde/ölçek paketi veya $9/ay Kurumsal/STK Rapor Paketi — toplu çoklu grup karşılaştırması, özel logolu PDF rapor şablonları, ön-son APA/istatistik ekleri).
3. **Altyapı Maliyeti:** Cloudflare Pages ücretsiz/düşük maliyetli statik sunum (~$0–$5/ay), sıfır veritabanı/sunucu işleme maliyeti (tüm CSV/anket işlemi tarayıcıda).

| Metrik | Conservative (Ay 6–12) | Base (Ay 12–18) | Optimistic (Ay 18–24) | Varsayım Niteliği |
|---|---|---|---|---|
| **Aylık Ziyaret (Sessions)** | 3.000 | 15.000 | 60.000 | E (Tahmin — organik rehber + topluluk paylaşımı) |
| **Oturum Başına Sayfa (Pages/Session)** | 1,6 | 1,9 | 2,3 | E (Araç + metodoloji rehberi + ilgili hesaplama) |
| **Aylık Sayfa Görüntüleme (Page Views)** | 4.800 | 28.500 | 138.000 | Hesaplanan (`Sessions × Pages/Session`) |
| **Organik Trafik Oranı** | %60 | %75 | %85 | E |
| **Coğrafi Dağılım (Tier-1 / Diğer)** | %50 Tier-1 / %50 Diğer | %60 Tier-1 / %40 Diğer | %65 Tier-1 / %35 Diğer | E (EN + TR + çoklu dil) |
| **Karma Page RPM (USD)** | $4,50 | $7,00 | $10,50 | E (GE-14 eğitim benchmarkı altında temkinli) |
| **Tahmini AdSense Geliri / Ay** | **$21,60** | **$199,50** | **$1.449,00** | `PV / 1000 × RPM` |
| **Pro / Kit Dönüşüm Oranı** | %0 (Doğrulama fazı) | %0,5 ($15 kit/aylık eşdeğer) | %1,0 ($15 kit / $9 abonelik) | E (Sadece D-014 onayı sonrası) |
| **Tahmini Pro/Kit Brüt Geliri / Ay** | $0 | $1.125 (75 × $15) | $9.000 (600 × $15 eşdeğer) | E (`Sessions × Dönüşüm × ARPU`) |
| **Hosting + Domain Maliyeti / Ay** | -$15 | -$20 | -$45 | Cloudflare Pages + Domain (yıllık/12) |
| **API / Üçüncü Taraf / MoR Komisyonu / Ay** | $0 | **-$60** (tahmini Paddle MoR kesintisi, doğrulama gerekir) | **-$480** (tahmini Paddle MoR kesintisi + destek) | MoR kesintisi & banka havale ücreti tahminidir (güncel Paddle oranı onboarding'de teyit edilmeli) |
| **İçerik & Bakım Maliyeti (Saatlik değer hariç nakit)** | $0 | -$50 | -$200 | Editöryal inceleme / lokalizasyon QA |
| **Net Nakit Gelir / Ay (Tahmini)** | **~$6,60** | **~$1.194** | **~$9.724** | **Sınıf E Model çıktısı (Garanti değil; WTP doğrulanmadı)** |

---

## 2. İkincil Aday: GN-03 — Sınır Ötesi E-Ticaret Marj, FX & İade Simülatörü

| Metrik | Conservative | Base | Optimistic | Varsayım Notu |
|---|---|---|---|---|
| **Aylık Ziyaret** | 2.000 | 12.000 | 50.000 | Yüksek SERP rekabeti (eRank/Alura/Shopify) nedeniyle başlangıç yavaş |
| **Pages/Session** | 1,4 | 1,7 | 2,0 | Genelde tek hesaplama oturumu |
| **Page Views** | 2.800 | 20.400 | 100.000 | Hesaplanan |
| **Karma Page RPM (USD)** | $6,50 | $10,00 | $14,00 | E-ticaret/finans niyeti yüksek ancak adblock oranı orta |
| **Tahmini AdSense Geliri / Ay** | **$18,20** | **$204,00** | **$1.400,00** | `PV / 1000 × RPM` |
| **Pro/Kit Geliri / Ay** | $0 | $300 | $2.500 | Düşük fiyat duyarlılığı olsa da abonelik yorgunluğu (`r/Shopify`) |
| **Bakım & Güncelleme Yükü / Ay** | -$20 | -$100 | -$350 | Etsy/Shopify/FX/tarife oranları sık güncellenmeli |
| **Net Nakit Gelir / Ay (Tahmini)** | **~-$1,80** | **~$404** | **~$3.550** | Yüksek SEO riski + sürekli tarife bakım maliyeti |

---

## 3. Karşılaştırmalı Ekonomik Çıkarım
- **GN-01**, sıfır backend/API maliyeti, mevcut `pre-post-results` kod tabanı üzerinde inşa edilebilmesi, çok düşük bakım maliyeti ve eğitim/STK/araştırma kitlesinde daha zayıf doğrudan rakip baskısı nedeniyle **risk-ayarlı net getiri (risk-adjusted ROI)** açısından en verimli seçenektir.
- Gelir maksimizasyonu tek başına AdSense RPM'ine değil, **AdSense (bilgi & metodoloji kümesi) + Düşük Sürtünmeli Araç İçi Pro/Report Kit ($15–$29, MoR Paddle ile)** hibrit modeline dayanır (yasal kapı D-014 açıldıktan sonra).
