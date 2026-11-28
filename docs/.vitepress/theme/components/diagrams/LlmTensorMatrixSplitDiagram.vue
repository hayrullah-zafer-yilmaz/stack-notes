<template>
  <DiagramFrame caption="Aynı x·A çarpımı iki GPU'ya iki yolla bölünebilir. Sütunlara bölmede her GPU sonucun bir yarısını hesaplar ve parçalar yan yana eklenir. Satırlara bölmede her GPU girdinin yarısıyla tam boyda bir kısmi sonuç üretir ve kısmi sonuçlar toplanır. Renkler, matrisin hangi parçasının hangi GPU'da olduğunu gösterir.">
    <svg viewBox="0 0 720 370" role="img" aria-labelledby="lmo11-title lmo11-desc">
      <title id="lmo11-title">Matris-vektör çarpımının sütun ve satır yönünde bölünmesi</title>
      <desc id="lmo11-desc">Solda sütunlara bölme: 4 x 4 matrisin ilk iki sütunu GPU 0'da, son iki sütunu GPU 1'de. Sonuç 11, 13, 8, 10 olup ilk iki değer GPU 0'dan, son ikisi GPU 1'den gelir. Sağda satırlara bölme: ilk iki satır GPU 0'da, son iki satır GPU 1'de. GPU 0 1, 2, 4, 7; GPU 1 10, 11, 4, 3 kısmi sonuçlarını üretir ve toplamları 11, 13, 8, 10 olur.</desc>

      <text class="t-b t-start" x="20" y="18">Sütunlara bölme</text>
      <text class="t-xs t-muted" x="55" y="42">x</text>
      <text class="t-xs t-muted" x="140" y="42">A</text>
      <rect class="n-strong" x="40" y="52" width="28" height="28" rx="3" />
      <text class="t-sm" x="54" y="66">1</text>
      <rect class="n-accent" x="80" y="52" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="94" y="66">1</text>
      <rect class="n-accent" x="110" y="52" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="124" y="66">0</text>
      <rect class="n-info" x="140" y="52" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="154" y="66">2</text>
      <rect class="n-info" x="170" y="52" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="184" y="66">1</text>
      <rect class="n-strong" x="40" y="82" width="28" height="28" rx="3" />
      <text class="t-sm" x="54" y="96">2</text>
      <rect class="n-accent" x="80" y="82" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="94" y="96">0</text>
      <rect class="n-accent" x="110" y="82" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="124" y="96">1</text>
      <rect class="n-info" x="140" y="82" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="154" y="96">1</text>
      <rect class="n-info" x="170" y="82" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="184" y="96">3</text>
      <rect class="n-strong" x="40" y="112" width="28" height="28" rx="3" />
      <text class="t-sm" x="54" y="126">3</text>
      <rect class="n-accent" x="80" y="112" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="94" y="126">2</text>
      <rect class="n-accent" x="110" y="112" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="124" y="126">1</text>
      <rect class="n-info" x="140" y="112" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="154" y="126">0</text>
      <rect class="n-info" x="170" y="112" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="184" y="126">1</text>
      <rect class="n-strong" x="40" y="142" width="28" height="28" rx="3" />
      <text class="t-sm" x="54" y="156">4</text>
      <rect class="n-accent" x="80" y="142" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="94" y="156">1</text>
      <rect class="n-accent" x="110" y="142" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="124" y="156">2</text>
      <rect class="n-info" x="140" y="142" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="154" y="156">1</text>
      <rect class="n-info" x="170" y="142" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="184" y="156">0</text>

      <text class="t-xs t-muted t-end" x="74" y="204">x·A</text>
      <rect class="n-accent" x="80" y="190" width="28" height="28" rx="3" />
      <text class="t-sm t-b t-on-accent" x="94" y="204">11</text>
      <rect class="n-accent" x="110" y="190" width="28" height="28" rx="3" />
      <text class="t-sm t-b t-on-accent" x="124" y="204">13</text>
      <rect class="n-info" x="140" y="190" width="28" height="28" rx="3" />
      <text class="t-sm t-b t-on-info" x="154" y="204">8</text>
      <rect class="n-info" x="170" y="190" width="28" height="28" rx="3" />
      <text class="t-sm t-b t-on-info" x="184" y="204">10</text>
      <text class="t-xs t-start t-accent t-b" x="220" y="64">GPU 0: sütun 1-2</text>
      <text class="t-xs t-start t-info t-b" x="220" y="86">GPU 1: sütun 3-4</text>
      <text class="t-xs t-start" x="220" y="108">x iki GPU'da da tam</text>
      <text class="t-xs t-start" x="220" y="130">her GPU sonucun</text>
      <text class="t-xs t-start" x="220" y="152">yarısını üretir</text>
      <text class="t-xs t-start t-b" x="220" y="174">birleştirme: yan yana</text>
      <text class="t-xs t-start t-b" x="220" y="196">ekle (all-gather)</text>

      <text class="t-b t-start" x="370" y="18">Satırlara bölme</text>
      <text class="t-xs t-muted" x="405" y="42">x</text>
      <text class="t-xs t-muted" x="490" y="42">A</text>
      <rect class="n-strong" x="390" y="52" width="28" height="28" rx="3" />
      <text class="t-sm" x="404" y="66">1</text>
      <rect class="n-accent" x="430" y="52" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="444" y="66">1</text>
      <rect class="n-accent" x="460" y="52" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="474" y="66">0</text>
      <rect class="n-accent" x="490" y="52" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="504" y="66">2</text>
      <rect class="n-accent" x="520" y="52" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="534" y="66">1</text>
      <rect class="n-strong" x="390" y="82" width="28" height="28" rx="3" />
      <text class="t-sm" x="404" y="96">2</text>
      <rect class="n-accent" x="430" y="82" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="444" y="96">0</text>
      <rect class="n-accent" x="460" y="82" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="474" y="96">1</text>
      <rect class="n-accent" x="490" y="82" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="504" y="96">1</text>
      <rect class="n-accent" x="520" y="82" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="534" y="96">3</text>
      <rect class="n-strong" x="390" y="112" width="28" height="28" rx="3" />
      <text class="t-sm" x="404" y="126">3</text>
      <rect class="n-info" x="430" y="112" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="444" y="126">2</text>
      <rect class="n-info" x="460" y="112" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="474" y="126">1</text>
      <rect class="n-info" x="490" y="112" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="504" y="126">0</text>
      <rect class="n-info" x="520" y="112" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="534" y="126">1</text>
      <rect class="n-strong" x="390" y="142" width="28" height="28" rx="3" />
      <text class="t-sm" x="404" y="156">4</text>
      <rect class="n-info" x="430" y="142" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="444" y="156">1</text>
      <rect class="n-info" x="460" y="142" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="474" y="156">2</text>
      <rect class="n-info" x="490" y="142" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="504" y="156">1</text>
      <rect class="n-info" x="520" y="142" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="534" y="156">0</text>
      <path class="l-danger l-dash" d="M384 111 H556" />

      <text class="t-xs t-end t-accent" x="424" y="204">GPU 0</text>
      <rect class="n-accent" x="430" y="190" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="444" y="204">1</text>
      <rect class="n-accent" x="460" y="190" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="474" y="204">2</text>
      <rect class="n-accent" x="490" y="190" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="504" y="204">4</text>
      <rect class="n-accent" x="520" y="190" width="28" height="28" rx="3" />
      <text class="t-sm t-on-accent" x="534" y="204">7</text>
      <text class="t-xs t-end t-info" x="424" y="238">GPU 1</text>
      <rect class="n-info" x="430" y="224" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="444" y="238">10</text>
      <rect class="n-info" x="460" y="224" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="474" y="238">11</text>
      <rect class="n-info" x="490" y="224" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="504" y="238">4</text>
      <rect class="n-info" x="520" y="224" width="28" height="28" rx="3" />
      <text class="t-sm t-on-info" x="534" y="238">3</text>
      <path class="l l-thin" d="M430 258 H548" />
      <text class="t-xs t-muted t-end" x="424" y="280">toplam</text>
      <rect class="n-strong" x="430" y="266" width="28" height="28" rx="3" />
      <text class="t-sm t-b" x="444" y="280">11</text>
      <rect class="n-strong" x="460" y="266" width="28" height="28" rx="3" />
      <text class="t-sm t-b" x="474" y="280">13</text>
      <rect class="n-strong" x="490" y="266" width="28" height="28" rx="3" />
      <text class="t-sm t-b" x="504" y="280">8</text>
      <rect class="n-strong" x="520" y="266" width="28" height="28" rx="3" />
      <text class="t-sm t-b" x="534" y="280">10</text>
      <text class="t-xs t-start t-accent t-b" x="570" y="64">GPU 0: satır 1-2</text>
      <text class="t-xs t-start t-info t-b" x="570" y="86">GPU 1: satır 3-4</text>
      <text class="t-xs t-start" x="570" y="108">x de ikiye bölünür</text>
      <text class="t-xs t-start" x="570" y="130">her GPU tam boyda</text>
      <text class="t-xs t-start" x="570" y="152">kısmi bir toplam</text>
      <text class="t-xs t-start t-b" x="570" y="174">birleştirme: topla</text>
      <text class="t-xs t-start t-b" x="570" y="196">(all-reduce)</text>

      <text class="t-sm" x="360" y="340">İki yol da bölünmemiş çarpımla aynı sonucu verir: [11, 13, 8, 10]</text>
    </svg>
  </DiagramFrame>
</template>
