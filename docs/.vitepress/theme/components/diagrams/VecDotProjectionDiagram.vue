<template>
  <DiagramFrame caption="Nokta çarpımının geometrik anlamı: b'nin a doğrultusundaki gölgesini (izdüşümünü) a'nın uzunluğuyla çarpmak. Burada a = (5, 0), b = (4, 3). b'nin a üzerine düşen gölgesi 4 birimdir ve a · b = 5 × 4 = 20 olur. Sayılarla hesap da aynı sonucu verir: 5 × 4 + 0 × 3 = 20. Gölge açıya, çarpım ise ayrıca iki okun uzunluğuna bağlıdır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcc12-title vcc12-desc">
      <title id="vcc12-title">Nokta çarpımı: gölge çarpı uzunluk</title>
      <desc id="vcc12-desc">a oku (5, 0) yatay, b oku (4, 3) yukarı doğru. b'nin ucundan a'ya inen kesikli dik çizgi, a üzerinde 4 birimlik bir gölge bırakır. Sağdaki kutuda: a · b = |a| × gölge = 5 × 4 = 20; sayılarla 5·4 + 0·3 = 20; b iki katına çıkarsa çarpım 40 olur.</desc>
      <defs>
        <marker id="vcc12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcc12-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-axis" d="M40 220 H330 M60 240 V40" />
      <path class="l-info" d="M60 220 L240 85" marker-end="url(#vcc12-ahi)" />
      <path class="l-accent" d="M60 220 H285" marker-end="url(#vcc12-ah)" />
      <path class="l l-dash" d="M240 85 V220" />
      <path class="l" d="M228 220 V208 H240" />
      <path class="l-tip" d="M60 246 H240 M60 240 V252 M240 240 V252" />
      <text class="t-sm t-tip" x="150" y="266">gölge = 4</text>
      <text class="t-b t-accent" x="300" y="204">a</text>
      <text class="t-b t-info" x="250" y="72">b</text>
      <text class="t-xs t-mono t-muted t-start" x="70" y="40">a = (5, 0)</text>
      <text class="t-xs t-mono t-muted t-start" x="70" y="58">b = (4, 3)</text>
      <path class="l" d="M100 220 A40 40 0 0 0 92 196" />
      <text class="t-sm" x="114" y="202">θ</text>

      <rect class="n" x="370" y="40" width="330" height="220" rx="6" />
      <text class="t-b" x="535" y="66">İki yoldan aynı sonuç</text>
      <text class="t-sm t-start" x="390" y="104">geometri</text>
      <text class="t-sm t-mono t-end" x="680" y="104">|a| × gölge = 5 × 4 = 20</text>
      <text class="t-sm t-start" x="390" y="140">sayılarla</text>
      <text class="t-sm t-mono t-end" x="680" y="140">5·4 + 0·3 = 20</text>
      <text class="t-sm t-start" x="390" y="176">açıyla</text>
      <text class="t-sm t-mono t-end" x="680" y="176">5 × 5 × 0,8 = 20</text>
      <path class="l l-thin" d="M390 200 H680" />
      <text class="t-xs t-warn" x="535" y="222">b'yi iki kat uzatın: yön aynı, çarpım 40</text>
      <text class="t-xs t-muted" x="535" y="242">kosinüs ise 0,8'de kalır</text>
    </svg>
  </DiagramFrame>
</template>
