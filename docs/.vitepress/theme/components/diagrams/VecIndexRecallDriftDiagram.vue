<template>
  <DiagramFrame caption="Ayarlar sabitken veri büyüdükçe duyarlılık düşer. Bu sayfadaki deneyde ef = 10 ile aranan basit bir yakınlık çizgesine 1.000'den 16.000'e kadar vektör eklendi; her noktada aynı 100 sorgu ölçüldü. Çubuklar ortalamanın yaklaşık hata payıdır (± 2 standart hata): 2.000 ile 4.000 arasındaki fark bu payın içindedir, 16.000'deki düşüş ise değildir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vcg12-title vcg12-desc">
      <title id="vcg12-title">Veri büyüdükçe sabit ayarlı indeksin duyarlılığı</title>
      <desc id="vcg12-desc">Yatay ekseni vektör sayısı (1.000, 2.000, 4.000, 8.000, 16.000), dikey ekseni ortalama duyarlılık@10 olan bir grafik. Değerler 0,952, 0,943, 0,948, 0,930 ve 0,901; her noktada bir hata çubuğu var. Eğri genel olarak aşağı iner.</desc>
      <path class="l-axis" d="M100 30 V230 H640" />
      <path class="l l-thin l-dash" d="M100 230 H640" />
      <text class="t-xs t-muted t-end" x="92" y="230">0,85</text>
      <path class="l l-thin l-dash" d="M100 163 H640" />
      <text class="t-xs t-muted t-end" x="92" y="163">0,90</text>
      <path class="l l-thin l-dash" d="M100 97 H640" />
      <text class="t-xs t-muted t-end" x="92" y="97">0,95</text>
      <path class="l l-thin l-dash" d="M100 30 H640" />
      <text class="t-xs t-muted t-end" x="92" y="30">1,00</text>
      <text class="t-xs t-muted" x="100" y="246">1.000</text>
      <text class="t-xs t-muted" x="230" y="246">2.000</text>
      <text class="t-xs t-muted" x="360" y="246">4.000</text>
      <text class="t-xs t-muted" x="490" y="246">8.000</text>
      <text class="t-xs t-muted" x="620" y="246">16.000</text>
      <text class="t-xs t-muted" x="360" y="268">indeksteki vektör sayısı (her adımda iki katı)</text>
      <text class="t-xs t-muted t-start" x="20" y="16">ortalama duyarlılık@10</text>
      <path class="l-accent" d="M100 94 L230 106 L360 99 L490 123 L620 162" />
      <path class="l" d="M100 73 V115 M94 73 H106 M94 115 H106" />
      <circle class="dot-accent" cx="100" cy="94" r="4" />
      <text class="t-xs t-b t-start" x="110" y="84">0,952</text>
      <path class="l" d="M230 79 V133 M224 79 H236 M224 133 H236" />
      <circle class="dot-accent" cx="230" cy="106" r="4" />
      <text class="t-xs t-b t-start" x="240" y="96">0,943</text>
      <path class="l" d="M360 75 V123 M354 75 H366 M354 123 H366" />
      <circle class="dot-accent" cx="360" cy="99" r="4" />
      <text class="t-xs t-b t-start" x="370" y="89">0,948</text>
      <path class="l" d="M490 95 V151 M484 95 H496 M484 151 H496" />
      <circle class="dot-accent" cx="490" cy="123" r="4" />
      <text class="t-xs t-b t-start" x="500" y="113">0,930</text>
      <path class="l" d="M620 133 V191 M614 133 H626 M614 191 H626" />
      <circle class="dot-accent" cx="620" cy="162" r="4" />
      <text class="t-xs t-b t-start" x="630" y="152">0,901</text>
    </svg>
  </DiagramFrame>
</template>
