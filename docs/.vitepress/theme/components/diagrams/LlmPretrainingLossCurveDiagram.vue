<template>
  <DiagramFrame caption="Ön eğitimde kayıp eğrisinin tipik biçimi (şematik, ölçeksiz). Başta model rastgele tahmin yaptığı için kayıp yüksektir. Kayıp hızla düşer, sonra düşüş yavaşlar. Eğrinin sonundaki küçük kazançlar için bile çok sayıda token gerekir.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="lmm3-title lmm3-desc">
      <title id="lmm3-title">Ön eğitim boyunca kaybın düşüşü</title>
      <desc id="lmm3-desc">Yatay eksen görülen token sayısı, dikey eksen kayıp. Eğri solda yüksekten başlar, hızla düşer ve sağa doğru yataylaşır. Başlangıç noktası rastgele tahmin, son nokta yavaş iyileşme olarak işaretlenmiştir.</desc>

      <path class="l-axis" d="M80 26 V210 H690" />
      <text class="t-sm t-muted" x="44" y="118" transform="rotate(-90 44 118)">kayıp</text>
      <text class="t-sm t-muted" x="385" y="236">görülen token sayısı (eğitim ilerledikçe)</text>

      <path class="l-accent" d="M90 44 C 150 150, 250 182, 670 192" />
      <circle class="dot-accent" cx="90" cy="44" r="5" />
      <circle class="dot" cx="670" cy="192" r="5" />

      <text class="t-xs t-start" x="104" y="40">başta: rastgele tahmin, kayıp yüksek</text>
      <text class="t-xs t-start" x="176" y="118">hızlı düşüş: sık kalıplar öğrenilir</text>
      <text class="t-xs t-end" x="666" y="170">sonra: her kazanç için çok daha fazla token</text>
      <text class="t-xs t-muted t-end" x="690" y="30">şematik, ölçeksiz</text>
    </svg>
  </DiagramFrame>
</template>
