<template>
  <DiagramFrame caption="Çift kodlayıcının iki kulesi. Sorgu ve belge birbirini hiç görmeden, ayrı ayrı vektöre çevrilir; aralarındaki tek temas, en sondaki benzerlik hesabıdır. Belge tarafı (kesikli çerçeve) sorgu gelmeden önce bir kez hesaplanıp indekse yazılabilir. İki kule aynı ağırlıkları paylaşabilir (Sentence-BERT) ya da ayrı ağırlıklara sahip olabilir (DPR).">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="vcf13-title vcf13-desc">
      <title id="vcf13-title">Çift kodlayıcı: iki ayrı kule ve sondaki benzerlik</title>
      <desc id="vcf13-desc">Solda sorgu kulesi: sorgu metni, kodlayıcı ve u vektörü yukarıdan aşağıya. Sağda belge kulesi: belge metni, kodlayıcı ve v vektörü; bu kule kesikli bir çerçeve içinde, önceden hesaplanır diye etiketlidir. İki vektörden çıkan oklar alttaki kosinüs benzerliği kutusunda birleşir ve 1,00 puanı çıkar.</desc>
      <defs>
        <marker id="vcf13-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="180" y="18">Sorgu anında</text>
      <rect class="n-ghost" x="400" y="6" width="300" height="230" rx="10" />
      <text class="t-sm t-b" x="550" y="22">Önceden, bir kez (indeksleme)</text>

      <rect class="n" x="60" y="36" width="240" height="44" rx="6" />
      <text class="t-sm" x="180" y="58">"Teslimat parası ne kadar?"</text>
      <path class="l" d="M180 80 V100" marker-end="url(#vcf13-ah)" />
      <rect class="n-info" x="60" y="104" width="240" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="180" y="124">Kodlayıcı</text>
      <text class="t-xs t-on-info" x="180" y="144">Transformer + havuzlama</text>
      <path class="l" d="M180 160 V180" marker-end="url(#vcf13-ah)" />
      <rect class="n-accent" x="60" y="184" width="240" height="40" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="180" y="204">u = [0,71  0,71  0]</text>

      <rect class="n" x="430" y="36" width="240" height="44" rx="6" />
      <text class="t-sm" x="550" y="58">"Kargo ücreti ... hesaplanır."</text>
      <path class="l" d="M550 80 V100" marker-end="url(#vcf13-ah)" />
      <rect class="n-info" x="430" y="104" width="240" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="550" y="124">Kodlayıcı</text>
      <text class="t-xs t-on-info" x="550" y="144">aynı ya da ayrı ağırlıklar</text>
      <path class="l" d="M550 160 V180" marker-end="url(#vcf13-ah)" />
      <rect class="n-accent" x="430" y="184" width="240" height="40" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="550" y="204">v = [0,71  0,71  0]</text>

      <path class="l" d="M180 224 V262 H286" marker-end="url(#vcf13-ah)" />
      <path class="l" d="M550 224 V262 H434" marker-end="url(#vcf13-ah)" />
      <rect class="n-tip" x="290" y="242" width="140" height="40" rx="6" />
      <text class="t-sm t-b t-on-tip" x="360" y="262">kosinüs(u, v)</text>
      <path class="l" d="M360 282 V298" marker-end="url(#vcf13-ah)" />
      <text class="t-lg" x="360" y="314">1,00</text>
    </svg>
  </DiagramFrame>
</template>
