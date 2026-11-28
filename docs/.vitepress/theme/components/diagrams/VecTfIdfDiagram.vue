<template>
  <DiagramFrame caption="b1 belgesindeki üç sözcüğün TF-IDF hesabı. Çubukların boyu değerle orantılıdır. “geldi” hem belgede iki kez geçtiği hem de derlemde nadir olduğu için en yüksek ağırlığı alır. “kargo” ile “ve” belgede aynı sıklıktadır, ama “ve” dört belgenin üçünde geçtiği için IDF'i düşüktür ve ağırlığı küçük kalır.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="vca10-title vca10-desc">
      <title id="vca10-title">TF ile IDF'in çarpımı</title>
      <desc id="vca10-desc">Üç satır: geldi, kargo ve ve. Her satırda soldan sağa üç çubuk: TF, IDF ve TF-IDF. Geldi için 0,286 çarpı 1,386 eşittir 0,396. Kargo için 0,143 çarpı 0,693 eşittir 0,099. Ve için 0,143 çarpı 0,288 eşittir 0,041. Geldi satırındaki sonuç çubuğu en uzun, ve satırındaki en kısa.</desc>

      <text class="t-sm t-b" x="200" y="24">TF (belgede sıklık)</text>
      <text class="t-sm t-b" x="410" y="24">IDF (derlemde nadirlik)</text>
      <text class="t-sm t-b" x="610" y="24">TF-IDF</text>

      <text class="t-b t-end" x="100" y="70">geldi</text>
      <rect class="n-info" x="120" y="58" width="57" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="184" y="70">0,286</text>
      <text class="t-lg t-muted" x="270" y="70">×</text>
      <rect class="n-tip" x="300" y="58" width="139" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="446" y="70">1,386</text>
      <text class="t-lg t-muted" x="510" y="70">=</text>
      <rect class="n-accent" x="530" y="58" width="119" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="656" y="70">0,396</text>

      <text class="t-b t-end" x="100" y="120">kargo</text>
      <rect class="n-info" x="120" y="108" width="29" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="156" y="120">0,143</text>
      <text class="t-lg t-muted" x="270" y="120">×</text>
      <rect class="n-tip" x="300" y="108" width="69" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="376" y="120">0,693</text>
      <text class="t-lg t-muted" x="510" y="120">=</text>
      <rect class="n-accent" x="530" y="108" width="30" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="567" y="120">0,099</text>

      <text class="t-b t-end" x="100" y="170">ve</text>
      <rect class="n-info" x="120" y="158" width="29" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="156" y="170">0,143</text>
      <text class="t-lg t-muted" x="270" y="170">×</text>
      <rect class="n-tip" x="300" y="158" width="29" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="336" y="170">0,288</text>
      <text class="t-lg t-muted" x="510" y="170">=</text>
      <rect class="n-accent" x="530" y="158" width="12" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="549" y="170">0,041</text>

      <text class="t-xs t-muted" x="200" y="210">2/7 ya da 1/7</text>
      <text class="t-xs t-muted" x="410" y="210">ln(4/1), ln(4/2), ln(4/3)</text>
      <text class="t-xs t-muted" x="610" y="210">ağırlık</text>
    </svg>
  </DiagramFrame>
</template>
