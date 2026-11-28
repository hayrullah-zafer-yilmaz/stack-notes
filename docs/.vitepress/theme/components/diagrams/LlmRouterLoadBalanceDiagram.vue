<template>
  <DiagramFrame caption="Sayfadaki simülasyonun çıktısı: 1000 token, 8 uzman, top-2 yönlendirme. Dengeli yönlendiricide her uzman 250 civarında atama alır ve hiçbiri kapasiteyi aşmaz. Eğilimli yönlendiricide U1 tek başına 732 atama alırken U8 yalnızca 10 alır. Kesikli çizginin üstünde kalan 639 atama, kapasite dolduğu için işlenemez.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lml4-title lml4-desc">
      <title id="lml4-title">Dengeli ve eğilimli yönlendiricide uzman başına token sayısı</title>
      <desc id="lml4-desc">İki çubuk grafik. Solda dengeli yönlendirici: U1'den U8'e 238, 233, 238, 254, 256, 252, 260, 269 atama, dengeleme kaybı 1,00, taşan atama 0. Sağda eğilimli yönlendirici: 732, 529, 314, 159, 162, 65, 29, 10 atama, dengeleme kaybı 1,74, taşan atama 639. İki grafikte de 312'de kesikli bir kapasite çizgisi vardır; U1, U2 ve U3 bu çizgiyi aşar.</desc>

      <text class="t-b" x="187" y="22">Dengeli yönlendirici</text>
      <text class="t-xs t-muted" x="187" y="42">dengeleme kaybı 1,00 · taşan 0</text>
      <text class="t-b" x="537" y="22">Eğilimli yönlendirici</text>
      <text class="t-xs t-muted" x="537" y="42">dengeleme kaybı 1,74 · taşan 639</text>

      <rect class="n" x="40" y="193" width="28" height="57" />
      <text class="t-xs" x="54" y="205">238</text>
      <rect class="n" x="78" y="194" width="28" height="56" />
      <text class="t-xs" x="92" y="206">233</text>
      <rect class="n" x="116" y="193" width="28" height="57" />
      <text class="t-xs" x="130" y="205">238</text>
      <rect class="n" x="154" y="189" width="28" height="61" />
      <text class="t-xs" x="168" y="201">254</text>
      <rect class="n" x="192" y="189" width="28" height="61" />
      <text class="t-xs" x="206" y="201">256</text>
      <rect class="n" x="230" y="190" width="28" height="60" />
      <text class="t-xs" x="244" y="202">252</text>
      <rect class="n" x="268" y="188" width="28" height="62" />
      <text class="t-xs" x="282" y="200">260</text>
      <rect class="n" x="306" y="185" width="28" height="65" />
      <text class="t-xs" x="320" y="197">269</text>

      <rect class="n-warn" x="390" y="74" width="28" height="176" />
      <text class="t-xs t-on-warn" x="404" y="86">732</text>
      <rect class="n-warn" x="428" y="123" width="28" height="127" />
      <text class="t-xs t-on-warn" x="442" y="135">529</text>
      <rect class="n-warn" x="466" y="174" width="28" height="76" />
      <text class="t-xs t-on-warn" x="480" y="187">314</text>
      <rect class="n" x="504" y="212" width="28" height="38" />
      <text class="t-xs" x="518" y="224">159</text>
      <rect class="n" x="542" y="211" width="28" height="39" />
      <text class="t-xs" x="556" y="223">162</text>
      <rect class="n" x="580" y="234" width="28" height="16" />
      <text class="t-xs" x="594" y="226">65</text>
      <rect class="n" x="618" y="243" width="28" height="7" />
      <text class="t-xs" x="632" y="235">29</text>
      <rect class="n" x="656" y="247" width="28" height="3" />
      <text class="t-xs" x="670" y="239">10</text>

      <path class="l-axis" d="M34 250 H340" />
      <path class="l-axis" d="M384 250 H690" />
      <path class="l-danger l-dash" d="M34 175 H340" />
      <path class="l-danger l-dash" d="M384 175 H690" />
      <text class="t-xs t-danger t-end" x="340" y="166">kapasite 312</text>
      <text class="t-xs t-danger t-end" x="690" y="166">kapasite 312</text>

      <text class="t-xs" x="54" y="264">U1</text>
      <text class="t-xs" x="92" y="264">U2</text>
      <text class="t-xs" x="130" y="264">U3</text>
      <text class="t-xs" x="168" y="264">U4</text>
      <text class="t-xs" x="206" y="264">U5</text>
      <text class="t-xs" x="244" y="264">U6</text>
      <text class="t-xs" x="282" y="264">U7</text>
      <text class="t-xs" x="320" y="264">U8</text>
      <text class="t-xs" x="404" y="264">U1</text>
      <text class="t-xs" x="442" y="264">U2</text>
      <text class="t-xs" x="480" y="264">U3</text>
      <text class="t-xs" x="518" y="264">U4</text>
      <text class="t-xs" x="556" y="264">U5</text>
      <text class="t-xs" x="594" y="264">U6</text>
      <text class="t-xs" x="632" y="264">U7</text>
      <text class="t-xs" x="670" y="264">U8</text>

      <text class="t-xs t-muted" x="360" y="288">toplam 2000 atama (1000 token × 2 uzman) · kapasite = 1,25 × 2000 / 8 ≈ 312</text>
    </svg>
  </DiagramFrame>
</template>
