<template>
  <DiagramFrame caption="Sayfadaki örnekte cevabın zinciri. p1, Ayşe Demir'i Veri Platformu ekibine; p2, bu ekibi Kerem Aydın'a; p3, Kerem Aydın'ı İzmir'e bağlar. Çok adımlı getirmede her paragraf, bir önceki adımın düşünce cümlesiyle bulunur. Tek adımlı getirme altı paragraf getirse bile p2'yi kaçırır, çünkü p2 sorudaki sözcüklerin hiçbirini taşımaz.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="r08o-title r08o-desc">
      <title id="r08o-title">Köprü varlıklarla üç adımlı bir cevap zinciri</title>
      <desc id="r08o-desc">Üst sırada soldan sağa: soru, p1 (Ayşe Demir'den Veri Platformu'na), p2 (Veri Platformu'ndan Kerem Aydın'a), p3 (Kerem Aydın'dan İzmir'e) ve cevap İzmir. p1'in altında sorgu: soru, p2'nin altında sorgu: düşünce 1, p3'ün altında sorgu: düşünce 2 yazar. Alt sırada tek adımlı getirmenin sonucu: p1 bulundu, p2 bulunamadı, p3 bulundu; toplam 3'te 2.</desc>
      <defs>
        <marker id="r08o-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="30">Çok adımlı getirme</text>

      <rect class="n" x="20" y="50" width="130" height="60" rx="8" />
      <text class="t-sm t-b" x="85" y="68">Soru</text>
      <text class="t-xs" x="85" y="86">Ayşe Demir'in</text>
      <text class="t-xs" x="85" y="100">yöneticisi nerede?</text>

      <path class="l" d="M150 80 H172" marker-end="url(#r08o-ah)" />

      <rect class="n-warn" x="176" y="50" width="125" height="60" rx="8" />
      <text class="t-sm t-b t-on-warn" x="238" y="68">p1</text>
      <text class="t-xs t-on-warn" x="238" y="86">Ayşe Demir →</text>
      <text class="t-xs t-on-warn" x="238" y="100">Veri Platformu</text>
      <text class="t-xs t-b t-accent" x="238" y="128">sorgu: soru</text>

      <path class="l" d="M301 80 H323" marker-end="url(#r08o-ah)" />

      <rect class="n-warn" x="327" y="50" width="125" height="60" rx="8" />
      <text class="t-sm t-b t-on-warn" x="389" y="68">p2</text>
      <text class="t-xs t-on-warn" x="389" y="86">Veri Platformu →</text>
      <text class="t-xs t-on-warn" x="389" y="100">Kerem Aydın</text>
      <text class="t-xs t-b t-accent" x="389" y="128">sorgu: düşünce 1</text>

      <path class="l" d="M452 80 H474" marker-end="url(#r08o-ah)" />

      <rect class="n-warn" x="478" y="50" width="125" height="60" rx="8" />
      <text class="t-sm t-b t-on-warn" x="540" y="68">p3</text>
      <text class="t-xs t-on-warn" x="540" y="86">Kerem Aydın →</text>
      <text class="t-xs t-on-warn" x="540" y="100">İzmir</text>
      <text class="t-xs t-b t-accent" x="540" y="128">sorgu: düşünce 2</text>

      <path class="l" d="M603 80 H625" marker-end="url(#r08o-ah)" />

      <rect class="n-tip" x="629" y="50" width="70" height="60" rx="8" />
      <text class="t-sm t-b t-on-tip" x="664" y="76">Cevap</text>
      <text class="t-xs t-on-tip" x="664" y="94">İzmir</text>

      <text class="t-sm t-b t-start" x="20" y="164">Tek adımlı (k = 6)</text>

      <rect class="n-tip" x="188" y="172" width="100" height="28" rx="6" />
      <text class="t-xs t-b t-on-tip" x="238" y="186">bulundu</text>

      <rect class="n-danger" x="339" y="172" width="100" height="28" rx="6" />
      <text class="t-xs t-b t-on-danger" x="389" y="186">bulunamadı</text>

      <rect class="n-tip" x="490" y="172" width="100" height="28" rx="6" />
      <text class="t-xs t-b t-on-tip" x="540" y="186">bulundu</text>

      <text class="t-sm t-b" x="664" y="190">2 / 3</text>

      <text class="t-xs t-muted t-start" x="20" y="226">p2 sorudaki sözcüklerin hiçbirini taşımaz; "Veri Platformu" öğrenilmeden bulunamaz.</text>
    </svg>
  </DiagramFrame>
</template>
