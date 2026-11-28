<template>
  <DiagramFrame caption="Isınma ve kosinüs azalmalı bir öğrenme oranı planı. İlk birkaç bin adımda oran sıfıra yakın bir değerden tepe değerine doğrusal olarak çıkar. Sonra kosinüs eğrisiyle yavaşça iner ve tepenin yüzde 10'unda biter. Bu sayfadaki Python örneğinin değerleri kullanılmıştır: tepe 3e-4, 2000 adım ısınma, 100 000 adım toplam.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="lmq2-title lmq2-desc">
      <title id="lmq2-title">Öğrenme oranı: doğrusal ısınma ve kosinüs azalma</title>
      <desc id="lmq2-desc">Yatay eksen eğitim adımı, dikey eksen öğrenme oranıdır. Eğri soldan sıfıra yakın başlar, kısa bir ısınma bölgesinde dik bir çizgiyle tepeye çıkar, sonra uzun bir kosinüs eğrisiyle inerek tepenin yüzde 10'unda düzleşir. Kesikli yatay çizgiler tepe değerini ve taban değerini gösterir.</desc>

      <path class="l-axis" d="M60 30 V210 H690" />
      <text class="t-xs t-muted t-start" x="66" y="22">öğrenme oranı</text>
      <text class="t-xs t-muted t-end" x="690" y="252">eğitim adımı</text>

      <path class="l l-thin l-dash" d="M60 50 H690" />
      <text class="t-xs t-muted t-end" x="690" y="38">tepe: 3e-4</text>
      <path class="l l-thin l-dash" d="M60 194 H690" />
      <text class="t-xs t-muted t-end" x="690" y="203">taban: tepenin %10'u (3e-5)</text>

      <path class="l-warn" d="M70 210 L160 50" />
      <path class="l-accent" d="M160 50 L173 50.2 L186 50.9 L200 52.0 L213 53.5 L226 55.5 L240 57.8 L253 60.6 L266 63.8 L279 67.3 L292 71.1 L306 75.2 L319 79.7 L332 84.4 L346 89.3 L359 94.4 L372 99.8 L385 105.2 L398 110.7 L412 116.4 L425 122.0 L438 127.6 L452 133.3 L465 138.8 L478 144.2 L491 149.6 L504 154.7 L518 159.6 L531 164.3 L544 168.8 L558 172.9 L571 176.7 L584 180.2 L597 183.4 L610 186.2 L624 188.5 L637 190.5 L650 192.0 L664 193.1 L677 193.8 L690 194.0" />
      <circle class="dot-accent" cx="160" cy="50" r="4" />

      <path class="l l-thin" d="M70 222 V230 H160 V222" />
      <text class="t-xs t-warn" x="115" y="242">ısınma</text>
      <path class="l l-thin" d="M160 222 V230 H690 V222" />
      <text class="t-xs t-accent" x="425" y="242">kosinüs azalma</text>

      <text class="t-xs t-warn t-start" x="132" y="118">küçük adımlarla</text>
      <text class="t-xs t-warn t-start" x="132" y="132">başla</text>
      <text class="t-xs t-accent t-start" x="470" y="104">sonda ince ayar</text>
      <text class="t-xs t-accent t-start" x="470" y="118">için küçülen adımlar</text>
    </svg>
  </DiagramFrame>
</template>
