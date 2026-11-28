<template>
  <DiagramFrame caption="Sayfadaki Python örneğinin işlemler çizgesi ve gerçek çıktısı. 32 rakamlık liste ikiye bölünür, her parça üç kez sıralatılıp hata puanı en düşük aday tutulur, parçalar üç kez birleştirilip en iyisi seçilir ve kalan hata bir iyileştirme adımıyla giderilir. Sayılar sahte modelin hata puanlarıdır; aynı sahte model listeyi tek seferde sıralarken 7 hata yaptı.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="ped9-title ped9-desc">
      <title id="ped9-title">Düşünce çizgesiyle sıralama: böl, sırala, birleştir, iyileştir</title>
      <desc id="ped9-desc">Solda girdi kutusu: 32 rakam. İki oka ayrılır: parça 1 (16 rakam), üç sıralama denemesinin hataları 3, 1 ve 2, seçilen 1; parça 2 (16 rakam), hatalar 1, 2 ve 0, seçilen 0. İki parça birleştirme kutusuna gider: üç denemenin hataları 1, 1, 1, seçilen 1. Ardından kendi üzerine dönen okla iyileştirme kutusu: hata 1'den 0'a. Altta karşılaştırma kutusu: tek seferde sıralama, hata 7.</desc>
      <defs>
        <marker id="ped9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="ped9-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="116" width="110" height="60" rx="6" />
      <text class="t-sm t-b" x="75" y="138">Girdi</text>
      <text class="t-xs t-muted" x="75" y="158">32 rakam</text>

      <path class="l" d="M130 136 C150 136 150 90 166 90" marker-end="url(#ped9-ah)" />
      <path class="l" d="M130 156 C150 156 150 200 166 200" marker-end="url(#ped9-ah)" />
      <text class="t-xs t-muted" x="150" y="148">böl</text>

      <rect class="n-accent" x="170" y="60" width="170" height="60" rx="6" />
      <text class="t-sm t-b t-on-accent" x="255" y="80">Parça 1 (16)</text>
      <text class="t-xs t-on-accent" x="255" y="102">sırala ×3: 3, 1, 2 → 1</text>

      <rect class="n-accent" x="170" y="170" width="170" height="60" rx="6" />
      <text class="t-sm t-b t-on-accent" x="255" y="190">Parça 2 (16)</text>
      <text class="t-xs t-on-accent" x="255" y="212">sırala ×3: 1, 2, 0 → 0</text>

      <path class="l" d="M340 90 C360 90 360 136 376 136" marker-end="url(#ped9-ah)" />
      <path class="l" d="M340 200 C360 200 360 156 376 156" marker-end="url(#ped9-ah)" />

      <rect class="n-info" x="380" y="116" width="150" height="60" rx="6" />
      <text class="t-sm t-b t-on-info" x="455" y="136">Birleştir ×3</text>
      <text class="t-xs t-on-info" x="455" y="158">1, 1, 1 → 1</text>

      <path class="l" d="M530 146 H566" marker-end="url(#ped9-ah)" />

      <rect class="n-tip" x="570" y="116" width="130" height="60" rx="6" />
      <text class="t-sm t-b t-on-tip" x="635" y="136">İyileştir</text>
      <text class="t-xs t-on-tip" x="635" y="158">hata 1 → 0</text>
      <path class="l-accent" d="M610 116 C610 82 660 82 660 112" marker-end="url(#ped9-ah-accent)" />
      <text class="t-xs t-muted" x="635" y="74">puan düşerse tut</text>

      <rect class="n-warn" x="170" y="256" width="360" height="40" rx="6" />
      <text class="t-xs t-on-warn" x="350" y="276">Karşılaştırma: aynı liste tek seferde sıralatılınca hata 7</text>
    </svg>
  </DiagramFrame>
</template>
