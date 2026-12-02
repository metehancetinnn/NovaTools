# MVP & Evolution Roadmap (Gates 4–5)

**Tarih:** 2026-12-01  
**Mimari İlke:** Mevcut Vite MPA + Cloudflare Pages (`dist/`) yapısı korunur. Her faz küçük, test edilebilir ve geri alınabilir diff'ler içerir.

## Faz 0 — Temel Güvenilirlik ve Politika Sağlamlaştırma (Şimdi)
- Mevcut `pre-post-results` MVP'sindeki sessiz duplicate ID üzerine yazma riskini uyarı ile gider (`FR-03`).
- `D-014` uyumu için `adsense-config.mjs` içine `AdsEligible: false` rotalarını (`/tools/education/pre-post-results/`, `/tools/security/rlsproof/`) çalışma zamanı koruması olarak ekle.
- CI ve yerel Windows kalite kapılarını (ör. `audit-dependencies.mjs` Windows uyumluluğu) eksiksiz çalışır hale getir.

## Faz 1 — Küresel Anket & İstatistik Genişlemesi (Doğrulama Sinyali Pozitifse, 1–2 Hafta)
- **FR-04 (Metin Likert Eşleme):** Google Forms / Microsoft Forms / KoboToolbox metin ölçeklerini (İngilizce ve Türkçe yaygın kalıplar) otomatik algılayıp sayıya çeviren saf fonksiyonlar + birim testleri.
- **FR-05 (Paired t-test & Wilcoxon Signed-Rank):** Tarayıcı-yerel deterministik istatistik modülü (`paired-stats.mjs`); hem tek madde (Wilcoxon) hem bileşik/alt-ölçek (Paired t-test) seçenekleri, varsayım notları ve APA-uyumlu özet satırı.
- **FR-06 (PII-Temiz CSV Export):** İsim/e-posta sütunlarını çıkarıp anonim kodlu temiz veri seti indirme.
- **Hedef Kitle Genişletme Kopyası:** Sayfa açıklamasında ve meta bilgilerde yalnızca okul danışmanlarıyla sınırlı kalmadan öğretmenler, STK değerlendiricileri ve araştırmacılar için kullanım örneklerinin dürüstçe eklenmesi (ASCA/RAMP konumunu bozmadan).

## Faz 2 — İçerik Kümesi & Sinerjik İkinci Araç (Ay 2–3)
- 3 adet yüksek derinlikli özgün metodoloji makalesi (ör. *Paired t-test vs. Wilcoxon Signed-Rank for Pre/Post Likert Surveys*, *How to Match Anonymous Pre/Post Forms Without Breaking Privacy*, *Writing Measurable Objectives and Reverse-Scored Items*).
- **GN-06 (`item-analysis`):** Google Forms ve çoktan seçmeli sınav CSV'leri için tarayıcı-yerel Madde Güçlüğü, Ayırt Edicilik İndeksi ve Çeldirici Analizi aracı.

## Faz 3 — Gelir Motoru Aktivasyonu (Yalnızca D-014 Hukuki/Vergi Onayı Sonrası)
- Avukat & mali müşavir yazılı onayı + gerekiyorsa özelge sonrası:
  - Google AdSense'te TCF v2.3 sertifikalı CMP mesajının yayınlanması ve rehber sayfalarının dikkatli monetizasyonu.
  - Paddle MoR üzerinden $15–$29 Rapor & Şablon Paketi / Pro toplu analiz katmanı (mevcut `src/core/billing/entitlement-contract.mjs` ve `supabase` control-plane altyapısı hazır olduğunda).
