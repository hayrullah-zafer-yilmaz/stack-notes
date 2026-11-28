<template>
  <DiagramFrame caption="Üç veri dağılımı (şematik). Genel ön eğitim verisi geniştir ama bir alanın, örneğin biyomedikal makalelerin, ancak küçük bir kısmını kapsar. Görevin verisi alanın içinde, daha da dar bir köşedir. DAPT modeli alana, TAPT ise doğrudan görev verisine yaklaştırır. Çizim Gururangan ve arkadaşlarının (2020) şekline dayanır.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="lmm6-title lmm6-desc">
      <title id="lmm6-title">Genel veri, alan verisi ve görev verisi</title>
      <desc id="lmm6-desc">Solda kesikli çizgili büyük bir elips genel ön eğitim verisini gösterir. Sağda onunla kısmen örtüşen dolu bir elips alanı, örneğin biyomedikal makaleleri gösterir. Alan elipsinin içinde küçük bir elips görev verisini gösterir.</desc>

      <ellipse class="n-info" cx="470" cy="140" rx="170" ry="105" />
      <ellipse class="n-accent" cx="520" cy="152" rx="80" ry="48" />
      <ellipse class="n-ghost" cx="250" cy="140" rx="210" ry="115" />

      <text class="t-sm t-b" x="150" y="132">Genel ön eğitim verisi</text>
      <text class="t-xs t-muted" x="150" y="152">web, haber, kitap</text>

      <text class="t-sm t-b t-on-info" x="520" y="64">Alan (DAPT)</text>
      <text class="t-xs t-on-info" x="520" y="82">biyomedikal makaleler</text>

      <text class="t-sm t-b t-on-accent" x="520" y="144">Görev (TAPT)</text>
      <text class="t-xs t-on-accent" x="520" y="164">örnek: ChemProt</text>

      <text class="t-xs t-muted t-start" x="20" y="270">Şematik çizim; alanların büyüklükleri ölçekli değildir.</text>
    </svg>
  </DiagramFrame>
</template>
