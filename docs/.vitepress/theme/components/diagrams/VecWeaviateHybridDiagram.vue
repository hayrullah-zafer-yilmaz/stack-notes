<template>
  <DiagramFrame caption="Sayfadaki örneğin sayılarıyla relativeScoreFusion. BM25 ve vektör sonuçları ayrı ayrı 0 ile 1 arasına ölçeklenir (en yüksek 1, en düşük 0), sonra alpha ile ağırlıklı toplanır. Alttaki çizgi alpha değiştikçe birinciliğin nasıl el değiştirdiğini gösterir: anahtar sözcük ağırlıklıyken d2, varsayılan 0.75'te d1, yalnızca vektörle d3 öne geçer.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vci8-title vci8-desc">
      <title id="vci8-title">Weaviate hibrit arama: alpha ile puan birleştirme</title>
      <desc id="vci8-desc">Solda BM25 puanları ve ölçeklenmiş halleri, sağda vektör benzerlikleri ve ölçeklenmiş halleri. Ortada alpha 0.75 için birleştirme formülü ve ilk üç sonuç. Altta 0'dan 1'e alpha çizgisi; 0'da d2, 0.5'te d2, 0.75'te d1, 1'de d3 birinci.</desc>
      <defs>
        <marker id="vci8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="20" width="200" height="130" rx="6" />
      <text class="t-sm t-b t-on-info" x="120" y="40">BM25 (anahtar sözcük)</text>
      <text class="t-xs t-mono t-on-info" x="120" y="68">d2  3.4 → 1.00</text>
      <text class="t-xs t-mono t-on-info" x="120" y="90">d1  2.1 → 0.41</text>
      <text class="t-xs t-mono t-on-info" x="120" y="112">d4  1.2 → 0.00</text>
      <text class="t-xs t-on-info" x="120" y="134">d3, d5: eşleşme yok</text>

      <rect class="n-accent" x="500" y="20" width="200" height="130" rx="6" />
      <text class="t-sm t-b t-on-accent" x="600" y="40">Vektör (kosinüs)</text>
      <text class="t-xs t-mono t-on-accent" x="600" y="64">d3 0.998 → 1.00</text>
      <text class="t-xs t-mono t-on-accent" x="600" y="84">d1 0.984 → 0.98</text>
      <text class="t-xs t-mono t-on-accent" x="600" y="104">d2 0.803 → 0.76</text>
      <text class="t-xs t-mono t-on-accent" x="600" y="124">d4 0.261 → 0.11</text>
      <text class="t-xs t-mono t-on-accent" x="600" y="142">d5 0.173 → 0.00</text>

      <path class="l" d="M220 85 H256" marker-end="url(#vci8-ah)" />
      <path class="l" d="M500 85 H464" marker-end="url(#vci8-ah)" />

      <rect class="n-strong" x="260" y="30" width="200" height="110" rx="6" />
      <text class="t-sm t-b" x="360" y="50">alpha = 0.75</text>
      <text class="t-xs t-mono" x="360" y="72">0.75·vektör + 0.25·bm25</text>
      <text class="t-xs t-mono" x="360" y="96">d1 0.84</text>
      <text class="t-xs t-mono" x="360" y="114">d2 0.82</text>
      <text class="t-xs t-mono" x="360" y="132">d3 0.75</text>

      <path class="l-axis" d="M100 220 H620" />
      <path class="l" d="M100 212 V228" />
      <path class="l" d="M360 212 V228" />
      <path class="l" d="M490 212 V228" />
      <path class="l" d="M620 212 V228" />
      <text class="t-xs t-mono" x="100" y="244">0</text>
      <text class="t-xs t-mono" x="360" y="244">0.5</text>
      <text class="t-xs t-mono" x="490" y="244">0.75</text>
      <text class="t-xs t-mono" x="620" y="244">1</text>
      <text class="t-sm t-b t-info" x="100" y="196">d2</text>
      <text class="t-sm t-b t-info" x="360" y="196">d2</text>
      <text class="t-sm t-b" x="490" y="196">d1</text>
      <text class="t-sm t-b t-accent" x="620" y="196">d3</text>
      <text class="t-xs t-muted" x="100" y="272">yalnızca BM25</text>
      <text class="t-xs t-muted" x="490" y="272">sunucu varsayılanı</text>
      <text class="t-xs t-muted" x="620" y="272">yalnızca vektör</text>
      <text class="t-xs t-muted t-start" x="20" y="176">birinci sıradaki belge:</text>
    </svg>
  </DiagramFrame>
</template>
