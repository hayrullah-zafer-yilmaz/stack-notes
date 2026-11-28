<template>
  <DiagramFrame caption="JavaScript'te p nesnesinin metotları kendisinde değil, prototipi olan Nokta.prototype üzerindedir. Yayma sözdizimi, Object.assign ve structuredClone yalnızca p'nin kendi özelliklerini yeni bir düz nesneye taşır. Kopyanın prototipi doğrudan Object.prototype olur; uzunluk metodu ve instanceof bağı kaybolur.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="c405c-title c405c-desc">
      <title id="c405c-title">JavaScript kopyaları prototipi kaybeder</title>
      <desc id="c405c-desc">Solda p nesnesi x ve y özelliklerini taşıyor; prototip bağı Nokta.prototype'a, oradan Object.prototype'a gidiyor. Sağda yayma ya da structuredClone ile üretilen kopya aynı x ve y özelliklerini taşıyor, ama prototip bağı doğrudan Object.prototype'a gidiyor.</desc>
      <defs>
        <marker id="c405c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c405c-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="290" y="20" width="140" height="40" rx="6" />
      <text class="t-xs t-mono" x="360" y="44">Object.prototype</text>

      <rect class="n-info" x="100" y="100" width="180" height="56" rx="8" />
      <text class="t-xs t-b t-on-info" x="190" y="122">Nokta.prototype</text>
      <text class="t-xs t-mono t-on-info" x="190" y="142">uzunluk(), kopyala()</text>

      <rect class="n-tip" x="100" y="200" width="180" height="56" rx="8" />
      <text class="t-xs t-mono t-b t-on-tip" x="190" y="222">p = new Nokta(3, 4)</text>
      <text class="t-xs t-mono t-on-tip" x="190" y="242">x: 3, y: 4</text>

      <rect class="n-warn" x="430" y="200" width="240" height="56" rx="8" />
      <text class="t-xs t-mono t-b t-on-warn" x="550" y="222">{ ...p }, structuredClone(p)</text>
      <text class="t-xs t-mono t-on-warn" x="550" y="242">x: 3, y: 4</text>

      <path class="l" d="M190 200 V160" marker-end="url(#c405c-ah)" />
      <text class="t-xs t-mono t-muted t-start" x="200" y="184">[[Prototype]]</text>
      <path class="l" d="M230 100 L316 64" marker-end="url(#c405c-ah)" />
      <text class="t-xs t-mono t-muted t-end" x="250" y="76">[[Prototype]]</text>
      <path class="l-warn" d="M550 200 L414 64" marker-end="url(#c405c-ahw)" />
      <text class="t-xs t-mono t-warn t-start" x="490" y="130">[[Prototype]]</text>

      <text class="t-xs t-mono t-tip" x="190" y="286">p instanceof Nokta → true</text>
      <text class="t-xs t-mono t-warn" x="550" y="286">kopya instanceof Nokta → false</text>
    </svg>
  </DiagramFrame>
</template>
