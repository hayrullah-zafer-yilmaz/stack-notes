<template>
  <DiagramFrame caption="Temsili bir çizim, ölçüm değildir. Sohbet uzadıkça model persona kurallarından uzaklaşabilir: hitap, ton ya da uzunluk kuralları ilk turlardaki kadar sıkı izlenmez. Li ve arkadaşları (2024), yaygın sohbet modellerinde bu kaymanın sekiz tur içinde belirgin hale geldiğini ölçtü. Kuralları her istekte sistem prompt'unda göndermek, uzun sohbetlerde kısa bir hatırlatma eklemek ve çok turlu test yazmak kaymayı azaltır.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="peb4-title peb4-desc">
      <title id="peb4-title">Uzun sohbette persona kayması (temsili)</title>
      <desc id="peb4-desc">Yatay eksende sohbet turları 1'den 8'e kadar, dikey eksende persona kurallarına uyum. Turuncu kesikli çizgi hatırlatmasız sohbeti gösterir ve turlar ilerledikçe aşağı iner. Yeşil düz çizgi hatırlatmalı ve test edilmiş sohbeti gösterir ve yükseğe yakın kalır.</desc>

      <path class="l-axis" d="M80 30 V220 H660" />
      <text class="t-xs t-muted" x="40" y="40">yüksek</text>
      <text class="t-xs t-muted" x="40" y="210">düşük</text>
      <text class="t-xs t-muted" x="26" y="125" transform="rotate(-90 26 125)">kurallara uyum</text>

      <text class="t-xs t-muted" x="110" y="236">1</text>
      <text class="t-xs t-muted" x="180" y="236">2</text>
      <text class="t-xs t-muted" x="250" y="236">3</text>
      <text class="t-xs t-muted" x="320" y="236">4</text>
      <text class="t-xs t-muted" x="390" y="236">5</text>
      <text class="t-xs t-muted" x="460" y="236">6</text>
      <text class="t-xs t-muted" x="530" y="236">7</text>
      <text class="t-xs t-muted" x="600" y="236">8</text>
      <text class="t-xs t-muted" x="370" y="258">sohbet turu</text>

      <path class="l-tip" d="M110 50 L180 52 L250 56 L320 54 L390 58 L460 56 L530 60 L600 58" />
      <circle class="dot" cx="110" cy="50" r="4" />
      <circle class="dot" cx="600" cy="58" r="4" />

      <path class="l-warn l-dash" d="M110 50 L180 62 L250 84 L320 100 L390 128 L460 146 L530 170 L600 186" />
      <circle class="dot" cx="600" cy="186" r="4" />

      <text class="t-xs t-tip t-end" x="700" y="42">hatırlatma + çok turlu test</text>
      <text class="t-xs t-warn t-end" x="700" y="204">hatırlatma yok</text>
    </svg>
  </DiagramFrame>
</template>
