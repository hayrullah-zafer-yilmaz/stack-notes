<template>
  <DiagramFrame caption="index_factory metni, virgülle ayrılmış bileşenlerden oluşur: isteğe bağlı bir ön işleme, isteğe bağlı bir ters dosya (IVF) ve bir kodlama. Üstteki örnek, FAISS belgelerinin 1 ile 10 milyon vektör için önerdiği IVF65536_HNSW32 kaba nicemleyicisini OPQ döndürmesi ve 16 baytlık PQ koduyla birleştirir. Alttaki satırda bu sayfada kullanılan daha basit metinler var.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vch10-title vch10-desc">
      <title id="vch10-title">FAISS index_factory metninin parçaları</title>
      <desc id="vch10-desc">Üstte OPQ16_64, IVF65536_HNSW32 ve PQ16 bileşenleri virgüllerle yan yana. Her birinden aşağıya bir ok, açıklama kutusuna iner: ön işleme, kaba nicemleyici ve kodlama. Altta beş basit örnek: Flat, HNSW32, IVF100,Flat, IVF100,PQ8 ve IDMap,Flat.</desc>
      <defs>
        <marker id="vch10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="150" y="24" width="110" height="40" rx="5" />
      <text class="t-lg t-mono t-on-info" x="205" y="44">OPQ16_64</text>
      <text class="t-lg t-mono" x="270" y="46">,</text>
      <rect class="n-accent" x="280" y="24" width="190" height="40" rx="5" />
      <text class="t-lg t-mono t-on-accent" x="375" y="44">IVF65536_HNSW32</text>
      <text class="t-lg t-mono" x="480" y="46">,</text>
      <rect class="n-tip" x="490" y="24" width="80" height="40" rx="5" />
      <text class="t-lg t-mono t-on-tip" x="530" y="44">PQ16</text>

      <path class="l" d="M205 64 V80 H125 V100" marker-end="url(#vch10-ah)" />
      <path class="l" d="M375 64 V100" marker-end="url(#vch10-ah)" />
      <path class="l" d="M530 64 V80 H595 V100" marker-end="url(#vch10-ah)" />

      <rect class="n-info" x="15" y="104" width="220" height="96" rx="6" />
      <text class="t-sm t-b t-on-info" x="125" y="124">ön işleme</text>
      <text class="t-xs t-on-info" x="125" y="146">OPQ: vektörleri döndürür,</text>
      <text class="t-xs t-on-info" x="125" y="164">PQ'ya uygun hale getirir</text>
      <text class="t-xs t-on-info" x="125" y="182">_64: çıktı 64 boyutlu</text>

      <rect class="n-accent" x="250" y="104" width="250" height="96" rx="6" />
      <text class="t-sm t-b t-on-accent" x="375" y="124">kaba nicemleyici (IVF)</text>
      <text class="t-xs t-on-accent" x="375" y="146">65.536 liste, yani küme</text>
      <text class="t-xs t-on-accent" x="375" y="164">en yakın küme merkezleri</text>
      <text class="t-xs t-on-accent" x="375" y="182">HNSW32 grafıyla bulunur</text>

      <rect class="n-tip" x="515" y="104" width="190" height="96" rx="6" />
      <text class="t-sm t-b t-on-tip" x="610" y="124">kodlama</text>
      <text class="t-xs t-on-tip" x="610" y="146">PQ16: 16 alt kod</text>
      <text class="t-xs t-on-tip" x="610" y="164">her biri 8 bit</text>
      <text class="t-xs t-on-tip" x="610" y="182">= vektör başına 16 bayt</text>

      <text class="t-xs t-muted" x="360" y="226">daha basit örnekler</text>
      <rect class="n" x="16" y="240" width="132" height="48" rx="5" />
      <text class="t-sm t-mono" x="82" y="257">Flat</text>
      <text class="t-xs t-muted" x="82" y="275">kesin arama</text>
      <rect class="n" x="155" y="240" width="132" height="48" rx="5" />
      <text class="t-sm t-mono" x="221" y="257">HNSW32</text>
      <text class="t-xs t-muted" x="221" y="275">graf</text>
      <rect class="n" x="294" y="240" width="132" height="48" rx="5" />
      <text class="t-sm t-mono" x="360" y="257">IVF100,Flat</text>
      <text class="t-xs t-muted" x="360" y="275">100 küme</text>
      <rect class="n" x="433" y="240" width="132" height="48" rx="5" />
      <text class="t-sm t-mono" x="499" y="257">IVF100,PQ8</text>
      <text class="t-xs t-muted" x="499" y="275">küme + 8 bayt kod</text>
      <rect class="n" x="572" y="240" width="132" height="48" rx="5" />
      <text class="t-sm t-mono" x="638" y="257">IDMap,Flat</text>
      <text class="t-xs t-muted" x="638" y="275">kendi kimlikleriniz</text>
    </svg>
  </DiagramFrame>
</template>
