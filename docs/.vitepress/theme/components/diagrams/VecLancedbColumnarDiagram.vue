<template>
  <DiagramFrame caption="Aynı dört satırlık tablo iki düzende. Satır düzeninde bir satırın bütün alanları yan yana durur, bu yüzden yalnızca yil sütununa bakmak için bile her satırın tamamı okunur. Lance'in sütunlu düzeninde her sütun ayrı durur: filtre önce yalnızca yil ve kategori sütunlarını okur, vektör sütunundan da yalnızca filtreyi geçen satırların vektörleri alınır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vci11-title vci11-desc">
      <title id="vci11-title">Satır düzeni ile sütunlu düzen</title>
      <desc id="vci11-desc">Solda satır düzeni: dört satır, her biri id, vector, kategori ve yil alanlarını yan yana taşır. Sağda sütunlu düzen: id, yil, kategori ve vector sütunları ayrı bloklar halinde. yil ve kategori sütunları vurgulu, vector sütununda yalnızca filtreyi geçen satır vurgulu.</desc>

      <text class="t-b" x="180" y="24">Satır düzeni</text>
      <rect class="n" x="20" y="44" width="320" height="40" rx="4" />
      <text class="t-xs t-mono t-start" x="32" y="64">1 · [0.9,0.1,0.0] · teknoloji · 2024</text>
      <rect class="n" x="20" y="92" width="320" height="40" rx="4" />
      <text class="t-xs t-mono t-start" x="32" y="112">2 · [0.8,0.0,0.3] · teknoloji · 2026</text>
      <rect class="n" x="20" y="140" width="320" height="40" rx="4" />
      <text class="t-xs t-mono t-start" x="32" y="160">3 · [0.1,0.9,0.1] · spor · 2026</text>
      <rect class="n" x="20" y="188" width="320" height="40" rx="4" />
      <text class="t-xs t-mono t-start" x="32" y="208">4 · [0.0,0.2,0.9] · yemek · 2025</text>
      <text class="t-xs t-muted" x="180" y="252">filtre için her satır baştan sona okunur</text>

      <text class="t-b" x="540" y="24">Sütunlu düzen (Lance)</text>
      <rect class="n" x="380" y="44" width="50" height="184" rx="4" />
      <text class="t-xs t-b" x="405" y="58">id</text>
      <text class="t-xs t-mono" x="405" y="88">1</text>
      <text class="t-xs t-mono" x="405" y="118">2</text>
      <text class="t-xs t-mono" x="405" y="148">3</text>
      <text class="t-xs t-mono" x="405" y="178">4</text>

      <rect class="n-accent" x="440" y="44" width="60" height="184" rx="4" />
      <text class="t-xs t-b t-on-accent" x="470" y="58">yil</text>
      <text class="t-xs t-mono t-on-accent" x="470" y="88">2024</text>
      <text class="t-xs t-mono t-on-accent" x="470" y="118">2026</text>
      <text class="t-xs t-mono t-on-accent" x="470" y="148">2026</text>
      <text class="t-xs t-mono t-on-accent" x="470" y="178">2025</text>

      <rect class="n-accent" x="510" y="44" width="80" height="184" rx="4" />
      <text class="t-xs t-b t-on-accent" x="550" y="58">kategori</text>
      <text class="t-xs t-mono t-on-accent" x="550" y="88">teknoloji</text>
      <text class="t-xs t-mono t-on-accent" x="550" y="118">teknoloji</text>
      <text class="t-xs t-mono t-on-accent" x="550" y="148">spor</text>
      <text class="t-xs t-mono t-on-accent" x="550" y="178">yemek</text>

      <rect class="n" x="600" y="44" width="100" height="184" rx="4" />
      <text class="t-xs t-b" x="650" y="58">vector</text>
      <text class="t-xs t-mono t-muted" x="650" y="88">[0.9,0.1,0.0]</text>
      <rect class="n-tip" x="606" y="104" width="88" height="28" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="650" y="118">[0.8,0.0,0.3]</text>
      <text class="t-xs t-mono t-muted" x="650" y="148">[0.1,0.9,0.1]</text>
      <text class="t-xs t-mono t-muted" x="650" y="178">[0.0,0.2,0.9]</text>
      <text class="t-xs t-muted" x="540" y="252">yil ≥ 2025 ve kategori = teknoloji: yalnızca 2. satırın vektörü okunur</text>
    </svg>
  </DiagramFrame>
</template>
