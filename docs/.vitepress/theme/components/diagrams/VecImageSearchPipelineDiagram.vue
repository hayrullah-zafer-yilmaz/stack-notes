<template>
  <DiagramFrame caption="Ters görüntü aramasının iki aşaması. Hazırlıkta koleksiyondaki her görüntü bir kez vektöre çevrilir ve üst verisiyle birlikte bir indekse yazılır. Her aramada sorgu görüntüsü aynı modelden geçer ve indeksteki en yakın k vektör bulunur. İki aşamada aynı model ve aynı ön işleme kullanılmazsa vektörler karşılaştırılamaz.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcb2-title vcb2-desc">
      <title id="vcb2-title">Ters görüntü aramasının akışı</title>
      <desc id="vcb2-desc">Üst satır hazırlık aşamasıdır: koleksiyon görüntüleri, gömme modeli, vektör ve üst veri, indeks kutuları oklarla bağlıdır. Alt satır sorgu aşamasıdır: sorgu görüntüsü, aynı gömme modeli, sorgu vektörü ve en yakın k komşu kutuları. İndeksten en yakın k komşu kutusuna aşağı doğru bir ok iner. En altta sonuçların benzerlik puanına göre sıralandığı yazılıdır.</desc>
      <defs>
        <marker id="vcb2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcb2-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="28">1. Hazırlık (bir kez)</text>
      <rect class="n" x="20" y="44" width="125" height="56" rx="6" />
      <text class="t-sm" x="82" y="64">koleksiyondaki</text>
      <text class="t-sm" x="82" y="82">görüntüler</text>
      <rect class="n-accent" x="180" y="44" width="135" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="247" y="64">gömme modeli</text>
      <text class="t-xs t-on-accent" x="247" y="82">CNN ya da ViT</text>
      <rect class="n" x="350" y="44" width="150" height="56" rx="6" />
      <text class="t-sm" x="425" y="64">vektör + üst veri</text>
      <text class="t-xs t-mono t-muted" x="425" y="82">[0.12, -0.40, ...]</text>
      <rect class="n-info" x="535" y="44" width="165" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="617" y="64">indeks</text>
      <text class="t-xs t-on-info" x="617" y="82">milyonlarca vektör</text>

      <path class="l" d="M145 72 H176" marker-end="url(#vcb2-ah)" />
      <path class="l" d="M315 72 H346" marker-end="url(#vcb2-ah)" />
      <path class="l" d="M500 72 H531" marker-end="url(#vcb2-ah)" />

      <text class="t-sm t-b t-start" x="20" y="152">2. Sorgu (her aramada)</text>
      <rect class="n" x="20" y="168" width="125" height="56" rx="6" />
      <text class="t-sm" x="82" y="188">kullanıcının</text>
      <text class="t-sm" x="82" y="206">görüntüsü</text>
      <rect class="n-accent" x="180" y="168" width="135" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="247" y="188">aynı gömme</text>
      <text class="t-sm t-b t-on-accent" x="247" y="206">modeli</text>
      <rect class="n" x="350" y="168" width="150" height="56" rx="6" />
      <text class="t-sm" x="425" y="188">sorgu vektörü</text>
      <text class="t-xs t-mono t-muted" x="425" y="206">[0.10, -0.38, ...]</text>
      <rect class="n-tip" x="535" y="168" width="165" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="617" y="188">en yakın k komşu</text>
      <text class="t-xs t-on-tip" x="617" y="206">kNN ya da ANN</text>

      <path class="l" d="M145 196 H176" marker-end="url(#vcb2-ah)" />
      <path class="l" d="M315 196 H346" marker-end="url(#vcb2-ah)" />
      <path class="l" d="M500 196 H531" marker-end="url(#vcb2-ah)" />
      <path class="l-accent" d="M617 100 V164" marker-end="url(#vcb2-aha)" />
      <text class="t-xs t-accent t-start" x="626" y="134">indekste ara</text>

      <path class="l" d="M617 224 V250" marker-end="url(#vcb2-ah)" />
      <text class="t-sm" x="560" y="270">benzer görüntüler, benzerlik puanına göre sıralı</text>
    </svg>
  </DiagramFrame>
</template>
