# AdSense Approval & Policy-First Monetization Assessment

**Erişim Tarihi:** 2026-12-01  
**Resmî Kaynaklar:** Google AdSense Program Policies, Valuable Inventory / Low Value Content Rehberi, EU User Consent Policy & TCF v2.3 (`support.google.com/adsense`), Google Search Creating Helpful Content (`developers.google.com/search`).  
**Önceki İç Denetim:** `docs/adsense-content-quality-audit.md` (2026-11-04) & `docs/adsense-growth-operating-plan-2026-08-04.md`.

---

## 1. Güncel Resmî Politika Gereksinimleri (2025–2026)

1. **Valuable Inventory & Low-Value Content:**
   - Salt anahtar kelime hedefleyen, aynı şablonu değişken isimlerle çoğaltan (templated tool/calculator spam, doorway pages) veya ince/düzenlenmemiş AI metinler içeren siteler reddedilir.
   - Bu nedenle `D-012` ve `D-005`/`D-006` ile eski jenerik PDF/görsel araçları (410), şablon `/guides/` kümesi (301), `/ar/*` kopyaları (`noindex`) ve kapsam dışı 86 blog yazısı (`withheld`) temizlenmiştir.
2. **EU User Consent Policy & IAB TCF v2.3:**
   - **1 Mart 2026** itibarıyla EEA, Birleşik Krallık ve İsviçre trafiğine reklam sunmak için Google-sertifikalı **IAB TCF v2.3** uyumlu CMP zorunludur.
   - NovaTools'un kendi çerez paneli (`src/core/consent-manager.mjs`) yalnızca `necessary`, `analytics` ve `functional` kategorilerini yönetir; reklam onayını Google'ın AdSense Privacy & Messaging sertifikalı TCF mesajına bırakır (doğru ayrım).
3. **ads.txt & Doğru Kurulum:**
   - `ads.txt` ve `public/ads.txt` kök dizinde yayınlanır (`google.com, pub-5738022526587953, DIRECT, f08c47fec0942fa0`).
   - Onay gelmeden veya doğrulanmış slot ID'ler tanımlanmadan sahte manuel reklam slotları etkinleştirilmez (`manualInventoryEnabled: false`).
4. **Site İçi Politika Kısıtı (`D-014` — Kritik Yasal Kapı):**
   - `docs/research/reset-2026-11-27/turkiye-business-feasibility.md` uyarınca site sahibinin kamu çalışanı (657 md. 28) olup olmadığı netleşmeden ve mali müşavir / idare hukuku avukatı onayı alınmadan **hiçbir gelir/reklam etkinleştirilmemelidir**.
   - Ayrıca `Pre/Post Results Builder` sayfasında `AdsEligible: false` korunmaktadır; `src/core/ads/adsense-config.mjs` içine runtime koruması da eklenmelidir.

---

## 2. NovaTools Mevcut Envanter ve Başvuru Öncesi Denetim

| Kontrol Alanı | Mevcut Durum (2026-12-01) | Durum |
|---|---|---|
| Özgün ürün ve içerik odağı | 21 sertifikalı araç, 4 yayınlanmış özgün makale, 86 taslak/kapsam dışı makale derlemeden çıkarıldı | **HAZIR (Geliştirilebilir)** — Ana ürünün küresel rehber derinliği artırılmalı |
| Yasal & Güven Sayfaları | `about-us`, `contact`/`iletisim`, `privacy-policy`/`gizlilik-politikasi`, `terms-of-service`/`kullanim-kosullari`, `cookie-policy`, `disclaimer`, `security`, `kvkk-aydinlatma-metni`, yazar profilleri mevcut; `LPC` unvanı kaldırıldı (`D-011`) | **HAZIR** |
| Sitemap & Robots & Canonical | `dist/sitemap.xml` (49 temiz URL), `robots.txt`, canonical ve hreflang testlerle korunuyor | **HAZIR (CI doğrulamalı)** |
| Kırık bağlantılar & 404/410 | `lint:site-links` ve `audit:public-routes` PASSED; emekli araçlar Cloudflare Pages Functions ile `410 Gone` | **HAZIR (Canlı deploy sonrası curl doğrulaması gerekli — R-13)** |
| `ads.txt` & Consent | `public/ads.txt` geçerli satır içeriyor; özel çerez paneli reklam CMP'si iddiası taşımıyor | **KOD HAZIR — AdSense hesabı içi TCF v2.3 yayını sahip işlemi bekliyor** |
| Reklam yerleşimi / `manualInventoryEnabled` | `manualInventoryEnabled: false`; sahte slot ID yok; mobil sticky reklam engelli | **UYUMLU** |
| **Hukuki/Vergi Kapısı (`D-014`)** | 657 md. 28 + 20/B özelge / ticari kazanç durumu henüz sahip tarafından avukat/mali müşavire doğrulatılmadı | **BLOKLAYICI (Sahip Onayı Bekliyor)** |

**Sonuç:** Yeni niş (GN-01) eğitim/araştırma/değerlendirme alanındadır; YMYL tıbbi tanı veya hukuki tavsiye vermez, yüksek kaliteli rehber içerikle AdSense "Valuable Inventory" ilkesine en doğal uyan modeldir. Ancak **başvuru garantisi verilmez** ve `D-014` çözülmeden reklam açılmaz.
