<template>
  <DiagramFrame caption="Anthropic'in Eylül 2024 yazısındaki getirme başarısızlık oranları: ilk 20 parçada bulunamayan ilgili belgelerin oranı (1 − recall@20), kod tabanı, kurgu, ArXiv ve bilim makalesi alanlarının ortalaması. Bağlam eklenmeden önceki başlangıçta oran %5,7'dir; bağlamlı gömme %3,7'ye, bağlamlı BM25 eklemek %2,9'a, yeniden sıralama da %1,9'a indirir. Parantez içindeki sayılar bu başlangıca göre göreli azalmadır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r08m-title r08m-desc">
      <title id="r08m-title">Bağlamsal getirmenin başarısızlık oranları</title>
      <desc id="r08m-desc">Dört yatay çubuk. Bağlam eklenmeden önceki başlangıç yüzde 5,7. Bağlamlı gömme yüzde 3,7, yüzde 35 azalma. Bağlamlı gömme ile bağlamlı BM25 yüzde 2,9, yüzde 49 azalma. Bunlara yeniden sıralama eklenince yüzde 1,9, yüzde 67 azalma.</desc>

      <path class="l-axis" d="M260 30 V210" />

      <text class="t-sm t-end" x="250" y="54">Başlangıç (bağlam yok)</text>
      <rect class="n-ghost" x="260" y="40" width="380" height="28" rx="3" />
      <text class="t-xs t-b t-start" x="648" y="54">%5,7</text>

      <text class="t-sm t-end" x="250" y="99">Bağlamlı gömme</text>
      <rect class="n-info" x="260" y="85" width="247" height="28" rx="3" />
      <text class="t-xs t-b t-start" x="515" y="99">%3,7 (−%35)</text>

      <text class="t-sm t-end" x="250" y="144">Bağlamlı gömme + bağlamlı BM25</text>
      <rect class="n-info" x="260" y="130" width="193" height="28" rx="3" />
      <text class="t-xs t-b t-start" x="461" y="144">%2,9 (−%49)</text>

      <text class="t-sm t-end" x="250" y="189">+ yeniden sıralama (Cohere)</text>
      <rect class="n-tip" x="260" y="175" width="127" height="28" rx="3" />
      <text class="t-xs t-b t-start" x="395" y="189">%1,9 (−%67)</text>

      <text class="t-xs t-muted t-start" x="40" y="236">İlk 20 parçada bulunamayan ilgili belge oranı (1 − recall@20), dört alanın ortalaması</text>
    </svg>
  </DiagramFrame>
</template>
