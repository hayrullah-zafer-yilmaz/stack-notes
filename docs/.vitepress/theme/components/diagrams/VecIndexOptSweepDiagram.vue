<template>
  <DiagramFrame caption="Bu sayfadaki parametre taramasının sonuçları: her nokta bir (nlist, nprobe) ayarıdır; aynı nlist'in noktaları nprobe = 1, 2, 4, 8, 16 sırasıyla birleştirildi. Yatay eksen sorgu başına uzaklık hesabıdır ve logaritmik ölçektedir. Kesikli çizgi 0,95 duyarlılık hedefidir. Hedefin üstünde kalan en sol nokta en ucuz uygun ayardır: nlist = 64, nprobe = 4.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcg10-title vcg10-desc">
      <title id="vcg10-title">IVF parametre taraması: duyarlılık ve maliyet</title>
      <desc id="vcg10-desc">Yatay ekseni sorgu başına uzaklık hesabı (100 ile 5.000 arası, logaritmik), dikey ekseni duyarlılık@10 (0,4 ile 1,0 arası) olan bir grafik. Üç eğri: nlist 16, 64 ve 256. Hepsi sağa gittikçe yükselir. 0,95'te kesikli bir hedef çizgisi var. nlist 64, nprobe 4 noktası (313 uzaklık, 0,969) halka ile işaretli.</desc>
      <path class="l-axis" d="M90 30 V250 H610" />
      <path class="l l-thin l-dash" d="M90 250 H610" />
      <text class="t-xs t-muted t-end" x="82" y="250">0,4</text>
      <path class="l l-thin l-dash" d="M90 177 H610" />
      <text class="t-xs t-muted t-end" x="82" y="177">0,6</text>
      <path class="l l-thin l-dash" d="M90 103 H610" />
      <text class="t-xs t-muted t-end" x="82" y="103">0,8</text>
      <path class="l l-thin l-dash" d="M90 30 H610" />
      <text class="t-xs t-muted t-end" x="82" y="30">1,0</text>
      <text class="t-xs t-muted" x="90" y="264">100</text>
      <path class="l l-thin" d="M90 250 V255" />
      <text class="t-xs t-muted" x="233" y="264">300</text>
      <path class="l l-thin" d="M233 250 V255" />
      <text class="t-xs t-muted" x="390" y="264">1.000</text>
      <path class="l l-thin" d="M390 250 V255" />
      <text class="t-xs t-muted" x="533" y="264">3.000</text>
      <path class="l l-thin" d="M533 250 V255" />
      <text class="t-xs t-muted" x="345" y="284">sorgu başına uzaklık hesabı (logaritmik)</text>
      <text class="t-xs t-muted t-start" x="20" y="16">duyarlılık@10</text>
      <path class="l-tip l-dash" d="M90 48 H610" />
      <text class="t-xs t-tip t-start" x="96" y="39">hedef 0,95</text>
      <path class="l-warn" d="M219 106 L301 46 L389 31 L480 30 L571 30" />
      <circle class="n-warn" cx="219" cy="106" r="4" />
      <circle class="n-warn" cx="301" cy="46" r="4" />
      <circle class="n-warn" cx="389" cy="31" r="4" />
      <circle class="n-warn" cx="480" cy="30" r="4" />
      <circle class="n-warn" cx="571" cy="30" r="4" />
      <path class="l-accent" d="M125 148 L176 77 L239 41 L317 30 L398 30" />
      <circle class="n-accent" cx="125" cy="148" r="4" />
      <circle class="n-accent" cx="176" cy="77" r="4" />
      <circle class="n-accent" cx="239" cy="41" r="4" />
      <circle class="n-accent" cx="317" cy="30" r="4" />
      <circle class="n-accent" cx="398" cy="30" r="4" />
      <path class="l-info" d="M221 221 L228 137 L242 68 L266 37 L303 30" />
      <circle class="n-info" cx="221" cy="221" r="4" />
      <circle class="n-info" cx="228" cy="137" r="4" />
      <circle class="n-info" cx="242" cy="68" r="4" />
      <circle class="n-info" cx="266" cy="37" r="4" />
      <circle class="n-info" cx="303" cy="30" r="4" />
      <circle class="l-accent" cx="239" cy="41" r="9" />
      <path class="l-accent l-thin" d="M245 48 L420 190" />
      <text class="t-xs t-b t-accent t-start" x="424" y="196">seçilen: nlist = 64, nprobe = 4</text>
      <text class="t-xs t-accent t-start" x="424" y="212">313 uzaklık, duyarlılık 0,969</text>
      <circle class="n-warn" cx="626" cy="60" r="5" />
      <text class="t-sm t-start" x="638" y="60">nlist = 16</text>
      <circle class="n-accent" cx="626" cy="84" r="5" />
      <text class="t-sm t-start" x="638" y="84">nlist = 64</text>
      <circle class="n-info" cx="626" cy="108" r="5" />
      <text class="t-sm t-start" x="638" y="108">nlist = 256</text>
    </svg>
  </DiagramFrame>
</template>
