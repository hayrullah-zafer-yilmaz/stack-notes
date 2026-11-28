<template>
  <DiagramFrame caption="Seyrek bir model iki farklı bütçeye iki farklı boy gösterir. Mixtral 8x7B belleğe 46,7 milyar parametrenin hepsini yükletir, yani bellek açısından 47B'lik yoğun bir model kadar yer tutar. Ama her token'da yalnızca 12,9 milyarı çalıştığı için işlem açısından 13B'lik yoğun bir modele yakındır. Bellek değerleri BF16 (parametre başına 2 bayt) içindir; 47B'lik yoğun model karşılaştırma için varsayılmıştır.">
    <svg viewBox="0 0 720 262" role="img" aria-labelledby="lml5-title lml5-desc">
      <title id="lml5-title">Bellek ve işlem bütçesi: yoğun modeller ile Mixtral 8x7B</title>
      <desc id="lml5-desc">Üç satırlık yatay çubuk grafik. Yoğun 13B modelde bellek çubuğu 13 milyar parametre ve 26 GB, işlem çubuğu 13 milyar etkin parametredir. Mixtral 8x7B'de bellek çubuğu 46,7 milyar parametre ve 93 GB, işlem çubuğu 12,9 milyar etkin parametredir. Varsayımsal yoğun 47B modelde iki çubuk da 47 milyardır, bellek 94 GB'tır.</desc>

      <rect class="n-info" x="190" y="13" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="210" y="20">bellek: toplam parametre (BF16)</text>
      <rect class="n-accent" x="430" y="13" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="450" y="20">işlem: token başına etkin parametre</text>

      <text class="t-b t-end" x="176" y="62">Yoğun 13B</text>
      <text class="t-xs t-muted t-end" x="176" y="80">tüm parametreler etkin</text>
      <rect class="n-info" x="190" y="50" width="111" height="16" rx="2" />
      <text class="t-xs t-start" x="309" y="58">13B · 26 GB</text>
      <rect class="n-accent" x="190" y="72" width="111" height="16" rx="2" />
      <text class="t-xs t-start" x="309" y="80">13B etkin</text>

      <text class="t-b t-end" x="176" y="142">Mixtral 8x7B</text>
      <text class="t-xs t-muted t-end" x="176" y="160">seyrek, top-2</text>
      <rect class="n-info" x="190" y="130" width="397" height="16" rx="2" />
      <text class="t-xs t-start" x="595" y="138">46,7B · 93 GB</text>
      <rect class="n-accent" x="190" y="152" width="110" height="16" rx="2" />
      <text class="t-xs t-start" x="308" y="160">12,9B etkin</text>

      <text class="t-b t-end" x="176" y="222">Yoğun 47B</text>
      <text class="t-xs t-muted t-end" x="176" y="240">varsayımsal</text>
      <rect class="n-info" x="190" y="210" width="400" height="16" rx="2" />
      <text class="t-xs t-start" x="598" y="218">47B · 94 GB</text>
      <rect class="n-accent" x="190" y="232" width="400" height="16" rx="2" />
      <text class="t-xs t-start" x="598" y="240">47B etkin</text>
    </svg>
  </DiagramFrame>
</template>
