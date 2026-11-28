<template>
  <DiagramFrame caption="Aynı üç vektöre pgvector'ün üç operatörüyle bakmak. q sorgu vektörü, a ona yakın ve kısa bir vektör, b ise yönü biraz farklı ama çok uzun bir vektör. L2 uzaklığı uçlar arasındaki çizgiye, kosinüs uzaklığı oklar arasındaki açıya bakar; ikisinde de a kazanır. Negatif iç çarpım, vektörün q yönündeki izdüşümünün uzunluğuna bakar; b uzun olduğu için o kazanır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcj1-title vcj1-desc">
      <title id="vcj1-title">pgvector operatörleri: aynı vektörler, üç farklı kazanan</title>
      <desc id="vcj1-desc">Üç panel. Solda L2 uzaklığı: q, a ve b noktaları; q ile a arasındaki kesikli çizgi kısa, q ile b arasındaki uzun. Ortada kosinüs uzaklığı: başlangıç noktasından çıkan q, a ve b okları; q ile a arasındaki açı küçük. Sağda negatif iç çarpım: q yönünde uzatılmış kesikli bir çizgi ve b'nin bu çizgi üzerindeki izdüşümü, a'nınkinden daha uzakta.</desc>
      <defs>
        <marker id="vcj1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcj1-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcj1-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b t-mono" x="120" y="24">&lt;-&gt;  L2 uzaklığı</text>
      <path class="l-axis" d="M40 240 H220" />
      <path class="l-axis" d="M40 240 V60" />
      <path class="l-dash l-tip" d="M160 170 L140 190" />
      <path class="l-dash l-warn" d="M160 170 L150 90" />
      <circle class="dot-accent" cx="160" cy="170" r="6" />
      <circle class="dot" cx="140" cy="190" r="6" />
      <circle class="dot" cx="150" cy="90" r="6" />
      <text class="t-b t-accent" x="178" y="168">q</text>
      <text class="t-b t-info" x="124" y="206">a</text>
      <text class="t-b t-warn" x="134" y="84">b</text>
      <text class="t-sm" x="120" y="266">uçlar arasındaki çizgi</text>
      <text class="t-xs t-tip" x="120" y="286">en yakın: a</text>

      <path class="n-ghost" d="M240 36 V290" />

      <text class="t-b t-mono" x="360" y="24">&lt;=&gt;  kosinüs uzaklığı</text>
      <path class="l-axis" d="M280 240 H460" />
      <path class="l-axis" d="M280 240 V60" />
      <path class="l-accent" d="M280 240 L400 180" marker-end="url(#vcj1-ah)" />
      <path class="l-info" d="M280 240 L380 200" marker-end="url(#vcj1-ahi)" />
      <path class="l-warn" d="M280 240 L390 100" marker-end="url(#vcj1-ahw)" />
      <path class="l-tip" d="M352 204 A80 80 0 0 0 354 210" />
      <text class="t-b t-accent" x="414" y="178">q</text>
      <text class="t-b t-info" x="392" y="212">a</text>
      <text class="t-b t-warn" x="398" y="94">b</text>
      <text class="t-sm" x="360" y="266">oklar arasındaki açı</text>
      <text class="t-xs t-tip" x="360" y="286">en yakın: a (açı yaklaşık 5°)</text>

      <path class="n-ghost" d="M480 36 V290" />

      <text class="t-b t-mono" x="600" y="24">&lt;#&gt;  negatif iç çarpım</text>
      <path class="l-axis" d="M520 240 H700" />
      <path class="l-axis" d="M520 240 V60" />
      <path class="l-dash l" d="M640 180 L690 155" />
      <path class="l-accent" d="M520 240 L640 180" marker-end="url(#vcj1-ah)" />
      <path class="l-info" d="M520 240 L620 200" marker-end="url(#vcj1-ahi)" />
      <path class="l-warn" d="M520 240 L630 100" marker-end="url(#vcj1-ahw)" />
      <path class="l-dash l-warn" d="M630 100 L664 168" />
      <path class="l-dash l-info" d="M620 200 L616 192" />
      <circle class="dot" cx="664" cy="168" r="4" />
      <circle class="dot" cx="616" cy="192" r="4" />
      <text class="t-b t-accent" x="648" y="196">q</text>
      <text class="t-b t-info" x="604" y="214">a</text>
      <text class="t-b t-warn" x="618" y="94">b</text>
      <text class="t-sm" x="600" y="266">q yönündeki izdüşüm × |q|</text>
      <text class="t-xs t-warn" x="600" y="286">en yakın: b (uzun olduğu için)</text>
    </svg>
  </DiagramFrame>
</template>
