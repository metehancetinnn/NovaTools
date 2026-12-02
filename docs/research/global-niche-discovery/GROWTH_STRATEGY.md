# Growth Strategy — Organic Discovery, Validation & Retention

**Tarih:** 2026-12-01  
**Politika:** Zero spam, zero fake backlinks, zero doorway pages, sıfır teşvikli tıklama.

---

## 1. Aşama 1 — Problem Doğrulama & İlk Çekirdek Kitle (Hafta 0–8)
Mevcut `docs/research/growth-experiments.md` (`G-R0`, `G-R1`, `G-R2`) protokolü genişletilmiş hedef kitleyle yürütülür:
1. **Doğrudan Kullanıcı Görüşmeleri (`G-R0`):**
   - ABD okul danışmanları (`r/schoolcounseling`, izin veren Facebook grupları), küresel öğretmenler (`r/Teachers`) ve STK/araştırmacılar (`r/AskStatistics`, `r/research`) ile araç bağlantısı atmadan iş akışı ve acı noktası doğrulaması.
2. **Dürüst Topluluk Lansmanı (`G-R1`):**
   - Kuralların izin verdiği topluluklarda (ör. *Show/Share* günleri, `AlternativeTo`, eğitim teknolojisi bültenleri, Teachers Pay Teachers ücretsiz bağlantı kaydı) sıfır hesap gerektiren tarayıcı-yerel çözümü paylaşmak.
3. **Paralel Türkiye Testi (`G-R2`):**
   - Türkiye'deki rehber öğretmen ve akademisyen çevrelerinde tek sayfalık Türkçe ön-test/son-test & Likert prototipine olan gerçek talebi ölçmek (okul/öğrenci verisi kullanmadan).

---

## 2. Aşama 2 — İçerik Otoritesi ve Organik SEO Kümesi (Ay 2–6)
Google'ın *People-First Content* rehberine uygun olarak **az sayıda ama referans niteliğinde** küme sayfalar:
- **Küme Merkezi:** `/tools/education/pre-post-results/` (ana araç + indirilebilir temiz örnek CSV şablonları).
- **Destekleyici Derin Rehberler (`src/blog/articles/`):**
  1. *Paired t-test vs. Wilcoxon Signed-Rank for Pre/Post Likert Surveys (With Worked Examples)*
  2. *How to Design Anonymous Participant Codes in Google Forms & KoboToolbox Without Losing 30% of Matches*
  3. *FERPA, GDPR & KVKK-Safe Survey Analysis: Why Client-Side Browser Processing Matters*
- **İç Bağlantı Mimarisi:** Her rehber makale doğrudan araca bağlanır; araç içindeki uyarılar (ör. küçük örneklem uyarısı, ters madde açıklaması) ilgili metodoloji rehberine köprü kurar.

---

## 3. Aşama 3 — Tekrar Ziyaret, Geri Bildirim ve Küresel Yerelleştirme (Ay 6+)
- **Retention Mekanizması:** Kaydedilebilir yerel `.prepost.json` proje dosyası, bir sonraki ders/atölye döngüsünde kullanıcıyı şablon ayarlarını yeniden yapmadan geri getirir.
- **Search Console Geri Bildirim Döngüsü:** Search Console erişimi sağlandığında pozisyon 4–15 arası yüksek gösterimli sorgular belirlenip snippet ve örnek derinliği iyileştirilir.
- **Küresel Dil Genişlemesi:** Yalnızca EN ve TR'de gerçek organik çekiş görüldükten sonra İspanyolca (LatAm/İspanya), Almanca ve Fransızca için tam yerelleştirilmiş (otomatik kopya değil, editoryal çevirili) sürümler değerlendirilir.
