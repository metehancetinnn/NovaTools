# Global Demand Analysis

**Erişim Tarihi:** 2026-12-01  
**Not:** Google Search Console veya Keyword Planner hacim verisine erişim olmadığından kesin aylık arama hacimleri `UNKNOWN` olarak işaretlenmiştir. Talep değerlendirmesi makul, doğrulanabilir makro göstergelere (UNESCO, OECD, BLS, World Bank, Etsy/Shopify finansalları) ve gözlenen kullanıcı davranışlarına dayanır.

---

## 1. Makro Pazar Büyüklükleri (Sınıf A & C Kanıtlar)

| Segment | Ölçülen Küresel / Bölgesel Büyüklük | Kaynak & Tarih | Sınıf |
|---|---|---|---|
| **Küresel Öğretmen İşgücü** | Yaklaşık **107 milyon** okul öncesi, ilkokul ve ortaöğretim öğretmeni; 2030'a kadar 50M ek öğretmen ihtiyacı; OECD genelinde öğretmen ayrılma oranı %6.4 | UNESCO Global Report on Teachers; OECD *Education at a Glance* (erişim 2026-12-01) | A |
| **ABD Okul Psikolojik Danışmanları** | Kamu K-12 okullarında **~132.270** uygulayıcı danışman (ulusal oran 372:1); geniş BLS SOC 21-1012 kategorisinde **~389.500** pozisyon; ASCA araştırma ağı ~66.600+ kişi | NCES / ASCA (2024–2025 verisi); US BLS OEWS (erişim 2026-12-01) | A |
| **Küresel KOBİ & Mikro İşletmeler** | Dünya genelindeki tüm işletmelerin **~%90'ı** ve küresel istihdamın **%50+'ı** (gelişmekte olan ekonomilerde **%75'i**) | World Bank / IFC MSME verileri (erişim 2026-12-01) | A |
| **Etsy Aktif Satıcıları** | **~5.6 milyon aktif satıcı** (2025 sonu / 2026 başı); $11.92B GMS; konsolide take-rate **%24.2** | Etsy kurumsal/pazar verileri (Marketplace Pulse / Backlinko özetleri, erişim 2026-12-01) | C |
| **Shopify Aktif Mağazaları** | **175+ ülkede milyonlarca satıcı**; bağımsız takipçilere göre **3.2M–4.8M+ aktif mağaza** (ABD ~3M); 2025 tam yıl GMV **$378.4 milyar** | Shopify 2025/2026 raporları; Store Leads / BuiltWith (erişim 2026-12-01) | C |
| **AB EAA Mikro İşletme Sınırı** | AB Erişilebilirlik Yasası (EAA), **< 10 çalışan ve ≤ €2M ciro** altındaki mikro işletmeleri ürün/hizmet zorunluluğundan muaf tutar; üzeri KOBİ ve B2B tedarikçiler kapsamdadır | EU Directive 2019/882 (EAA); TermsHub/hukuk özetleri (erişim 2026-12-01) | A/C |

---

## 2. Finalist Nişlerde Talep ve Tekrar Kullanım Dinamikleri

### 2.1. GN-01: Küresel Ön-Test / Son-Test & Eşleştirilmiş Anket Değerlendirme (Eğitim + STK + Araştırma)
- **Tekrar sıklığı:** Okullarda her ders ünitesi, küçük grup çalışması veya dönemlik değerlendirme sonunda (yılda 6–20 kez/kişi); STK ve atölye programlarında her eğitim/hibe döngüsünde (aylık/çeyreklik); akademik ve UX araştırmalarında proje bazlı.
- **Coğrafi ölçek:** Yalnızca ABD ASCA/RAMP ile sınırlı kalmaz. UNESCO'nun 107M öğretmen kitlesi, Türkiye (rehber öğretmen ön-test/son-test), Birleşik Krallık, Kanada, Avustralya, AB ülkeleri, Hindistan ve Latin Amerika'daki STK/eğitim programları aynı temel probleme (ön/son ölçüm + Likert analizi + anonimlik) sahiptir.
- **Falsifikasyon / Zayıf nokta:** Mevcut `Pre/Post Results Builder` sayfasının sadece "ABD school counselor" dar çerçevesinde kalması potansiyel adreslenebilir kitleyi ~132K ile sınırlar. Ayrıca yıllık arama talebi hacmi henüz GSC ile ölçülmemiştir (`UNKNOWN`).

### 2.2. GN-03: Sınır Ötesi E-Ticaret Marj, Kur & İade Başabaş Simülatörü
- **Tekrar sıklığı:** Yüksek — satıcılar yeni SKU eklediğinde, indirim kampanyası (%20 indirim + Offsite Ads) planladığında, kur değiştiğinde veya iade politikasını gözden geçirdiğinde haftalık/aylık kullanır.
- **Coğrafi ölçek:** Doğal olarak küresel (ABD, BK, Kanada, AB, Avustralya, Japonya, Türkiye, G. Kore). Etsy %2.5 kur dönüşüm ücreti ve AB IOSS/VAT özellikle ABD dışı satıcıları vurur.
- **Falsifikasyon / Zayıf nokta:** "Etsy fee calculator" ve "Shopify profit calculator" baş terimleri aşırı doygundur; ücretsiz hesaplayıcılar yüzlercedir ve `eRank`, `Alura`, `EverBee` gibi yerleşik SEO devleri sıralamaları tutar.

### 2.3. GN-06: Google Forms / LMS Quiz Madde Analizi & Sınıf Değerlendirme
- **Tekrar sıklığı:** Çok yüksek — öğretmenler neredeyse her hafta/ay quiz ve sınav CSV'si analiz eder.
- **Coğrafi ölçek:** Google Classroom/Forms kullanılan tüm ülkeler (ABD, Avrupa, Hindistan, Brezilya, Türkiye, Endonezya, Japonya).
- **Falsifikasyon / Zayıf nokta:** Canvas New Quizzes ve Moodle yerleşik madde analizi sunar; asıl açık Google Forms/Excel kullanan öğretmenlerdedir.

### 2.4. GN-02: i18n / Yerelleştirme QA (JSON/ARB/PO)
- **Tekrar sıklığı:** Sık (her release veya çeviri güncellemesinde), ancak geliştiriciler CI/CD ve IDE eklentilerini (`i18n-ally`) web araçlarına tercih etme eğilimindedir.

### 2.5. GN-05: Küçük SaaS VPAT 2.5 / ACR Kanıt Hazırlayıcı
- **Tekrar sıklığı:** Düşük (yılda 1–2 kez enterprise satış veya güncelleme sırasında). Arama trafiği hacmi dardır ve yanlış uyumluluk beyanı riski yüksektir.
