<template>
  <DiagramFrame caption="Tepe tırmanma, her adımda en iyi komşuya geçer ve hiçbir komşu daha iyi değilse durur. Soldan başlayan arama yerel tepeye çıkar ve orada takılır, çünkü iki yanı da aşağı iner. Düzlükte (plato) komşular eşit olduğu için yön bulunamaz. Rastgele yeniden başlatma, aramayı başka bir noktadan yeniden başlatarak en yüksek tepeye ulaşma şansı verir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yze10-title yze10-desc">
      <title id="yze10-title">Tepe tırmanmanın durum manzarası</title>
      <desc id="yze10-desc">Yatay eksen durumları, dikey eksen değerlendirme değerini gösterir. Eğri soldan yükselerek bir yerel tepeye çıkar, bir vadiye iner, düz bir platoda ilerler, sonra en yüksek tepeye çıkıp sağda iner. Başlangıç noktasından yerel tepeye bir ok çıkar. Yerel tepeden en yüksek tepenin yamacına kesikli bir yeniden başlatma oku uzanır.</desc>
      <defs>
        <marker id="yze10-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yze10-ah-info" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yze10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-axis" d="M40 262 H700" marker-end="url(#yze10-ah)" />
      <path class="l-axis" d="M40 262 V22" marker-end="url(#yze10-ah)" />
      <text class="t-xs t-muted t-end" x="696" y="280">durumlar</text>
      <text class="t-xs t-muted t-start" x="50" y="22">değer (yukarısı daha iyi)</text>

      <path class="l" d="M50 240 C 110 240, 150 120, 200 120 C 250 120, 260 200, 300 200 C 330 200, 335 170, 360 170 H 460 C 500 170, 520 60, 580 60 C 630 60, 650 190, 690 210" />

      <path class="l-accent" d="M88 196 L166 126" marker-end="url(#yze10-ah-accent)" />
      <circle class="dot-accent" cx="99" cy="214" r="5" />
      <text class="t-xs t-accent" x="112" y="234">başlangıç</text>

      <circle class="dot" cx="200" cy="120" r="5" />
      <text class="t-xs t-b" x="200" y="146">yerel tepe</text>
      <text class="t-xs t-muted" x="200" y="162">burada takılır</text>

      <text class="t-xs t-b" x="410" y="190">düzlük (plato)</text>
      <text class="t-xs t-muted" x="410" y="206">komşular eşit</text>

      <circle class="dot-accent" cx="580" cy="60" r="5" />
      <text class="t-xs t-b" x="580" y="42">en yüksek tepe (global)</text>

      <path class="l-info l-dash" d="M206 112 Q 360 20 504 108" marker-end="url(#yze10-ah-info)" />
      <text class="t-xs t-info" x="355" y="50">rastgele yeniden başlatma</text>
    </svg>
  </DiagramFrame>
</template>
