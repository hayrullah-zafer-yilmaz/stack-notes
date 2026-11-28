<template>
  <DiagramFrame caption="İndeks ayarlarının iki türü. Soldakiler indeks kurulurken sabitlenir: değiştirmek için indeksi yeniden kurmanız (IVF ve PQ'da yeniden eğitmeniz) gerekir. Sağdakiler her sorguda değiştirilebilir ve ucuzca taranabilir. Önce kurulum ayarlarını bellek ve veri boyutuna göre kaba seçin, sonra sorgu ayarlarını hedef duyarlılığa göre tarayın.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="vcg9-title vcg9-desc">
      <title id="vcg9-title">Kurulum ayarları ve sorgu ayarları</title>
      <desc id="vcg9-desc">Solda "kurulumda sabitlenir" başlıklı bir kutu: HNSW için M ve efConstruction, IVF için nlist ve eğitim örneği, PQ için m ve bit sayısı. Sağda "her sorguda değişebilir" başlıklı bir kutu: efSearch, nprobe ve yeniden skorlanacak aday sayısı. Aralarında soldan sağa bir ok var.</desc>
      <defs>
        <marker id="vcg9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>
      <rect class="n-warn" x="20" y="20" width="370" height="230" rx="8" />
      <text class="t-b t-on-warn" x="205" y="44">Kurulumda sabitlenir</text>
      <text class="t-xs t-on-warn" x="205" y="64">değiştirmek = yeniden kurmak</text>
      <rect class="n-tip" x="460" y="20" width="240" height="230" rx="8" />
      <text class="t-b t-on-tip" x="580" y="44">Her sorguda değişebilir</text>
      <text class="t-xs t-on-tip" x="580" y="64">ucuzca taranabilir</text>
      <path class="l" d="M394 135 H454" marker-end="url(#vcg9-ah)" />
      <rect class="n-plain" x="36" y="84" width="338" height="30" rx="4" />
      <text class="t-sm t-b t-start" x="48" y="99">HNSW</text>
      <text class="t-sm t-start" x="112" y="99">M (komşu sayısı), efConstruction</text>
      <rect class="n-plain" x="36" y="124" width="338" height="30" rx="4" />
      <text class="t-sm t-b t-start" x="48" y="139">IVF</text>
      <text class="t-sm t-start" x="112" y="139">nlist, eğitim örneği</text>
      <rect class="n-plain" x="36" y="164" width="338" height="30" rx="4" />
      <text class="t-sm t-b t-start" x="48" y="179">PQ</text>
      <text class="t-sm t-start" x="112" y="179">m (alt vektör), bit sayısı</text>
      <rect class="n-plain" x="36" y="204" width="338" height="30" rx="4" />
      <text class="t-sm t-b t-start" x="48" y="219">Genel</text>
      <text class="t-sm t-start" x="112" y="219">metrik, normalleştirme, boyut</text>
      <rect class="n-plain" x="476" y="84" width="208" height="30" rx="4" />
      <text class="t-sm t-b t-start" x="488" y="99">HNSW</text>
      <text class="t-sm t-start" x="552" y="99">efSearch</text>
      <rect class="n-plain" x="476" y="124" width="208" height="30" rx="4" />
      <text class="t-sm t-b t-start" x="488" y="139">IVF</text>
      <text class="t-sm t-start" x="552" y="139">nprobe</text>
      <rect class="n-plain" x="476" y="164" width="208" height="30" rx="4" />
      <text class="t-sm t-b t-start" x="488" y="179">PQ</text>
      <text class="t-sm t-start" x="552" y="179">yeniden skorlama</text>
      <rect class="n-plain" x="476" y="204" width="208" height="30" rx="4" />
      <text class="t-sm t-b t-start" x="488" y="219">Genel</text>
      <text class="t-sm t-start" x="552" y="219">k, filtre</text>
    </svg>
  </DiagramFrame>
</template>
