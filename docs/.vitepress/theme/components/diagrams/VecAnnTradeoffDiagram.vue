<template>
  <DiagramFrame caption="Sayfadaki LSH denemesinin gerçek sonuçları. Yatay eksen sorgu başına tam karşılaştırılan vektörlerin koleksiyona oranıdır (logaritmik ölçek: her çizgi bir öncekinin 10 katı), dikey eksen recall@10'dur. Her nokta bir ayardır. Sola gittikçe arama ucuzlar ama gerçek komşuların çoğu kaçırılır; sağa gittikçe duyarlılık 1'e yaklaşır ama arama kesin aramanın maliyetine yaklaşır.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="vcd7-title vcd7-desc">
      <title id="vcd7-title">Yaklaşık aramada hız ile duyarlılık arasındaki denge</title>
      <desc id="vcd7-desc">Bir grafik. Yatay eksen yüzde 0,1'den yüzde 100'e logaritmik aday oranı, dikey eksen 0'dan 1'e recall@10. Altı LSH ayarının noktaları soldan sağa yükselen bir eğri çiziyor: yüzde 0,2 adayda 0,10; yüzde 0,7'de 0,15; yüzde 2,5'te 0,45; yüzde 8,2'de 0,87; yüzde 25,9'da 0,99; yüzde 64,3'te 1,00. En sağda yüzde 100 aday ve 1,00 duyarlılıkla kesin arama noktası var.</desc>

      <text class="t-sm t-b t-start" x="80" y="20">recall@10</text>
      <path class="l-axis" d="M80 260 H665" />
      <path class="l-axis" d="M80 260 V36" />

      <path class="l l-thin l-dash" d="M80 150 H660" />
      <path class="l l-thin l-dash" d="M80 40 H660" />
      <text class="t-xs t-muted t-end" x="72" y="260">0</text>
      <text class="t-xs t-muted t-end" x="72" y="150">0,5</text>
      <text class="t-xs t-muted t-end" x="72" y="40">1,0</text>

      <path class="l l-thin" d="M80 260 V266" />
      <path class="l l-thin" d="M273.3 260 V266" />
      <path class="l l-thin" d="M466.7 260 V266" />
      <path class="l l-thin" d="M660 260 V266" />
      <text class="t-xs t-muted" x="80" y="278">%0,1</text>
      <text class="t-xs t-muted" x="273.3" y="278">%1</text>
      <text class="t-xs t-muted" x="466.7" y="278">%10</text>
      <text class="t-xs t-muted" x="660" y="278">%100</text>
      <text class="t-xs t-muted" x="372" y="298">sorgu başına tam karşılaştırılan vektör oranı (logaritmik ölçek)</text>

      <path class="l-accent" d="M138.2 238 L243.4 227 L350.3 161 L450 68.6 L546.5 42.2 L622.9 40" />
      <circle class="dot-accent" cx="138.2" cy="238" r="5" />
      <circle class="dot-accent" cx="243.4" cy="227" r="5" />
      <circle class="dot-accent" cx="350.3" cy="161" r="5" />
      <circle class="dot-accent" cx="450" cy="68.6" r="5" />
      <circle class="dot-accent" cx="546.5" cy="42.2" r="5" />
      <circle class="dot-accent" cx="622.9" cy="40" r="5" />
      <circle class="dot" cx="660" cy="40" r="5" />

      <text class="t-xs t-start" x="146" y="250">10 bit · 1 tablo</text>
      <text class="t-xs t-start" x="251" y="240">8 bit · 1 tablo</text>
      <text class="t-xs t-start" x="358" y="170">8 bit · 4 tablo</text>
      <text class="t-xs t-start" x="458" y="80">8 bit · 16 tablo</text>
      <text class="t-xs" x="530" y="26">6 bit · 16 tablo</text>
      <text class="t-xs" x="612" y="58">4 bit · 16 tablo</text>
      <text class="t-xs t-b t-end" x="700" y="26">kesin</text>

      <text class="t-xs t-warn t-start" x="110" y="196">ucuz ama çok kaçırır</text>
      <text class="t-xs t-info t-start" x="540" y="120">neredeyse kesin, ama</text>
      <text class="t-xs t-info t-start" x="540" y="136">maliyet de kesine yakın</text>
    </svg>
  </DiagramFrame>
</template>
