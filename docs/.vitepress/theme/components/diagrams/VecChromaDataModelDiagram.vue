<template>
  <DiagramFrame caption="Chroma'nın veri modeli iç içe üç kaptan oluşur. Kiracı (tenant) bir kullanıcıyı ya da ekibi, veritabanı (database) koleksiyonların mantıksal grubunu, koleksiyon ise asıl saklama ve sorgu birimini temsil eder. Koleksiyondaki her kayıt bir kimlik, bir gömme vektörü, isteğe bağlı üst veri ve isteğe bağlı bir belge metni taşır.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="vci2-title vci2-desc">
      <title id="vci2-title">Chroma veri modeli: kiracı, veritabanı, koleksiyon, kayıt</title>
      <desc id="vci2-desc">En dışta default_tenant adlı kiracı, içinde default_database adlı veritabanı, onun içinde notlar adlı koleksiyon. Koleksiyonda dört sütunlu bir tablo var: id, embedding, metadata ve document. Dört örnek satır gösterilir.</desc>

      <rect class="n-ghost" x="20" y="20" width="680" height="282" rx="8" />
      <text class="t-sm t-b t-start" x="36" y="38">Kiracı (tenant): default_tenant</text>
      <rect class="n-plain" x="40" y="54" width="640" height="236" rx="8" />
      <text class="t-sm t-b t-start" x="56" y="72">Veritabanı (database): default_database</text>
      <rect class="n-info" x="60" y="88" width="600" height="190" rx="8" />
      <text class="t-sm t-b t-start t-on-info" x="76" y="106">Koleksiyon: notlar · uzaklık: cosine · indeks: HNSW</text>

      <text class="t-xs t-b t-start t-on-info" x="76" y="134">id</text>
      <text class="t-xs t-b t-start t-on-info" x="120" y="134">embedding</text>
      <text class="t-xs t-b t-start t-on-info" x="262" y="134">metadata</text>
      <text class="t-xs t-b t-start t-on-info" x="490" y="134">document</text>
      <path class="l l-thin" d="M72 146 H648" />

      <text class="t-xs t-mono t-start t-on-info" x="76" y="164">n1</text>
      <text class="t-xs t-mono t-start t-on-info" x="120" y="164">[0.9, 0.1, 0.0]</text>
      <text class="t-xs t-mono t-start t-on-info" x="262" y="164">kategori=teknoloji yil=2024</text>
      <text class="t-xs t-start t-on-info" x="490" y="164">Python ile ilk program</text>

      <text class="t-xs t-mono t-start t-on-info" x="76" y="190">n2</text>
      <text class="t-xs t-mono t-start t-on-info" x="120" y="190">[0.8, 0.0, 0.3]</text>
      <text class="t-xs t-mono t-start t-on-info" x="262" y="190">kategori=teknoloji yil=2026</text>
      <text class="t-xs t-start t-on-info" x="490" y="190">Yapay zeka haftalık bülteni</text>

      <text class="t-xs t-mono t-start t-on-info" x="76" y="216">n3</text>
      <text class="t-xs t-mono t-start t-on-info" x="120" y="216">[0.1, 0.9, 0.1]</text>
      <text class="t-xs t-mono t-start t-on-info" x="262" y="216">kategori=spor yil=2026</text>
      <text class="t-xs t-start t-on-info" x="490" y="216">Derbi maçının özeti</text>

      <text class="t-xs t-mono t-start t-on-info" x="76" y="242">n4</text>
      <text class="t-xs t-mono t-start t-on-info" x="120" y="242">[0.0, 0.2, 0.9]</text>
      <text class="t-xs t-mono t-start t-on-info" x="262" y="242">kategori=yemek yil=2025</text>
      <text class="t-xs t-start t-on-info" x="490" y="242">Mercimek çorbası tarifi</text>

      <text class="t-xs t-start t-muted" x="76" y="266">where ile üst veriye, where_document ile belge metnine filtre uygulanır</text>
    </svg>
  </DiagramFrame>
</template>
