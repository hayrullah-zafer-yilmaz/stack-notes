<template>
  <DiagramFrame caption="Qdrant'ta bir koleksiyon noktalardan (point) oluşur. Her noktanın bir kimliği (64 bit işaretsiz tam sayı ya da UUID), bir ya da daha çok adlandırılmış vektörü ve JSON biçiminde bir payload'u vardır. Yoğun vektörler için HNSW grafı, seyrek vektörler için ayrı bir seyrek indeks, filtrelenecek payload alanları için de payload indeksleri kurulur.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vci3-title vci3-desc">
      <title id="vci3-title">Qdrant noktası: kimlik, adlandırılmış vektörler ve payload</title>
      <desc id="vci3-desc">Solda notlar koleksiyonu içinde bir nokta kartı: id 2, dense adlı yoğun vektör, sparse adlı seyrek vektör ve kategori ile yil alanlı payload. Sağda üç indeks kutusu: HNSW grafı, seyrek indeks ve payload indeksleri. Oklar her alanı ilgili indekse bağlar.</desc>
      <defs>
        <marker id="vci3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="20" width="410" height="262" rx="8" />
      <text class="t-sm t-b t-start" x="36" y="40">Koleksiyon: notlar</text>
      <rect class="n-strong" x="40" y="58" width="370" height="206" rx="6" />
      <text class="t-sm t-b t-start" x="56" y="78">Nokta (point)</text>
      <text class="t-xs t-mono t-start" x="56" y="104">id: 2</text>
      <text class="t-xs t-b t-start" x="56" y="132">vektörler (adlandırılmış)</text>
      <text class="t-xs t-mono t-start" x="72" y="152">"dense":  [0.8, 0.0, 0.3]</text>
      <text class="t-xs t-mono t-start" x="72" y="172">"sparse": 17→0.4, 902→1.1</text>
      <text class="t-xs t-b t-start" x="56" y="204">payload (JSON)</text>
      <text class="t-xs t-mono t-start" x="72" y="224">"kategori": "teknoloji"</text>
      <text class="t-xs t-mono t-start" x="72" y="244">"yil": 2026</text>

      <rect class="n-accent" x="480" y="40" width="220" height="60" rx="6" />
      <text class="t-sm t-b t-on-accent" x="590" y="60">HNSW grafı</text>
      <text class="t-xs t-on-accent" x="590" y="82">her yoğun vektör için ayrı</text>

      <rect class="n-info" x="480" y="120" width="220" height="60" rx="6" />
      <text class="t-sm t-b t-on-info" x="590" y="140">Seyrek indeks</text>
      <text class="t-xs t-on-info" x="590" y="162">ters indeks, ölçü hep Dot</text>

      <rect class="n-tip" x="480" y="200" width="220" height="60" rx="6" />
      <text class="t-sm t-b t-on-tip" x="590" y="220">Payload indeksleri</text>
      <text class="t-xs t-on-tip" x="590" y="242">keyword · integer · datetime ...</text>

      <path class="l" d="M260 152 H360 V70 H476" marker-end="url(#vci3-ah)" />
      <path class="l" d="M270 172 H380 V150 H476" marker-end="url(#vci3-ah)" />
      <path class="l" d="M260 224 H476" marker-end="url(#vci3-ah)" />
    </svg>
  </DiagramFrame>
</template>
