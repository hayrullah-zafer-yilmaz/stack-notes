<template>
  <DiagramFrame caption="Batch içi negatifler. Üç sorunun ve üç doğru pasajın vektörlerinden 3 × 3'lük bir benzerlik matrisi çıkar. Köşegendeki hücreler doğru eşleşmelerdir; aynı satırdaki diğer hücreler, başka soruların pasajlarıdır ve bedavaya negatif olarak kullanılır. Sağdaki sütun, BM25'in bulduğu ve s1'e çok benzeyen bir zor negatiftir: s1 satırında doğru pasajdan bile yüksek puan alır, bu yüzden modele en çok şeyi o öğretir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="vcf2-title vcf2-desc">
      <title id="vcf2-title">Batch içi negatiflerle benzerlik matrisi</title>
      <desc id="vcf2-desc">Satırlarda s1, s2, s3 soruları, sütunlarda p1, p2, p3 pasajları olan bir tablo. Köşegen hücreler 0,74, 0,74 ve 0,83 değerleriyle yeşil işaretlidir. Köşegen dışındaki hücreler 0,10 ile 0,27 arasındadır. Ayrı bir dördüncü sütun zor negatifi gösterir: s1 için 0,78, s2 için 0,23, s3 için 0,08.</desc>

      <text class="t-sm t-b" x="285" y="22">Batch'teki doğru pasajlar</text>
      <text class="t-sm t-b t-warn" x="535" y="22">+ zor negatif</text>

      <text class="t-sm t-mono" x="195" y="48">p1</text>
      <text class="t-sm t-mono" x="285" y="48">p2</text>
      <text class="t-sm t-mono" x="375" y="48">p3</text>
      <text class="t-sm t-mono t-warn" x="535" y="48">BM25 negatifi</text>

      <text class="t-sm t-mono t-end" x="138" y="82">s1</text>
      <text class="t-sm t-mono t-end" x="138" y="128">s2</text>
      <text class="t-sm t-mono t-end" x="138" y="174">s3</text>

      <rect class="n-tip" x="150" y="60" width="90" height="44" rx="4" />
      <text class="t-b t-on-tip" x="195" y="82">0,74</text>
      <rect class="n" x="240" y="60" width="90" height="44" rx="4" />
      <text class="t-muted" x="285" y="82">0,26</text>
      <rect class="n" x="330" y="60" width="90" height="44" rx="4" />
      <text class="t-muted" x="375" y="82">0,10</text>

      <rect class="n" x="150" y="106" width="90" height="44" rx="4" />
      <text class="t-muted" x="195" y="128">0,27</text>
      <rect class="n-tip" x="240" y="106" width="90" height="44" rx="4" />
      <text class="t-b t-on-tip" x="285" y="128">0,74</text>
      <rect class="n" x="330" y="106" width="90" height="44" rx="4" />
      <text class="t-muted" x="375" y="128">0,19</text>

      <rect class="n" x="150" y="152" width="90" height="44" rx="4" />
      <text class="t-muted" x="195" y="174">0,13</text>
      <rect class="n" x="240" y="152" width="90" height="44" rx="4" />
      <text class="t-muted" x="285" y="174">0,16</text>
      <rect class="n-tip" x="330" y="152" width="90" height="44" rx="4" />
      <text class="t-b t-on-tip" x="375" y="174">0,83</text>

      <rect class="n-warn" x="480" y="60" width="110" height="44" rx="4" />
      <text class="t-b t-on-warn" x="535" y="82">0,78</text>
      <rect class="n-ghost" x="480" y="106" width="110" height="44" rx="4" />
      <text class="t-muted" x="535" y="128">0,23</text>
      <rect class="n-ghost" x="480" y="152" width="110" height="44" rx="4" />
      <text class="t-muted" x="535" y="174">0,08</text>

      <rect class="n-tip" x="150" y="214" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="170" y="221">doğru eşleşme (pozitif)</text>
      <rect class="n" x="330" y="214" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="350" y="221">batch içi negatif</text>
      <rect class="n-warn" x="480" y="214" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="500" y="221">zor negatif</text>
    </svg>
  </DiagramFrame>
</template>
