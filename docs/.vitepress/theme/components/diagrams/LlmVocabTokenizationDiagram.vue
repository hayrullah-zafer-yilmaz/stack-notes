<template>
  <DiagramFrame caption="Aynı cümle, üç farklı oyuncak sözlükle. Nokta (·) token'ın başındaki boşluğu gösterir. Sözlük büyüdükçe cümle daha az token'a bölünür, ama her yeni sözlük girdisi modelde yeni bir gömme vektörü demektir.">
    <svg viewBox="0 0 720 262" role="img" aria-labelledby="lmc9-title lmc9-desc">
      <title id="lmc9-title">Sözlük boyutunun token sayısına etkisi</title>
      <desc id="lmc9-desc">“Kedi halının üstünde uyuyor” cümlesi üç satırda gösterilir. Yalnızca tek karakterlerden oluşan sözlükle 27 token, kök ve ek içeren orta sözlükle 7 token, ekli kelimeleri içeren büyük sözlükle 4 token çıkar.</desc>

      <text class="t-sm t-b t-start" x="24" y="30">Küçük sözlük (yalnızca tek karakterler): 27 token</text>
      <rect class="n-warn" x="24" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="32.5" y="59">K</text>
      <rect class="n-warn" x="45" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="53.5" y="59">e</text>
      <rect class="n-warn" x="66" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="74.5" y="59">d</text>
      <rect class="n-warn" x="87" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="95.5" y="59">i</text>
      <rect class="n-warn" x="108" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="116.5" y="59">·</text>
      <rect class="n-warn" x="129" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="137.5" y="59">h</text>
      <rect class="n-warn" x="150" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="158.5" y="59">a</text>
      <rect class="n-warn" x="171" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="179.5" y="59">l</text>
      <rect class="n-warn" x="192" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="200.5" y="59">ı</text>
      <rect class="n-warn" x="213" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="221.5" y="59">n</text>
      <rect class="n-warn" x="234" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="242.5" y="59">ı</text>
      <rect class="n-warn" x="255" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="263.5" y="59">n</text>
      <rect class="n-warn" x="276" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="284.5" y="59">·</text>
      <rect class="n-warn" x="297" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="305.5" y="59">ü</text>
      <rect class="n-warn" x="318" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="326.5" y="59">s</text>
      <rect class="n-warn" x="339" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="347.5" y="59">t</text>
      <rect class="n-warn" x="360" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="368.5" y="59">ü</text>
      <rect class="n-warn" x="381" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="389.5" y="59">n</text>
      <rect class="n-warn" x="402" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="410.5" y="59">d</text>
      <rect class="n-warn" x="423" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="431.5" y="59">e</text>
      <rect class="n-warn" x="444" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="452.5" y="59">·</text>
      <rect class="n-warn" x="465" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="473.5" y="59">u</text>
      <rect class="n-warn" x="486" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="494.5" y="59">y</text>
      <rect class="n-warn" x="507" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="515.5" y="59">u</text>
      <rect class="n-warn" x="528" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="536.5" y="59">y</text>
      <rect class="n-warn" x="549" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="557.5" y="59">o</text>
      <rect class="n-warn" x="570" y="44" width="17" height="30" rx="4" />
      <text class="t-sm t-mono t-on-warn" x="578.5" y="59">r</text>
      <text class="t-sm t-b t-start" x="24" y="112">Orta sözlük (kökler ve ekler): 7 token</text>
      <rect class="n-info" x="24" y="126" width="45" height="30" rx="4" />
      <text class="t-sm t-mono t-on-info" x="46.5" y="141">Kedi</text>
      <rect class="n-info" x="75" y="126" width="52" height="30" rx="4" />
      <text class="t-sm t-mono t-on-info" x="101" y="141">·halı</text>
      <rect class="n-info" x="133" y="126" width="38" height="30" rx="4" />
      <text class="t-sm t-mono t-on-info" x="152" y="141">nın</text>
      <rect class="n-info" x="177" y="126" width="45" height="30" rx="4" />
      <text class="t-sm t-mono t-on-info" x="199.5" y="141">·üst</text>
      <rect class="n-info" x="228" y="126" width="45" height="30" rx="4" />
      <text class="t-sm t-mono t-on-info" x="250.5" y="141">ünde</text>
      <rect class="n-info" x="279" y="126" width="45" height="30" rx="4" />
      <text class="t-sm t-mono t-on-info" x="301.5" y="141">·uyu</text>
      <rect class="n-info" x="330" y="126" width="38" height="30" rx="4" />
      <text class="t-sm t-mono t-on-info" x="349" y="141">yor</text>
      <text class="t-sm t-b t-start" x="24" y="194">Büyük sözlük (ekli kelimeler hazır): 4 token</text>
      <rect class="n-tip" x="24" y="208" width="45" height="30" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="46.5" y="223">Kedi</text>
      <rect class="n-tip" x="75" y="208" width="74" height="30" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="112" y="223">·halının</text>
      <rect class="n-tip" x="155" y="208" width="74" height="30" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="192" y="223">·üstünde</text>
      <rect class="n-tip" x="235" y="208" width="66" height="30" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="268" y="223">·uyuyor</text>
    </svg>
  </DiagramFrame>
</template>
