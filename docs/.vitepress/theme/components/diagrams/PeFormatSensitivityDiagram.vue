<template>
  <DiagramFrame caption="Sclar ve arkadaşlarının (2023) Tablo 1'inden bir satır. Dört sınıflı bir metin sınıflandırma görevinde (Super-NaturalInstructions, task280) alan adlarından sonraki iki nokta kaldırıldığında doğruluk 0,043'ten 0,826'ya çıktı. Anlam hiç değişmedi; yalnızca biçim değişti. Bu, en uç örneklerden biridir: çoğu görevde fark daha küçüktür, ama önceden hangi görevde büyük olacağını bilemezsiniz.">
    <svg viewBox="0 0 720 220" role="img" aria-labelledby="pec2-title pec2-desc">
      <title id="pec2-title">Tek bir biçim değişikliğinin doğruluğa etkisi</title>
      <desc id="pec2-desc">İki yatay çubuk. Üstteki "passage:" ve "answer:" yazımlı biçim için 0,043 doğruluk gösteren çok kısa bir çubuk. Alttaki iki noktasız "passage" ve "answer" biçimi için 0,826 doğruluk gösteren uzun bir çubuk.</desc>

      <path class="l-axis" d="M260 30 V170" />
      <path class="l-axis" d="M260 170 H680" />
      <text class="t-xs t-muted" x="260" y="190">0</text>
      <text class="t-xs t-muted" x="470" y="190">0,5</text>
      <text class="t-xs t-muted" x="680" y="190">1,0</text>
      <text class="t-xs t-muted" x="470" y="208">doğruluk</text>

      <text class="t-sm t-mono t-end" x="248" y="62">passage:{} answer:{}</text>
      <rect class="n-danger" x="260" y="50" width="18" height="24" rx="3" />
      <text class="t-sm t-b t-start" x="288" y="62">0,043</text>

      <text class="t-sm t-mono t-end" x="248" y="122">passage {} answer {}</text>
      <rect class="n-tip" x="260" y="110" width="347" height="24" rx="3" />
      <text class="t-sm t-b t-start" x="617" y="122">0,826</text>
    </svg>
  </DiagramFrame>
</template>
