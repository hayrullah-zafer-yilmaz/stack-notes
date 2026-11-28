<template>
  <DiagramFrame caption="Python'da Nokta(3, 4) çağrısının iki aşaması. Önce __new__ sınıfla ve argümanlarla çağrılır, nesneyi oluşturup döndürür. Dönen nesne sınıfın bir örneğiyse Python aynı nesneyi self olarak __init__'e verir; __init__ alanları doldurur ve None döndürür. Örnek değilse __init__ atlanır. Her iki durumda da çağırana __new__'un döndürdüğü nesne verilir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="c401b-title c401b-desc">
      <title id="c401b-title">Python'da __new__ ve __init__ ile iki aşamalı oluşturma</title>
      <desc id="c401b-desc">Soldaki Nokta(3, 4) çağrısından bir ok __new__(cls, 3, 4) kutusuna gider. Oradan bir ok "dönen nesne cls'nin örneği mi?" sorusuna gider. Evet oku aşağıdaki __init__(self, 3, 4) kutusuna, hayır oku sağdaki "__init__ atlanır" kutusuna iner. İki yol da en altta, çağıranın nesneyi aldığı kutuda birleşir.</desc>
      <defs>
        <marker id="c401b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="44" width="124" height="44" rx="8" />
      <text class="t-sm t-mono t-b" x="82" y="66">Nokta(3, 4)</text>

      <rect class="n-accent" x="176" y="34" width="196" height="64" rx="8" />
      <text class="t-sm t-mono t-on-accent" x="274" y="56">1. __new__(cls, 3, 4)</text>
      <text class="t-xs t-on-accent" x="274" y="80">nesneyi oluşturur</text>

      <rect class="n-strong" x="404" y="34" width="150" height="64" rx="8" />
      <text class="t-xs" x="479" y="56">dönen nesne</text>
      <text class="t-xs t-b" x="479" y="78">cls'nin örneği mi?</text>

      <rect class="n-warn" x="586" y="44" width="120" height="44" rx="8" />
      <text class="t-xs t-mono t-on-warn" x="646" y="66">__init__ atlanır</text>

      <rect class="n-info" x="364" y="136" width="230" height="64" rx="8" />
      <text class="t-sm t-mono t-on-info" x="479" y="158">2. __init__(self, 3, 4)</text>
      <text class="t-xs t-on-info" x="479" y="182">alanları doldurur, None döndürür</text>

      <rect class="n-tip" x="60" y="136" width="230" height="64" rx="8" />
      <text class="t-sm t-mono t-on-tip" x="175" y="158">3. n = Nokta(3, 4)</text>
      <text class="t-xs t-on-tip" x="175" y="182">çağıran nesneyi alır</text>

      <path class="l" d="M144 66 H174" marker-end="url(#c401b-ah)" />
      <path class="l" d="M372 66 H402" marker-end="url(#c401b-ah)" />
      <path class="l" d="M554 66 H584" marker-end="url(#c401b-ah)" />
      <text class="t-xs t-muted" x="570" y="54">hayır</text>
      <path class="l" d="M479 98 V134" marker-end="url(#c401b-ah)" />
      <text class="t-xs t-muted t-start" x="486" y="116">evet</text>
      <path class="l" d="M364 168 H292" marker-end="url(#c401b-ah)" />
      <path class="l l-dash" d="M646 88 V236 H175 V202" marker-end="url(#c401b-ah)" />
      <text class="t-xs t-muted" x="410" y="250">__init__ olmadan da __new__'un döndürdüğü nesne çağırana gider</text>
    </svg>
  </DiagramFrame>
</template>
