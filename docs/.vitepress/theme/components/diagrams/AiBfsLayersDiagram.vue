<template>
  <DiagramFrame caption="Genişlik öncelikli aramanın İzmir'den başlayarak kurduğu arama ağacı. Her satır bir derinliktir: arama bir satırdaki bütün şehirleri bitirmeden alttaki satıra inmez. Daire içindeki sayılar şehirlerin kuyruktan çıkarılma sırasıdır. Mavi oklar bulunan yolu gösterir.">
    <svg viewBox="0 0 720 370" role="img" aria-labelledby="yze2-title yze2-desc">
      <title id="yze2-title">Genişlik öncelikli aramanın katmanları</title>
      <desc id="yze2-desc">Derinlik 0'da İzmir; derinlik 1'de Manisa ve Balıkesir; derinlik 2'de Uşak ve Bursa; derinlik 3'te Denizli, Kütahya, Afyon ve Eskişehir bulunur. Çıkarılma sırası 1'den 9'a kadar numaralanmıştır. Bulunan yol İzmir, Balıkesir, Bursa, Eskişehir'dir.</desc>
      <defs>
        <marker id="yze2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yze2-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l l-thin l-dash" d="M20 92 H700" />
      <path class="l l-thin l-dash" d="M20 177 H700" />
      <path class="l l-thin l-dash" d="M20 262 H700" />
      <text class="t-xs t-muted t-start" x="20" y="50">derinlik 0</text>
      <text class="t-xs t-muted t-start" x="20" y="135">derinlik 1</text>
      <text class="t-xs t-muted t-start" x="20" y="220">derinlik 2</text>
      <text class="t-xs t-muted t-start" x="20" y="305">derinlik 3</text>

      <path class="l" d="M410 68 L268 113" marker-end="url(#yze2-ah)" />
      <path class="l-accent" d="M410 68 L552 113" marker-end="url(#yze2-ah-accent)" />
      <path class="l" d="M260 153 V198" marker-end="url(#yze2-ah)" />
      <path class="l-accent" d="M560 153 V198" marker-end="url(#yze2-ah-accent)" />
      <path class="l" d="M250 238 L150 283" marker-end="url(#yze2-ah)" />
      <path class="l" d="M260 238 V283" marker-end="url(#yze2-ah)" />
      <path class="l" d="M270 238 L370 283" marker-end="url(#yze2-ah)" />
      <path class="l-accent" d="M560 238 V283" marker-end="url(#yze2-ah-accent)" />

      <rect class="n-accent" x="362" y="32" width="96" height="36" rx="6" />
      <text class="t-b t-on-accent" x="410" y="50">İzmir</text>
      <rect class="n" x="212" y="117" width="96" height="36" rx="6" />
      <text class="t-b" x="260" y="135">Manisa</text>
      <rect class="n" x="512" y="117" width="96" height="36" rx="6" />
      <text class="t-b" x="560" y="135">Balıkesir</text>
      <rect class="n" x="212" y="202" width="96" height="36" rx="6" />
      <text class="t-b" x="260" y="220">Uşak</text>
      <rect class="n" x="512" y="202" width="96" height="36" rx="6" />
      <text class="t-b" x="560" y="220">Bursa</text>
      <rect class="n" x="92" y="287" width="96" height="36" rx="6" />
      <text class="t-b" x="140" y="305">Denizli</text>
      <rect class="n" x="212" y="287" width="96" height="36" rx="6" />
      <text class="t-b" x="260" y="305">Kütahya</text>
      <rect class="n" x="332" y="287" width="96" height="36" rx="6" />
      <text class="t-b" x="380" y="305">Afyon</text>
      <rect class="n-tip" x="512" y="287" width="96" height="36" rx="6" />
      <text class="t-b t-on-tip" x="560" y="305">Eskişehir</text>

      <circle class="dot" cx="362" cy="32" r="10" />
      <text class="t-xs t-b" x="362" y="32">1</text>
      <circle class="dot" cx="212" cy="117" r="10" />
      <text class="t-xs t-b" x="212" y="117">2</text>
      <circle class="dot" cx="512" cy="117" r="10" />
      <text class="t-xs t-b" x="512" y="117">3</text>
      <circle class="dot" cx="212" cy="202" r="10" />
      <text class="t-xs t-b" x="212" y="202">4</text>
      <circle class="dot" cx="512" cy="202" r="10" />
      <text class="t-xs t-b" x="512" y="202">5</text>
      <circle class="dot" cx="92" cy="287" r="10" />
      <text class="t-xs t-b" x="92" y="287">6</text>
      <circle class="dot" cx="212" cy="287" r="10" />
      <text class="t-xs t-b" x="212" y="287">7</text>
      <circle class="dot" cx="332" cy="287" r="10" />
      <text class="t-xs t-b" x="332" y="287">8</text>
      <circle class="dot" cx="512" cy="287" r="10" />
      <text class="t-xs t-b" x="512" y="287">9</text>

      <text class="t-xs t-muted" x="360" y="350">Kütahya ve Afyon'dan Eskişehir'e giden yollar ağaca girmez: Eskişehir o sırada zaten kuyruktadır.</text>
    </svg>
  </DiagramFrame>
</template>
