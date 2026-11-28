<template>
  <DiagramFrame caption="Gelişmiş RAG, basit RAG'in zincirine iki grup adım ekler. Getirme öncesinde indeks ve sorgu iyileştirilir; getirme sonrasında parçalar yeniden sıralanır, eşikten geçirilir, kısaltılır ve sıralanır. Getirme de üst veri filtresi ve hibrit aramayla güçlenir. Yine de her soru aynı adımlardan aynı sırayla geçer.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r09o-title r09o-desc">
      <title id="r09o-title">Gelişmiş RAG: getirme öncesi ve sonrası iyileştirmeler</title>
      <desc id="r09o-desc">Dört sütun soldan sağa oklarla bağlı: getirme öncesi, getirme, getirme sonrası ve üretim. Getirme öncesinin altında iki kutu: indeksleme için parça boyu, üst veri ve sürüm; sorgu için yeniden yazma ve genişletme. Getirmenin altında hibrit arama, üst veri filtresi ve geniş k. Getirme sonrasının altında iki kutu: yeniden sıralama için eşik ve çekimser kalma; sıkıştırma ve sıra için kısaltma ve kenarlara dizme. Üretimin altında atıflı cevap ve bilgi yok demek. En altta bütün sütunları kapsayan bir ok, zincirin hala tek yönlü olduğunu söyler.</desc>
      <defs>
        <marker id="r09o-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="30" width="190" height="44" rx="8" />
      <text class="t-sm t-b t-on-accent" x="115" y="52">Getirme öncesi</text>
      <path class="l" d="M210 52 H226" marker-end="url(#r09o-ah)" />
      <rect class="n-info" x="230" y="30" width="120" height="44" rx="8" />
      <text class="t-sm t-b t-on-info" x="290" y="52">Getirme</text>
      <path class="l" d="M350 52 H366" marker-end="url(#r09o-ah)" />
      <rect class="n-accent" x="370" y="30" width="190" height="44" rx="8" />
      <text class="t-sm t-b t-on-accent" x="465" y="52">Getirme sonrası</text>
      <path class="l" d="M560 52 H576" marker-end="url(#r09o-ah)" />
      <rect class="n-info" x="580" y="30" width="120" height="44" rx="8" />
      <text class="t-sm t-b t-on-info" x="640" y="52">Üretim</text>

      <rect class="n" x="20" y="95" width="190" height="58" rx="8" />
      <text class="t-sm t-b" x="115" y="114">İndeksleme</text>
      <text class="t-xs t-muted" x="115" y="135">parça boyu, üst veri, sürüm</text>
      <rect class="n" x="20" y="165" width="190" height="58" rx="8" />
      <text class="t-sm t-b" x="115" y="184">Sorgu</text>
      <text class="t-xs t-muted" x="115" y="205">yeniden yazma, genişletme</text>

      <rect class="n" x="230" y="95" width="120" height="128" rx="8" />
      <text class="t-sm t-b" x="290" y="130">Hibrit arama</text>
      <text class="t-xs t-muted" x="290" y="156">üst veri filtresi</text>
      <text class="t-xs t-muted" x="290" y="176">geniş k</text>

      <rect class="n" x="370" y="95" width="190" height="58" rx="8" />
      <text class="t-sm t-b" x="465" y="114">Yeniden sıralama</text>
      <text class="t-xs t-muted" x="465" y="135">eşik, çekimser kalma</text>
      <rect class="n" x="370" y="165" width="190" height="58" rx="8" />
      <text class="t-sm t-b" x="465" y="184">Sıkıştırma ve sıra</text>
      <text class="t-xs t-muted" x="465" y="205">kısaltma, kenarlara dizme</text>

      <rect class="n" x="580" y="95" width="120" height="128" rx="8" />
      <text class="t-sm t-b" x="640" y="130">Atıflı cevap</text>
      <text class="t-xs t-muted" x="640" y="156">gerekirse</text>
      <text class="t-xs t-muted" x="640" y="176">bilgi yok demek</text>

      <path class="l l-dash" d="M20 248 H696" marker-end="url(#r09o-ah)" />
      <text class="t-xs t-muted" x="360" y="268">hala tek yönlü bir zincir: her soru aynı adımlardan aynı sırayla geçer</text>
    </svg>
  </DiagramFrame>
</template>
