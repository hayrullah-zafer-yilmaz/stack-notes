<template>
  <DiagramFrame caption="Kirli ve temiz alt kümeleri ayrı ölçmek. Uydurma bir modelin 30 soruluk testteki doğruluğu: bütün test %63, eğitim verisinde örtüşmesi bulunan 10 soru %90, örtüşmesi olmayan 20 soru %50. Aradaki fark, puanın bir kısmının ezberden geldiğine işaret eder. Sayılar bu sayfadaki Python örneğinden alınmıştır.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="lmn8-title lmn8-desc">
      <title id="lmn8-title">Kirli ve temiz alt kümelerde doğruluk</title>
      <desc id="lmn8-desc">Üç dikey çubuk: tüm test yüzde 63, kirli alt küme yüzde 90, temiz alt küme yüzde 50. Kirli çubuk en yüksektir.</desc>

      <path class="l l-thin l-dash" d="M160 150 H600" />
      <text class="t-xs t-muted t-end" x="152" y="150">%50</text>
      <text class="t-xs t-muted t-end" x="152" y="250">%0</text>

      <rect class="n-info" x="200" y="124" width="90" height="126" rx="3" />
      <text class="t-b t-info" x="245" y="110">%63</text>
      <text class="t-sm" x="245" y="266">Tüm test (30)</text>

      <rect class="n-danger" x="335" y="70" width="90" height="180" rx="3" />
      <text class="t-b t-danger" x="380" y="56">%90</text>
      <text class="t-sm" x="380" y="266">Kirli (10)</text>

      <rect class="n-tip" x="470" y="150" width="90" height="100" rx="3" />
      <text class="t-b t-tip" x="515" y="136">%50</text>
      <text class="t-sm" x="515" y="266">Temiz (20)</text>

      <path class="l-axis" d="M160 250 H600" />
    </svg>
  </DiagramFrame>
</template>
