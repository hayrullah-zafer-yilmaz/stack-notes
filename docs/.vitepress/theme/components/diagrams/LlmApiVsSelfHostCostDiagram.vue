<template>
  <DiagramFrame caption="Örnek varsayımlarla günlük maliyet: API'de her istek ödenir, bu yüzden maliyet istek sayısıyla düz bir çizgi halinde artar. Kendi sunucunuzda ise GPU kiralanır; maliyet, yeni bir GPU gerektiğinde basamak basamak yükselir. Bu varsayımlarla iki çizgi günde yaklaşık 10.000 istekte kesişir. Fiyatlar uydurmadır ve iki tarafta aynı model kullanılmaz.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="lmb6-title lmb6-desc">
      <title id="lmb6-title">API ile kendi sunucunun günlük maliyet karşılaştırması</title>
      <desc id="lmb6-desc">Yatay eksen günlük istek sayısı, 0'dan 100.000'e. Dikey eksen günlük dolar, 0'dan 600'e. API çizgisi 0'dan 600 dolara düz yükselir. Kendi sunucu çizgisi 60 dolardan başlar ve basamaklarla 300 dolara çıkar. Kesişme noktası günde 10.000 istektedir.</desc>

      <path class="l-accent" d="M80 30 H110" />
      <text class="t-xs t-start" x="116" y="30">API: token başına ödeme</text>
      <path class="l-tip" d="M330 30 H360" />
      <text class="t-xs t-start" x="366" y="30">kendi sunucunuz: GPU başına ödeme</text>

      <path class="l-axis" d="M80 60 V260 H680" />
      <path class="l l-thin l-dash" d="M80 193.3 H680" />
      <path class="l l-thin l-dash" d="M80 126.7 H680" />
      <path class="l l-thin l-dash" d="M80 60 H680" />
      <text class="t-xs t-muted t-end" x="72" y="260">0</text>
      <text class="t-xs t-muted t-end" x="72" y="193.3">200</text>
      <text class="t-xs t-muted t-end" x="72" y="126.7">400</text>
      <text class="t-xs t-muted t-end" x="72" y="60">600</text>
      <text class="t-xs t-muted t-end" x="72" y="44">$ / gün</text>

      <text class="t-xs t-muted" x="80" y="276">0</text>
      <text class="t-xs t-muted" x="230" y="276">25.000</text>
      <text class="t-xs t-muted" x="380" y="276">50.000</text>
      <text class="t-xs t-muted" x="530" y="276">75.000</text>
      <text class="t-xs t-muted" x="670" y="276">100.000</text>
      <text class="t-xs t-muted" x="380" y="296">günlük istek sayısı</text>

      <path class="l-accent" d="M80 260 L680 60" />
      <path class="l-tip" d="M80 240 H213.3 V220 H346.7 V200 H480 V180 H613.3 V160 H680" />
      <text class="t-xs t-accent t-start" x="686" y="68">600 $</text>
      <text class="t-xs t-tip t-start" x="686" y="160">300 $</text>
      <text class="t-xs t-tip t-start" x="86" y="232">60 $</text>

      <path class="l l-thin" d="M140 236 V188" />
      <circle class="dot-accent" cx="140" cy="240" r="4" />
      <text class="t-xs t-b t-start" x="96" y="180">başa baş: günde ~10.000 istek</text>
    </svg>
  </DiagramFrame>
</template>
