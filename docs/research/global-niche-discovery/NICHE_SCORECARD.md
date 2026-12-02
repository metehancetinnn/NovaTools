# Niche Scorecard (100-Point Model — Section 23)

**Tarih:** 2026-12-01  
**Puanlama Kriterleri (Toplam 100):**  
1. Küresel kullanıcı talebi (15)  
2. Problemin şiddeti ve sıklığı (15)  
3. Rekabet boşluğu (15)  
4. Özgün ürün geliştirme fırsatı (10)  
5. Organik trafik potansiyeli (10)  
6. AdSense uyumluluğu (10)  
7. Gelir çeşitlendirme potansiyeli (10)  
8. Tekrar kullanım ve bağlılık (5)  
9. Teknik uygulanabilirlik (5)  
10. Operasyonel sürdürülebilirlik (5)

---

## 1. Derinlemesine İncelenen 5 Finalist Aday

**Not:** Aşağıdaki puanlar kesin arama hacmi (`UNKNOWN`) ve ödeme istekliliği (`DOĞRULANMADI`) eksikleri hesaba katılarak ihtiyatlı biçimde kalibre edilmiş yapısal analist değerlendirmeleridir.

| Kriter (Ağırlık) | **GN-01: Küresel Ön/Son Anket & Değerlendirme Atölyesi** | **GN-06: Sınıf Quiz & Forms Madde Analizi** | **GN-03: E-Ticaret Marj, FX & İade Simülatörü** | **GN-02: i18n QA (JSON/ARB/PO) Kontrolü** | **GN-05: Küçük SaaS VPAT 2.5 / ACR Builder** |
|---|---:|---:|---:|---:|---:|
| Küresel kullanıcı talebi (15) | **11** (makro kitle büyük; arama hacmi UNKNOWN) | **11** (arama hacmi UNKNOWN) | **13** (satıcı sayısı kanıtlı, talep yüksek) | 9 | 7 |
| Problemin şiddeti ve sıklığı (15) | **12** | **12** | **12** | 10 | 10 |
| Rekabet boşluğu (15) | **12** | **10** | **7** | 6 | 7 |
| Özgün ürün geliştirme fırsatı (10) | **9** | **8** | **6** | 6 | 6 |
| Organik trafik potansiyeli (10) | **7** (GSC olmadan belirsiz) | **7** | **4** (yüksek SERP rekabeti) | 6 | 5 |
| AdSense uyumluluğu (10) | **9** | **9** | **8** | 5 (adblock) | 6 |
| Gelir çeşitlendirme potansiyeli (10) | **7** (WTP henüz kanıtlanmadı) | **6** | **7** | 4 | 7 |
| Tekrar kullanım ve bağlılık (5) | **4** | **4** | **4** | 3 | 1 |
| Teknik uygulanabilirlik (5) | **5** | **5** | **4** | 5 | 3 |
| Operasyonel sürdürülebilirlik (5) | **5** | **5** | **2** (sık tarife/FX değişimi) | 4 | 3 |
| **TOPLAM (100)** | **81 / 100 (Koşullu Ön Aday)** | **77 / 100** | **67 / 100** | **58 / 100** | **55 / 100** |
| **Kritik Risk Kapısı** | Doğrulama gerekli (G-R0, GSC, D-014) | Doğrulama gerekli (GN-01 ile sinerjik) | Yüksek SEO & tarife bakım yükü | Doygun + yüksek adblock | Yüksek hukuki/ihale riski -> **Ertelendi** |

---

## 2. Diğer 11 Ön Eleme Hipotezinin Özeti (Toplam 16 Hipotez)

| ID | Niş Özeti | Tahmini Skor Bandı | Karar | Temel Gerekçe |
|---|---|---|---|---|
| **GN-07** | E-fatura XML (Peppol/ZUGFeRD) Görüntüleyici | 52 | **REDDEDİLDİ** | `xmlvalid.com`, `validatefin.com`, `goroute.ai`, `docnova.ai` zaten ücretsiz client-side sunuyor |
| **GN-08** | Bağımsız CSV PII Anonimleştirici | 54 | **GN-01'e GÖMÜLDÜ** | `removemyid.com` ve OSS projeler mevcut; anket akışının içinde parça olarak güçlü |
| **GN-09** | E-Ticaret EPR / LUCID Ambalaj Hesaplayıcı | 48 | **REDDEDİLDİ** | `SustainZone`, `EPR Insights`, `StoreFleet` ve ücretsiz `Kolli` app mevcut |
| **GN-10** | Küçük SaaS GDPR RoPA / DPIA Şablonu | 44 | **REDDEDİLDİ** | Düşük tekrar sıklığı, tek seferlik tablo, hukuki sınır riski |
| **GN-11** | Freelancer W-8BEN / AB Ters İbraz Yardımcısı | 42 | **REDDEDİLDİ** | Vergi/hukuk danışmanlığı riski (YMYL) |
| **GN-12** | İçerik Üreticisi Sponsorluk Medya Kiti | 47 | **REDDEDİLDİ** | Düşük tekrar ve zayıf farklılaşma |
| **GN-13** | Akademik Örneklem & Test Seçici | 62 | **GN-01'e ENTEGRE** | G*Power standart; ancak Likert analiz akışının içinde yüksek sinerji |
| **GN-14** | Remote Takım Saat Dilimi & Tatil Çakışması | 43 | **REDDEDİLDİ** | WorldTimeBuddy / Google Calendar yeterli |
| **GN-04** | Agentic LLM Maliyet & Caching Simülatörü | 57 | **REDDEDİLDİ** | Haftalık model fiyat değişimi bakım maliyeti + developer adblock |
| **GN-15** | Supabase RLS Güvenlik Simülatörü (RLSProof) | 64 | **YAN VARLIK OLARAK KORUNUR** | Mevcut, canlı ve testli; yeni ana yatırım yapılmaz |
| **GN-16** | AI Arama / GEO (`llms.txt`) Denetçisi | 38 | **YATIRIM DURDURULDU** | Ahrefs 2026 çalışmasında %97 sıfır trafik; mevcut sayfa korunabilir |

## 3. Duyarlılık Analizi (Sensitivity Check)
- **AdSense + Organik Trafik ağırlığı 2× artırılırsa:** GN-01 (86) ve GN-06 (80) liderliğini korur; GN-03 yüksek SEO doygunluğu nedeniyle geride kalır.
- **Gelir çeşitlendirme ağırlığı 2× artırılırsa:** GN-01 yine liderdir (STK/eğitim rapor kiti + öğretmen/araştırmacı paketi); GN-03 ikinci sırada kalır ancak bakım yükü puanını düşürür.
- **Sinerji kararı:** `GN-01` + `GN-06` (ve `GN-08`/`GN-13`'ün anket-odaklı yetenekleri) **tek bir tutarlı "Privacy-First Education & Research Evaluation Suite" (Eğitim ve Araştırma Değerlendirme Paketi)** altında birleştirilebilir!
