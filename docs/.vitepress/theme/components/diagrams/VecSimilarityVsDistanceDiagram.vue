<template>
  <DiagramFrame caption="Aynı iki vektöre iki farklı soru sorulabilir. Solda vektörleri başlangıç noktasından çıkan oklar olarak görüyorsunuz: benzerlik ölçüsü oklar arasındaki açıya bakar ve açı küçüldükçe büyür. Sağda aynı vektörleri birer nokta olarak görüyorsunuz: uzaklık ölçüsü noktaları birleştiren çizginin uzunluğuna bakar ve noktalar yaklaştıkça küçülür.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcc1-title vcc1-desc">
      <title id="vcc1-title">Benzerlik ve uzaklık: iki bakış açısı</title>
      <desc id="vcc1-desc">Solda iki eksen ve başlangıç noktasından çıkan a ve b okları; aralarındaki θ açısı bir yayla gösterilmiş. Altında "küçük açı, yüksek benzerlik" yazıyor. Sağda aynı eksenlerde a ve b noktaları ve aralarında kesikli bir d çizgisi; altında "kısa çizgi, küçük uzaklık" yazıyor.</desc>
      <defs>
        <marker id="vcc1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcc1-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="190" y="22">Benzerlik: yöne bakar</text>
      <path class="l-axis" d="M60 240 H320" />
      <path class="l-axis" d="M60 240 V48" />
      <path class="l-accent" d="M60 240 L258 121" marker-end="url(#vcc1-ah)" />
      <path class="l-info" d="M60 240 L218 72" marker-end="url(#vcc1-ahi)" />
      <text class="t-b t-accent" x="274" y="114">a</text>
      <text class="t-b t-info" x="226" y="58">b</text>
      <path class="l" d="M120 204 A70 70 0 0 0 108 189" />
      <text class="t-sm" x="134" y="183">θ</text>
      <text class="t-sm" x="190" y="266">küçük açı → yüksek benzerlik</text>
      <text class="t-xs t-muted" x="190" y="286">büyük sayı daha iyidir</text>

      <path class="n-ghost" d="M360 36 V286" />

      <text class="t-b" x="550" y="22">Uzaklık: konuma bakar</text>
      <path class="l-axis" d="M420 240 H680" />
      <path class="l-axis" d="M420 240 V48" />
      <path class="l-dash l" d="M540 110 L620 170" />
      <circle class="dot-accent" cx="540" cy="110" r="7" />
      <circle class="dot" cx="620" cy="170" r="7" />
      <text class="t-b t-accent" x="526" y="92">a</text>
      <text class="t-b t-info" x="636" y="186">b</text>
      <text class="t-sm" x="592" y="128">d</text>
      <text class="t-sm" x="550" y="266">kısa çizgi → küçük uzaklık</text>
      <text class="t-xs t-muted" x="550" y="286">küçük sayı daha iyidir</text>
    </svg>
  </DiagramFrame>
</template>
