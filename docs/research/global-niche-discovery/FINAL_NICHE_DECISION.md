# Preliminary Niche Candidate Decision (Gate 1 & Gate 2 — Validation Pending)

**Tarih:** 2026-12-01  
**Durum:** **ÖN ADAY / KOŞULLU SEÇİM — DOĞRULANMADI (`VALIDATION REQUIRED`).** Nihai niş seçimi henüz doğrulanmış kabul edilmemektedir; kesinleştirme için aşağıdaki doğrulama kapıları (G-R0, GSC talep verisi ve D-014 hukuk/vergi onayı) beklenmektedir.  
**Ön Aday Ana Niş:** **GN-01 — Küresel Tarayıcı-Yerel Ön-Test / Son-Test, Eşleştirilmiş Anket ve Eğitim/STK Değerlendirme Atölyesi** (`Pre/Post Results Builder` ürününün küresel genişleme hipotezi; Faz 2'de `GN-06` Sınıf Quiz Madde Analizi ile sinerjik).

---

## 1. Neden Ön Aday Olarak Öne Çıktı?

1. **Mevcut ürün sözleşmesi (`D-013`) ile süreklilik ve daha geniş adreslenebilir kitle potansiyeli:**
   - Mevcut `Pre/Post Results Builder` yalnızca ABD K-12 okul psikolojik danışmanlarına (~132.270 kişi [NCES/ASCA]) odaklanıyordu (`reset-2026-11-27`).
   - Yeni araştırmamız (GE-01, GE-06, GE-08, GE-09) aynı çekirdek iş akışı sürtünmesinin (ön/son anket eşleştirme, ters puanlama, Likert analiz belirsizliği, gizlilik) dünya genelindeki öğretmenlerde (107M küresel işgücü [UNESCO]), STK değerlendiricilerinde ve araştırmacılarda da tartışıldığını göstermektedir. **Not:** İşgücü büyüklüğü (Sınıf A) doğrudan yazılım satın alma veya arama talebi anlamına gelmez; aktif talep hacmi `UNKNOWN` düzeyindedir.
2. **Gözlenen rakip boşluğu (GE-06, GE-07, GE-08, GE-09):**
   - `Codanics`, `Statulator`, `Numiqo` ve `FreeStatisticalTools` gibi ücretsiz istatistik araçları **yalnızca önceden temizlenmiş sayısal sütunları** kabul ediyor.
   - `Google Forms`, `Microsoft Forms` ve `KoboToolbox` veri topluyor ama **katılımcı kodu eşleştirmesi, metin Likert dönüşümü ("Kesinlikle Katılıyorum" -> 5), ters madde puanlama (reverse scoring), PII uyarısı ve normallik kontrollü Paired t-test / Wilcoxon Signed-Rank yönlendirmesini** tek adımda sunmuyor.
   - `Pathful` (Free / $4–5 ay) danışman zaman takibi yapıyor; fiyatlandırma/ürün sayfasında ön-test/son-test anket analizörü listelemiyor (ürün içi alt ekranlarda bulunup bulunmadığı doğrudan hesap açılıp doğrulanmadı — `DOĞRULANMADI`).
3. **AdSense Politika Uyumu ve Maliyet Yapısı:**
   - Sıfır sunucu veri saklama (FERPA/GDPR/KVKK uyumu için en düşük hukuki yüzey).
   - YMYL tıbbi/hukuki tavsiye yok; açıklayıcı metodoloji rehberleriyle AdSense "Valuable Inventory" ilkesiyle uyumlu.
   - İstemci-taraflı mimari nedeniyle ek sunucu/API işlem maliyeti sıfıra yakındır (ödeme/MoR komisyonları, destek ve editoryal bakım maliyetleri hariç). Monetizasyon yalnızca `D-014` hukuki/vergi kapısı çözüldükten sonra değerlendirilebilir.

---

## 2. Henüz Doğrulanmamış Noktalar (Nihai Onay Öncesi Zorunlu Kapılar)

Aşağıdaki boşluklar kapanmadan GN-01 "doğrulanmış kesin ürün yönü" ilan edilmeyecektir:
1. **Arama Hacmi (`UNKNOWN`):** Google Search Console ve Keyword Planner verisi olmadan hedeflenen sorguların gerçek aylık arama talebi bilinmiyor.
2. **Birincil Kullanıcı Görüşmeleri (`G-R0` — 0/10 yapıldı):** Öğretmenler, STK değerlendiricileri ve okul danışmanlarıyla 10+ kısa görüşmede bu problemin "ücretsiz/ücretli yeni bir web aracına geçecek kadar acil" olup olmadığı henüz test edilmedi.
3. **Ödeme İstekliliği (`G-R3`):** Eğitim ve STK kullanıcılarının Rapor/Şablon Kiti için ödeme yapıp yapmayacağı kanıtlanmadı.
4. **Hukuk ve Vergi (`D-014`):** 657 md. 28 ve Türkiye ödeme/vergi yapısı için avukat & mali müşavir görüşü alınmadı.

---

## 3. Neden Diğer Adaylar Reddedildi veya Ertelendi?

- **GN-03 (Sınır Ötesi E-Ticaret Marj/İade — 68/100):** Pazar çok büyük olsa da `eRank`, `Alura`, `EverBee` ve `Shopify` gibi devler SEO baş terimlerini domine ediyor; komisyon/tarife değişiklikleri sürekli bakım yükü yaratıyor ve D-012 sıfırlaması sonrası site kimliğini yeniden dağıtma riski taşıyor.
- **GN-02 (i18n QA — 59/100):** `MultiLocale`, `FlutterLocalisation` ve `i18n-ally` zaten ücretsiz mevcut; geliştirici kitlesinin yüksek adblock oranı AdSense'i zayıflatır.
- **GN-05 (VPAT 2.5 / ACR — 56/100):** Otomatik uyumluluk beyanının ihale/dava sorumluluğu yüksek; `VPATify`/`Stark` rakipleri yerleşik.
- **GN-07, GN-08, GN-09, GN-14:** Sırasıyla e-fatura XML (`xmlvalid`), bağımsız CSV maskeleme (`removemyid`), EPR/LUCID (`SustainZone`, `Kolli`) ve saat dilimi alanlarında güçlü ücretsiz rakipler zaten doğrulanmıştır.
- **GN-10, GN-11:** GDPR RoPA/DPIA ve freelancer vergi formları (W-8BEN/Reverse Charge) yetkisiz hukuki/mali danışmanlık riski taşır.

---

## 4. Hedef Kullanıcı, Çekirdek Değer ve Doğrulama Durdurma Koşulları

- **Hedef Kullanıcılar:** (1) ABD/Küresel Okul Danışmanları ve Öğretmenler, (2) STK / Kâr Amacı Gütmeyen Kuruluş Program Değerlendiricileri, (3) Eğitim/UX/Sosyal Bilim Araştırmacıları ve Lisansüstü Öğrenciler.
- **Çekirdek Değer Önerisi:** *"Google Forms, KoboToolbox veya Excel'den gelen ham ön-son anket verinizi tarayıcıdan çıkarmadan yapıştırın; PII riskini yakalayın, katılımcıları eşleştirin, Likert metinlerini ve ters maddeleri otomatik puanlayın, hem yönetici grafiğini hem de istatistiksel olarak doğru (Paired t-test / Wilcoxon) raporu 3 dakikada alın."*
- **Durdurma Koşulları (Ücretsiz Doğrulama Fazı — `growth-experiments.md` ile uyumlu):**
  - `G-R0`: 10 görüşmede 4'ten az kişi bunu tekrarlayan zaman kaybı olarak tanımlarsa küresel genişleme yatırımını durdur.
  - `G-R1` (8. hafta): < 100 tamamlanan analiz VEYA <%15 ikinci analiz oranı VEYA sıfır organik/davetsiz paylaşım -> durdur/yeniden değerlendir.
