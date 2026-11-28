<template>
  <DiagramFrame caption="RCT-500 görevi için üç ek eğitimin maliyeti (Gururangan ve ark. 2020). Çubuk uzunluğu eğitim adımı sayısıdır, yanındaki değer kullanılan etiketsiz verinin boyutudur. TAPT, DAPT'ye göre yaklaşık 60 kat daha hızlı eğitilir ve çok daha az veri ister.">
    <svg viewBox="0 0 720 210" role="img" aria-labelledby="lmm8-title lmm8-desc">
      <title id="lmm8-title">TAPT, seçilmiş TAPT ve DAPT için eğitim adımı ve veri boyutu</title>
      <desc id="lmm8-desc">Üç yatay çubuk. TAPT: 200 adım, 80 KB veri. Seçilmiş TAPT: 8.800 adım, 27 MB veri. DAPT: 12.500 adım, 47 GB veri.</desc>

      <text class="t-xs t-muted t-start" x="190" y="30">eğitim adımı (çubuk) · etiketsiz veri boyutu</text>

      <text class="t-sm t-b t-end" x="176" y="65">TAPT</text>
      <rect class="n-accent" x="190" y="50" width="7" height="30" rx="2" />
      <text class="t-xs t-start" x="205" y="65">200 adım · 80 KB</text>

      <text class="t-sm t-b t-end" x="176" y="115">Seçilmiş TAPT</text>
      <rect class="n-info" x="190" y="100" width="317" height="30" rx="2" />
      <text class="t-xs t-start" x="515" y="115">8.800 adım · 27 MB</text>

      <text class="t-sm t-b t-end" x="176" y="165">DAPT</text>
      <rect class="n-warn" x="190" y="150" width="450" height="30" rx="2" />
      <text class="t-xs t-b t-on-warn t-end" x="630" y="165">12.500 adım · 47 GB</text>
    </svg>
  </DiagramFrame>
</template>
