<template>
  <DiagramFrame caption="Ali'nin skorunun ortalama başvurudan başlayarak adım adım açıklanması. Ortalama başvuru 63 puan alır ve onay eşiğinin (60) üstündedir. Her özelliğin katkısı skoru biraz daha aşağı çeker; dört katkının toplamı −24'tür ve Ali'nin skoru 39'da kalır.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="yzi9-title yzi9-desc">
      <title id="yzi9-title">Özellik katkılarının şelale grafiği</title>
      <desc id="yzi9-desc">Yatay çubuklar. İlk çubuk ortalama başvurunun 63 puanlık skorudur. Ardından gecikme sayısı eksi 8, gelir eksi 6, borç oranı eksi 6 ve çalışma yılı eksi 4 puanlık kırmızı çubuklar basamak basamak sola iner. Son çubuk Ali'nin 39 puanlık skorudur. 60 puandaki kesikli dikey çizgi onay eşiğidir.</desc>

      <path class="l-axis" d="M200 266 H680" />
      <path class="l l-thin" d="M200 266 V272" />
      <path class="l l-thin" d="M320 266 V272" />
      <path class="l l-thin" d="M440 266 V272" />
      <path class="l l-thin" d="M560 266 V272" />
      <path class="l l-thin" d="M680 266 V272" />
      <text class="t-xs t-muted" x="200" y="286">0</text>
      <text class="t-xs t-muted" x="320" y="286">20</text>
      <text class="t-xs t-muted" x="440" y="286">40</text>
      <text class="t-xs t-muted" x="560" y="286">60</text>
      <text class="t-xs t-muted" x="680" y="286">80</text>
      <text class="t-xs t-muted" x="440" y="302">skor</text>

      <text class="t-sm t-end" x="185" y="40">Ortalama başvuru</text>
      <rect class="n-strong" x="200" y="28" width="378" height="24" rx="3" />
      <text class="t-sm t-b t-start" x="586" y="40">63</text>

      <text class="t-sm t-end" x="185" y="80">gecikme sayısı</text>
      <rect class="n-danger" x="530" y="68" width="48" height="24" rx="3" />
      <text class="t-sm t-b t-end t-danger" x="522" y="80">−8</text>

      <text class="t-sm t-end" x="185" y="120">gelir</text>
      <rect class="n-danger" x="494" y="108" width="36" height="24" rx="3" />
      <text class="t-sm t-b t-end t-danger" x="486" y="120">−6</text>

      <text class="t-sm t-end" x="185" y="160">borç oranı</text>
      <rect class="n-danger" x="458" y="148" width="36" height="24" rx="3" />
      <text class="t-sm t-b t-end t-danger" x="450" y="160">−6</text>

      <text class="t-sm t-end" x="185" y="200">çalışma yılı</text>
      <rect class="n-danger" x="434" y="188" width="24" height="24" rx="3" />
      <text class="t-sm t-b t-end t-danger" x="426" y="200">−4</text>

      <text class="t-sm t-b t-end" x="185" y="240">Ali'nin skoru</text>
      <rect class="n-accent" x="200" y="228" width="234" height="24" rx="3" />
      <text class="t-sm t-b t-start" x="442" y="240">39</text>

      <path class="l l-thin l-dash" d="M578 52 V68" />
      <path class="l l-thin l-dash" d="M530 92 V108" />
      <path class="l l-thin l-dash" d="M494 132 V148" />
      <path class="l l-thin l-dash" d="M458 172 V188" />
      <path class="l l-thin l-dash" d="M434 212 V228" />

      <path class="l-accent l-dash" d="M560 18 V262" />
      <text class="t-xs t-accent" x="620" y="12">onay eşiği: 60</text>
    </svg>
  </DiagramFrame>
</template>
