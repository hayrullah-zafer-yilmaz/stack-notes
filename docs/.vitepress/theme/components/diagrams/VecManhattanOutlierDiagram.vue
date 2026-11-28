<template>
  <DiagramFrame caption="Başlangıç noktasından y (1, 1, 1, 1) ve z (3, 0, 0, 0) noktalarına olan boyut farkları. y'de dört küçük fark, z'de tek bir büyük fark var. Manhattan farkları olduğu gibi toplar ve z'yi daha yakın bulur (3 &lt; 4). Öklid farkların karesini aldığı için tek büyük farkı çok daha ağır cezalandırır ve y'yi daha yakın bulur (2 &lt; 3).">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcc11-title vcc11-desc">
      <title id="vcc11-title">Tek büyük fark: Manhattan ve Öklid farklı karar verir</title>
      <desc id="vcc11-desc">İki çubuk grafiği. Solda y için dört boyutta birer birimlik dört çubuk. Sağda z için ilk boyutta üç birimlik tek çubuk. Altta tablo: y için Manhattan 4, Öklid 2; z için Manhattan 3, Öklid 3.</desc>

      <text class="t-b" x="160" y="22">y = (1, 1, 1, 1)</text>
      <path class="l-axis" d="M60 230 H260" />
      <rect class="n-info" x="70" y="190" width="32" height="40" rx="3" />
      <text class="t-xs t-muted" x="86" y="244">1.</text>
      <rect class="n-info" x="116" y="190" width="32" height="40" rx="3" />
      <text class="t-xs t-muted" x="132" y="244">2.</text>
      <rect class="n-info" x="162" y="190" width="32" height="40" rx="3" />
      <text class="t-xs t-muted" x="178" y="244">3.</text>
      <rect class="n-info" x="208" y="190" width="32" height="40" rx="3" />
      <text class="t-xs t-muted" x="224" y="244">4.</text>
      <text class="t-sm t-start" x="40" y="270">Manhattan 1+1+1+1 = 4</text>
      <text class="t-sm t-start" x="40" y="292">Öklid √(1+1+1+1) = 2</text>

      <text class="t-b" x="460" y="22">z = (3, 0, 0, 0)</text>
      <path class="l-axis" d="M360 230 H560" />
      <rect class="n-warn" x="370" y="110" width="32" height="120" rx="3" />
      <text class="t-xs t-muted" x="386" y="244">1.</text>
      <text class="t-xs t-muted" x="432" y="244">2.</text>
      <text class="t-xs t-muted" x="478" y="244">3.</text>
      <text class="t-xs t-muted" x="524" y="244">4.</text>
      <text class="t-sm t-start" x="340" y="270">Manhattan 3 = 3</text>
      <text class="t-sm t-start" x="340" y="292">Öklid √9 = 3</text>

      <rect class="n-plain" x="590" y="60" width="116" height="150" rx="6" />
      <text class="t-xs t-b" x="648" y="82">En yakını</text>
      <text class="t-xs t-muted" x="648" y="114">Manhattan</text>
      <text class="t-sm t-b t-warn" x="648" y="134">z</text>
      <text class="t-xs t-muted" x="648" y="166">Öklid</text>
      <text class="t-sm t-b t-info" x="648" y="186">y</text>
    </svg>
  </DiagramFrame>
</template>
