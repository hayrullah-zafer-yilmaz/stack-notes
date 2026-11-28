<template>
  <DiagramFrame caption="Aynı terimi iki kez (tf = 2) içeren, ama uzunlukları farklı dört belge; ortalama belge uzunluğu 10 terim, k1 = 1,2. b = 0 iken uzunluk hiç önemli değildir. b = 1 iken tam uzunluk düzeltmesi yapılır: ortalamanın yarısı kadar kısa belge ödüllendirilir, dört katı uzun belge cezalandırılır. Varsayılan b = 0,75 ikisinin arasında kalır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcf8-title vcf8-desc">
      <title id="vcf8-title">BM25 b parametresi ve belge uzunluğu</title>
      <desc id="vcf8-desc">Dört grup çubuk: 5, 10, 20 ve 40 terimlik belgeler. Her grupta b eşittir 0, 0,75 ve 1 için üç çubuk var. b sıfırken bütün çubuklar 1,375 yüksekliğindedir. b büyüdükçe 5 terimlik belgenin çubuğu uzar, 20 ve 40 terimlik belgelerin çubukları kısalır. 10 terimlik ortalama belgede üç çubuk eşittir.</desc>
      <path class="l-axis" d="M90 250 H690" />
      <path class="l-axis" d="M90 250 V40" />
      <path class="l l-thin" d="M84 250 H90" />
      <text class="t-xs t-muted t-end" x="78" y="250">0</text>
      <path class="l l-thin" d="M84 200 H90" />
      <text class="t-xs t-muted t-end" x="78" y="200">0,5</text>
      <path class="l l-thin" d="M84 150 H90" />
      <text class="t-xs t-muted t-end" x="78" y="150">1</text>
      <path class="l l-thin" d="M84 100 H90" />
      <text class="t-xs t-muted t-end" x="78" y="100">1,5</text>
      <text class="t-xs t-muted" x="36" y="26">katkı</text>
      <rect class="n" x="119" y="112.5" width="30" height="137.5" rx="2" />
      <text class="t-xs t-muted" x="134" y="103.5">1,38</text>
      <rect class="n-accent" x="155" y="90.0" width="30" height="160.0" rx="2" />
      <text class="t-xs t-muted" x="170" y="81.0">1,60</text>
      <rect class="n-tip" x="191" y="80.8" width="30" height="169.2" rx="2" />
      <text class="t-xs t-muted" x="206" y="71.8">1,69</text>
      <text class="t-sm" x="170" y="268">5 terim</text>
      <rect class="n" x="269" y="112.5" width="30" height="137.5" rx="2" />
      <text class="t-xs t-muted" x="284" y="103.5">1,38</text>
      <rect class="n-accent" x="305" y="112.5" width="30" height="137.5" rx="2" />
      <text class="t-xs t-muted" x="320" y="103.5">1,38</text>
      <rect class="n-tip" x="341" y="112.5" width="30" height="137.5" rx="2" />
      <text class="t-xs t-muted" x="356" y="103.5">1,38</text>
      <text class="t-sm" x="320" y="268">10 terim</text>
      <rect class="n" x="419" y="112.5" width="30" height="137.5" rx="2" />
      <text class="t-xs t-muted" x="434" y="103.5">1,38</text>
      <rect class="n-accent" x="455" y="142.7" width="30" height="107.3" rx="2" />
      <text class="t-xs t-muted" x="470" y="133.7">1,07</text>
      <rect class="n-tip" x="491" y="150.0" width="30" height="100.0" rx="2" />
      <text class="t-xs t-muted" x="506" y="141.0">1,00</text>
      <text class="t-sm" x="470" y="268">20 terim</text>
      <rect class="n" x="569" y="112.5" width="30" height="137.5" rx="2" />
      <text class="t-xs t-muted" x="584" y="103.5">1,38</text>
      <rect class="n-accent" x="605" y="175.4" width="30" height="74.6" rx="2" />
      <text class="t-xs t-muted" x="620" y="166.4">0,75</text>
      <rect class="n-tip" x="641" y="185.3" width="30" height="64.7" rx="2" />
      <text class="t-xs t-muted" x="656" y="176.3">0,65</text>
      <text class="t-sm" x="620" y="268">40 terim</text>
      <text class="t-xs t-muted" x="390" y="288">belge uzunluğu (ortalama 10)</text>
      <rect class="n" x="470" y="14" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="490" y="21">b = 0</text>
      <rect class="n-accent" x="546" y="14" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="566" y="21">b = 0,75</text>
      <rect class="n-tip" x="622" y="14" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="642" y="21">b = 1</text>
    </svg>
  </DiagramFrame>
</template>
