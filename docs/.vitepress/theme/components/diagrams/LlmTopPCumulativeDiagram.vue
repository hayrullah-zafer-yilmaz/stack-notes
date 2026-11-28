<template>
  <DiagramFrame caption="Top-p = 0.9 kesmesi. Kelimeler olasılığa göre sıralanır ve olasılıklar soldan sağa toplanır. Toplam 0.9'u ilk geçtiği yerde durulur: bulutlu eklenince toplam 0.939 olur. Bu beş kelime çekirdeği oluşturur, nemli, kötü ve masa kesilir.">
    <svg viewBox="0 0 720 386" role="img" aria-labelledby="lmg9-title lmg9-desc">
      <title id="lmg9-title">Top-p = 0.9 için birikimli olasılık ve çekirdek</title>
      <desc id="lmg9-desc">Sekiz sütun: güzel 0.406, sıcak 0.246, soğuk 0.149, güneşli 0.082, bulutlu 0.055, nemli 0.033, kötü 0.020, masa 0.007. Üzerlerinde birikimli olasılık çizgisi 0.406, 0.653, 0.802, 0.884, 0.939, 0.972, 0.993 ve 1.000 değerlerinden geçer. 0.9 yüksekliğinde kesikli bir çizgi vardır. İlk beş sütun çekirdek olarak vurgulanmıştır.</desc>
      <path class="l-axis" d="M70 44 V300 H720" />
      <text class="t-xs t-muted t-end" x="62" y="300">0</text>
      <text class="t-xs t-muted t-end" x="62" y="175">0.5</text>
      <text class="t-xs t-muted t-end" x="62" y="50">1</text>
      <path class="l-warn l-dash" d="M70 75 H720" />
      <text class="t-xs t-b t-warn t-end" x="62" y="75">p = 0.9</text>
      <rect class="n-accent" x="92" y="198.4" width="36" height="101.6" rx="2" />
      <text class="t-sm t-b" x="110" y="316">güzel</text>
      <text class="t-xs t-muted" x="110" y="334">0.406</text>
      <rect class="n-accent" x="172" y="238.4" width="36" height="61.6" rx="2" />
      <text class="t-sm t-b" x="190" y="316">sıcak</text>
      <text class="t-xs t-muted" x="190" y="334">0.246</text>
      <rect class="n-accent" x="252" y="262.6" width="36" height="37.4" rx="2" />
      <text class="t-sm t-b" x="270" y="316">soğuk</text>
      <text class="t-xs t-muted" x="270" y="334">0.149</text>
      <rect class="n-accent" x="332" y="279.5" width="36" height="20.5" rx="2" />
      <text class="t-sm t-b" x="350" y="316">güneşli</text>
      <text class="t-xs t-muted" x="350" y="334">0.082</text>
      <rect class="n-accent" x="412" y="286.3" width="36" height="13.7" rx="2" />
      <text class="t-sm t-b" x="430" y="316">bulutlu</text>
      <text class="t-xs t-muted" x="430" y="334">0.055</text>
      <rect class="n-strong" x="492" y="291.7" width="36" height="8.3" rx="2" />
      <text class="t-sm t-muted" x="510" y="316">nemli</text>
      <text class="t-xs t-muted" x="510" y="334">0.033</text>
      <rect class="n-strong" x="572" y="294.9" width="36" height="5.1" rx="2" />
      <text class="t-sm t-muted" x="590" y="316">kötü</text>
      <text class="t-xs t-muted" x="590" y="334">0.020</text>
      <rect class="n-strong" x="652" y="298.1" width="36" height="1.9" rx="2" />
      <text class="t-sm t-muted" x="670" y="316">masa</text>
      <text class="t-xs t-muted" x="670" y="334">0.007</text>
      <path class="l-info" d="M110 198.4 L190 136.9 L270 99.5 L350 79.0 L430 65.3 L510 56.9 L590 51.9 L670 50.0" />
      <circle class="dot" cx="110" cy="198.4" r="4" />
      <text class="t-xs t-b t-info" x="110" y="184.4">0.406</text>
      <circle class="dot" cx="190" cy="136.9" r="4" />
      <text class="t-xs t-b t-info" x="190" y="122.9">0.653</text>
      <circle class="dot" cx="270" cy="99.5" r="4" />
      <text class="t-xs t-b t-info" x="270" y="85.5">0.802</text>
      <circle class="dot" cx="350" cy="79.0" r="4" />
      <text class="t-xs t-b t-info" x="350" y="97">0.884</text>
      <circle class="dot" cx="430" cy="65.3" r="4" />
      <text class="t-xs t-b t-info" x="430" y="51.3">0.939</text>
      <circle class="dot" cx="510" cy="56.9" r="4" />
      <text class="t-xs t-b t-info" x="510" y="42.9">0.972</text>
      <circle class="dot" cx="590" cy="51.9" r="4" />
      <text class="t-xs t-b t-info" x="590" y="37.9">0.993</text>
      <circle class="dot" cx="670" cy="50.0" r="4" />
      <text class="t-xs t-b t-info" x="670" y="36">1.000</text>
      <path class="l-accent" d="M76 350 V358 H464 V350" />
      <text class="t-sm t-b t-accent" x="270" y="374">çekirdek: 5 kelime, birikimli toplam 0.939 ≥ 0.9</text>
      <text class="t-sm t-muted" x="590" y="374">kesilir</text>
      <circle class="dot" cx="80" cy="20" r="4" />
      <path class="l-info" d="M70 20 H90" />
      <text class="t-xs t-start" x="98" y="20">birikimli olasılık</text>
      <rect class="n-accent" x="240" y="14" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="260" y="20">kelimenin kendi olasılığı</text>
    </svg>
  </DiagramFrame>
</template>
