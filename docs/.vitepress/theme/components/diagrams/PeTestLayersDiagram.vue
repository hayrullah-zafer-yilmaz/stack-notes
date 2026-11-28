<template>
  <DiagramFrame caption="Prompt testlerinin katmanları. Tabanda kodla yazılan denetimler vardır: biçim, içerik, uzunluk ve düzenli ifade. Ucuzdur, hızlıdır, her değişiklikte bütün test kümesinde çalışır. Ortada bir modelin ölçüt listesiyle verdiği kararlar, tepede insan incelemesi bulunur. Yukarı çıktıkça her denetim daha pahalı ve yavaş olur, bu yüzden daha az sayıda örnekte kullanılır.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="peg11-title peg11-desc">
      <title id="peg11-title">Prompt testlerinin üç katmanı</title>
      <desc id="peg11-desc">Üç katmanlı bir piramit. Tabanda kod denetimleri: biçim, içerir, uzunluk, düzenli ifade; her değişiklikte, bütün kümede. Ortada model puanlayıcı: ölçüt listesiyle karar; örneklemle. Tepede insan incelemesi: az sayıda, pahalı. Sağda yukarı doğru bir ok: maliyet ve süre artar.</desc>
      <defs>
        <marker id="peg11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <polygon class="n-tip" points="60,250 580,250 520,180 120,180" />
      <text class="t-sm t-b t-on-tip" x="320" y="204">Kod denetimleri</text>
      <text class="t-xs t-on-tip" x="320" y="228">biçim, içerir, uzunluk, düzenli ifade: her değişiklikte, bütün kümede</text>

      <polygon class="n-info" points="125,174 515,174 455,104 185,104" />
      <text class="t-sm t-b t-on-info" x="320" y="128">Model puanlayıcı</text>
      <text class="t-xs t-on-info" x="320" y="152">ölçüt listesiyle karar: örneklemle</text>

      <polygon class="n-accent" points="190,98 450,98 380,28 260,28" />
      <text class="t-sm t-b t-on-accent" x="320" y="56">İnsan</text>
      <text class="t-xs t-on-accent" x="320" y="78">az sayıda, pahalı</text>

      <path class="l" d="M630 250 V36" marker-end="url(#peg11-ah)" />
      <text class="t-xs t-muted t-start" x="640" y="60">maliyet</text>
      <text class="t-xs t-muted t-start" x="640" y="76">ve süre</text>
      <text class="t-xs t-muted t-start" x="640" y="92">artar</text>
      <text class="t-xs t-muted t-start" x="640" y="214">örnek sayısı</text>
      <text class="t-xs t-muted t-start" x="640" y="230">en fazla</text>
    </svg>
  </DiagramFrame>
</template>
