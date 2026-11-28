<template>
  <DiagramFrame caption="768 boyutlu bir vektörün farklı indekslerde kapladığı yer (bayt/vektör) ve bir milyar vektör için toplam. HNSW ve IVF-Flat satırları FAISS belgelerindeki formüllerden, IVF-PQ satırları kod boyu + 8 baytlık kimlikten hesaplandı. Eğitim verisi, merkezler, kod kitapları ve işletim sisteminin payı dahil değildir; gerçek bellek biraz daha fazladır.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="vcg8-title vcg8-desc">
      <title id="vcg8-title">768 boyutlu vektörler için indeks başına bellek</title>
      <desc id="vcg8-desc">Beş yatay çubuk. Düz indeks 3.072, HNSW 3.328, IVF-Flat 3.080 bayt ile neredeyse aynı uzunlukta. IVF-PQ96 104 bayt ve IVF-PQ64 72 bayt ile çok kısa çubuklardır. Sağda bir milyar vektör için toplam: yaklaşık 3 terabayta karşı 72 ve 104 gigabayt.</desc>
      <text class="t-xs t-muted t-start" x="20" y="24">indeks</text>
      <text class="t-xs t-muted t-start" x="200" y="24">bayt / vektör</text>
      <text class="t-xs t-muted t-end" x="704" y="24">1 milyar vektör</text>
      <text class="t-sm t-b t-start" x="20" y="52">Düz (Flat), float32</text>
      <text class="t-xs t-muted t-start t-mono" x="20" y="69">4 × 768</text>
      <rect class="n-plain" x="200" y="40" width="332" height="24" rx="3" />
      <text class="t-sm t-b t-start" x="540" y="52">3.072</text>
      <text class="t-sm t-b t-end" x="704" y="52">3,07 TB</text>
      <text class="t-sm t-b t-start" x="20" y="94">HNSW, M = 32</text>
      <text class="t-xs t-muted t-start t-mono" x="20" y="111">4 × 768 + 2 × 32 × 4</text>
      <rect class="n-warn" x="200" y="82" width="360" height="24" rx="3" />
      <text class="t-sm t-b t-start" x="568" y="94">3.328</text>
      <text class="t-sm t-b t-end" x="704" y="94">3,33 TB</text>
      <text class="t-sm t-b t-start" x="20" y="136">IVF-Flat</text>
      <text class="t-xs t-muted t-start t-mono" x="20" y="153">4 × 768 + 8</text>
      <rect class="n-info" x="200" y="124" width="333" height="24" rx="3" />
      <text class="t-sm t-b t-start" x="541" y="136">3.080</text>
      <text class="t-sm t-b t-end" x="704" y="136">3,08 TB</text>
      <text class="t-sm t-b t-start" x="20" y="178">IVF-PQ, PQ96</text>
      <text class="t-xs t-muted t-start t-mono" x="20" y="195">96 + 8</text>
      <rect class="n-tip" x="200" y="166" width="11" height="24" rx="3" />
      <text class="t-sm t-b t-start" x="219" y="178">104</text>
      <text class="t-sm t-b t-end" x="704" y="178">104 GB</text>
      <text class="t-sm t-b t-start" x="20" y="220">IVF-PQ, PQ64</text>
      <text class="t-xs t-muted t-start t-mono" x="20" y="237">64 + 8</text>
      <rect class="n-accent" x="200" y="208" width="8" height="24" rx="3" />
      <text class="t-sm t-b t-start" x="216" y="220">72</text>
      <text class="t-sm t-b t-end" x="704" y="220">72 GB</text>
    </svg>
  </DiagramFrame>
</template>
