<template>
  <DiagramFrame caption="Aynı yedi film ve aynı sorgu, iki farklı soru. Solda en yakın k = 3 araması: sorguya en yakın üç film, ne kadar uzakta olurlarsa olsunlar seçilir. Sağda yarıçap araması: sorguya en fazla r = 0,2 uzaklıktaki filmlerin hepsi seçilir. Gece Nöbeti üçüncü en yakın film olduğu için solda listeye girer, ama 0,212 uzaklıkta olduğu için sağdaki dairenin dışında kalır.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="vcd1-title vcd1-desc">
      <title id="vcd1-title">En yakın k araması ile yarıçap aramasının karşılaştırması</title>
      <desc id="vcd1-desc">İki panel. Her panelde yatay eksen aksiyon, dikey eksen duygusallık olan iki boyutlu bir düzlemde yedi film noktası ve bir sorgu noktası var. Sol panelde sorgudan en yakın üç filme, Son Kurşun, Hız Sınırı ve Gece Nöbeti'ne çizgiler çizilmiş. Sağ panelde sorgunun çevresinde 0,2 yarıçaplı bir daire var; içinde yalnızca Son Kurşun ve Hız Sınırı kalıyor.</desc>

      <text class="t-sm t-b" x="175" y="20">En yakın k = 3</text>
      <path class="l-axis" d="M45 300 H305" />
      <path class="l-axis" d="M45 300 V45" />
      <text class="t-xs t-muted t-end" x="305" y="318">aksiyon</text>
      <text class="t-xs t-muted t-start" x="50" y="38">duygusallık</text>

      <path class="l-accent" d="M232.5 212.5 L245 225" />
      <path class="l-accent" d="M232.5 212.5 L220 250" />
      <path class="l-accent" d="M232.5 212.5 L195 175" />

      <circle class="dot" cx="270" cy="275" r="5" />
      <text class="t-xs t-start" x="236" y="292">Kara Şimşek</text>
      <circle class="dot-accent" cx="245" cy="225" r="5" />
      <text class="t-xs t-start" x="254" y="229">Son Kurşun</text>
      <circle class="dot-accent" cx="220" cy="250" r="5" />
      <text class="t-xs t-end" x="212" y="258">Hız Sınırı</text>
      <circle class="dot" cx="95" cy="75" r="5" />
      <text class="t-xs t-start" x="104" y="75">Yağmurda Veda</text>
      <circle class="dot" cx="70" cy="125" r="5" />
      <text class="t-xs t-start" x="79" y="125">Mektuplar</text>
      <circle class="dot" cx="145" cy="150" r="5" />
      <text class="t-xs t-start" x="154" y="150">Kayıp Yaz</text>
      <circle class="dot-accent" cx="195" cy="175" r="5" />
      <text class="t-xs t-end" x="186" y="170">Gece Nöbeti</text>

      <rect class="n-warn" x="226.5" y="206.5" width="12" height="12" rx="2" />
      <text class="t-xs t-b t-warn t-start" x="242" y="203">sorgu</text>

      <text class="t-sm t-b" x="535" y="20">Yarıçap araması, r = 0,2</text>
      <path class="l-axis" d="M405 300 H665" />
      <path class="l-axis" d="M405 300 V45" />
      <text class="t-xs t-muted t-end" x="665" y="318">aksiyon</text>
      <text class="t-xs t-muted t-start" x="410" y="38">duygusallık</text>

      <circle class="l-accent l-dash" cx="592.5" cy="212.5" r="50" />
      <text class="t-xs t-accent t-start" x="630" y="166">r = 0,2</text>

      <circle class="dot" cx="630" cy="275" r="5" />
      <text class="t-xs t-start" x="596" y="292">Kara Şimşek</text>
      <circle class="dot-accent" cx="605" cy="225" r="5" />
      <text class="t-xs t-start" x="614" y="229">Son Kurşun</text>
      <circle class="dot-accent" cx="580" cy="250" r="5" />
      <text class="t-xs t-end" x="565" y="262">Hız Sınırı</text>
      <circle class="dot" cx="455" cy="75" r="5" />
      <text class="t-xs t-start" x="464" y="75">Yağmurda Veda</text>
      <circle class="dot" cx="430" cy="125" r="5" />
      <text class="t-xs t-start" x="439" y="125">Mektuplar</text>
      <circle class="dot" cx="505" cy="150" r="5" />
      <text class="t-xs t-start" x="514" y="150">Kayıp Yaz</text>
      <circle class="dot" cx="555" cy="175" r="5" />
      <text class="t-xs t-end" x="546" y="170">Gece Nöbeti</text>

      <rect class="n-warn" x="586.5" y="206.5" width="12" height="12" rx="2" />
      <text class="t-xs t-b t-warn t-start" x="602" y="203">sorgu</text>
    </svg>
  </DiagramFrame>
</template>
