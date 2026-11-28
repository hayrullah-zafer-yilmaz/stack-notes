<template>
  <DiagramFrame caption="a (3, 4) ile e (6, 8) aynı yöndedir; e yalnızca iki kat uzundur. b (4, 3) ile ikisi arasındaki açı aynıdır, bu yüzden kosinüs benzerliği ikisi için de 0,96 çıkar. Öklid uzaklığı ise noktaların konumuna baktığı için e'yi b'den çok daha uzak bulur. Uzun ve kısa metinleri karşılaştırırken kosinüsün bu özelliği işe yarar.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="vcc5-title vcc5-desc">
      <title id="vcc5-title">Kosinüs uzunluğa bakmaz, Öklid bakar</title>
      <desc id="vcc5-desc">Kareli düzlemde a (3, 4), e (6, 8) ve b (4, 3) okları. a ile e aynı doğru üzerinde. Sağdaki kutuda: kosinüs(a, b) = 0,96, kosinüs(e, b) = 0,96; Öklid(a, b) = 1,41, Öklid(e, b) = 5,39.</desc>
      <defs>
        <marker id="vcc5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcc5-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcc5-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="n-ghost" d="M90 40 V280 M120 40 V280 M150 40 V280 M180 40 V280 M210 40 V280 M240 40 V280 M270 40 V280 M300 40 V280 M60 250 H300 M60 220 H300 M60 190 H300 M60 160 H300 M60 130 H300 M60 100 H300 M60 70 H300 M60 40 H300" />
      <path class="l-axis" d="M60 280 H300" />
      <path class="l-axis" d="M60 280 V40" />
      <text class="t-xs t-muted" x="150" y="294">3</text>
      <text class="t-xs t-muted" x="240" y="294">6</text>
      <text class="t-xs t-muted" x="48" y="160">4</text>
      <text class="t-xs t-muted" x="48" y="40">8</text>

      <path class="l-info" d="M60 280 L240 40" marker-end="url(#vcc5-ahi)" />
      <path class="l-accent" d="M60 280 L150 160" marker-end="url(#vcc5-ah)" />
      <path class="l-warn" d="M60 280 L180 190" marker-end="url(#vcc5-ahw)" />
      <path class="l l-dash l-thin" d="M150 160 L180 190 M240 40 L180 190" />

      <text class="t-sm t-mono t-accent t-end" x="140" y="150">a (3, 4)</text>
      <text class="t-sm t-mono t-info t-start" x="252" y="40">e (6, 8)</text>
      <text class="t-sm t-mono t-warn t-start" x="192" y="198">b (4, 3)</text>

      <rect class="n" x="360" y="50" width="340" height="210" rx="6" />
      <text class="t-b" x="530" y="76">b'ye göre karşılaştırma</text>
      <text class="t-sm t-start" x="380" y="110">kosinüs(a, b)</text>
      <text class="t-sm t-mono t-b t-end" x="680" y="110">0,96</text>
      <text class="t-sm t-start" x="380" y="136">kosinüs(e, b)</text>
      <text class="t-sm t-mono t-b t-end" x="680" y="136">0,96</text>
      <text class="t-xs t-tip t-start" x="380" y="160">aynı: uzunluk hesaba girmez</text>
      <text class="t-sm t-start" x="380" y="196">Öklid(a, b)</text>
      <text class="t-sm t-mono t-b t-end" x="680" y="196">1,41</text>
      <text class="t-sm t-start" x="380" y="222">Öklid(e, b)</text>
      <text class="t-sm t-mono t-b t-end" x="680" y="222">5,39</text>
      <text class="t-xs t-warn t-start" x="380" y="246">farklı: konum hesaba girer</text>
    </svg>
  </DiagramFrame>
</template>
