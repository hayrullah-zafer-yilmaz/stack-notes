<template>
  <DiagramFrame caption="DPR tarzı yoğun getirmenin iki yarısı. Üstteki iş bir kez, önceden yapılır: her pasaj pasaj kodlayıcısından geçer ve vektörü bir indekse yazılır. Alttaki iş her soruda tekrarlanır: yalnızca soru kodlanır ve indeksten soru vektörüyle nokta çarpımı en büyük olan k pasaj istenir. Sayılar DPR makalesindeki kurulumdan alınmıştır (2020).">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="vcf1-title vcf1-desc">
      <title id="vcf1-title">Yoğun getirme: çevrimdışı indeksleme ve sorgu anı</title>
      <desc id="vcf1-desc">Üst sırada pasajlar, pasaj kodlayıcısı, 768 boyutlu pasaj vektörleri ve vektör indeksi soldan sağa oklarla bağlıdır. Alt sırada soru, soru kodlayıcısı ve soru vektörü vardır. Soru vektöründen indekse bir ok gider, indeksten de en yakın k pasajı gösteren kutuya bir ok iner.</desc>
      <defs>
        <marker id="vcf1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcf1-ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted t-start" x="20" y="22">Çevrimdışı: bir kez, önceden</text>
      <rect class="n" x="20" y="40" width="140" height="56" rx="6" />
      <text class="t-sm t-b" x="90" y="60">Pasajlar</text>
      <text class="t-xs t-muted" x="90" y="80">21 milyon × 100 sözcük</text>

      <rect class="n-info" x="190" y="40" width="140" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="260" y="60">Pasaj kodlayıcısı</text>
      <text class="t-xs t-mono t-on-info" x="260" y="80">E_P (BERT-base)</text>

      <rect class="n" x="360" y="40" width="140" height="56" rx="6" />
      <text class="t-sm t-b" x="430" y="60">Pasaj vektörleri</text>
      <text class="t-xs t-muted" x="430" y="80">her biri 768 boyut</text>

      <rect class="n-accent" x="560" y="40" width="140" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="630" y="60">Vektör indeksi</text>
      <text class="t-xs t-on-accent" x="630" y="80">FAISS (HNSW)</text>

      <path class="l" d="M160 68 H186" marker-end="url(#vcf1-ah)" />
      <path class="l" d="M330 68 H356" marker-end="url(#vcf1-ah)" />
      <path class="l" d="M500 68 H556" marker-end="url(#vcf1-ah)" />

      <path class="l l-thin l-dash" d="M20 134 H700" />

      <text class="t-xs t-muted t-start" x="20" y="166">Sorgu anında: her istekte</text>
      <rect class="n" x="20" y="184" width="140" height="56" rx="6" />
      <text class="t-sm t-b" x="90" y="204">Soru</text>
      <text class="t-xs t-muted" x="90" y="224">"Teslimat parası?"</text>

      <rect class="n-info" x="190" y="184" width="140" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="260" y="204">Soru kodlayıcısı</text>
      <text class="t-xs t-mono t-on-info" x="260" y="224">E_Q (BERT-base)</text>

      <rect class="n" x="360" y="184" width="140" height="56" rx="6" />
      <text class="t-sm t-b" x="430" y="204">Soru vektörü q</text>
      <text class="t-xs t-muted" x="430" y="224">768 boyut</text>

      <rect class="n-tip" x="560" y="184" width="140" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="630" y="204">En yakın k pasaj</text>
      <text class="t-xs t-on-tip" x="630" y="224">en büyük q · p</text>

      <path class="l" d="M160 212 H186" marker-end="url(#vcf1-ah)" />
      <path class="l" d="M330 212 H356" marker-end="url(#vcf1-ah)" />
      <path class="l-accent" d="M500 200 L585 100" marker-end="url(#vcf1-ah2)" />
      <path class="l" d="M660 96 V180" marker-end="url(#vcf1-ah)" />
      <text class="t-xs t-muted t-start" x="666" y="140">ara</text>
    </svg>
  </DiagramFrame>
</template>
