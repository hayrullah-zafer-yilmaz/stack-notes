<template>
  <DiagramFrame caption="Üç güncellik azalma eğrisi, aynı ayarlarla: ölçek 180 gün, azalma 0,5. Üçü de 180 günlük belgeye 0,5 verir ama sonrası farklıdır. Üstel eğri yaşlı belgeleri hiçbir zaman sıfırlamaz; Gauss eğrisi başta yavaş, sonra hızlı düşer; doğrusal eğri ölçeğin iki katında sıfıra iner. Eğriler Elasticsearch belgelerindeki formüllerle hesaplandı.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="r12b-title r12b-desc">
      <title id="r12b-title">Güncellik azalma eğrileri: üstel, Gauss ve doğrusal</title>
      <desc id="r12b-desc">Yatay eksende belgenin yaşı 0'dan 540 güne, dikey eksende güncellik çarpanı 0'dan 1'e gider. Üç eğri 0. günde 1'den başlar ve 180. günde 0,5'te kesişir. Üstel eğri 540. günde 0,125'e iner. Gauss eğrisi 360. günde yaklaşık 0,06'ya, sonra sıfıra yakın bir değere iner. Doğrusal eğri 360. günde sıfıra ulaşır ve orada kalır.</desc>

      <text class="t-xs t-muted t-start" x="80" y="22">güncellik çarpanı</text>
      <path class="l-axis" d="M80 34 V220 H690" />
      <path class="l l-thin l-dash" d="M80 130 H680" />
      <path class="l l-thin l-dash" d="M280 40 V220" />

      <text class="t-xs t-muted t-end" x="72" y="40">1,0</text>
      <text class="t-xs t-muted t-end" x="72" y="130">0,5</text>
      <text class="t-xs t-muted t-end" x="72" y="220">0</text>

      <text class="t-xs t-muted" x="80" y="236">0</text>
      <text class="t-xs t-muted" x="280" y="236">180</text>
      <text class="t-xs t-muted" x="480" y="236">360</text>
      <text class="t-xs t-muted" x="680" y="236">540</text>
      <text class="t-xs t-muted" x="380" y="262">belgenin yaşı (gün)</text>

      <polyline class="l-accent" points="80,40 113,60 147,77 180,93 213,107 247,119 280,130 313,140 347,149 380,156 413,163 447,169 480,175 513,180 547,184 580,188 613,192 647,195 680,198" />
      <polyline class="l-info" points="80,40 113,43 147,53 180,69 213,88 247,109 280,130 313,150 347,168 380,182 413,194 447,202 480,209 513,213 547,216 580,218 613,219 647,219 680,220" />
      <polyline class="l-warn" points="80,40 113,55 147,70 180,85 213,100 247,115 280,130 313,145 347,160 380,175 413,190 447,205 480,220 680,220" />

      <circle class="dot-accent" cx="280" cy="130" r="4" />
      <text class="t-xs t-muted t-start" x="290" y="118">180. gün: 0,5</text>

      <rect class="n-plain" x="470" y="40" width="210" height="84" rx="8" />
      <path class="l-accent" d="M486 60 H516" />
      <text class="t-xs t-start" x="526" y="60">üstel (exp)</text>
      <path class="l-info" d="M486 82 H516" />
      <text class="t-xs t-start" x="526" y="82">Gauss (gauss)</text>
      <path class="l-warn" d="M486 104 H516" />
      <text class="t-xs t-start" x="526" y="104">doğrusal (linear)</text>
    </svg>
  </DiagramFrame>
</template>
