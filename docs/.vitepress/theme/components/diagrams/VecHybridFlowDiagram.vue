<template>
  <DiagramFrame caption="Hibrit aramada aynı sorgu iki aramaya birden gider. Anahtar sözcük araması HX-220 kodunu birebir yakalar ama anlamı bilmez. Vektör araması anlamca yakın belgeleri bulur ama HX-220 ile HX-210'u neredeyse aynı görür. Birleştirme adımı iki listeyi tek bir sıraya çevirir ve aranan belge başa çıkar.">
    <svg viewBox="0 0 720 400" role="img" aria-labelledby="vce13-title vce13-desc">
      <title id="vce13-title">Hibrit aramanın akışı</title>
      <desc id="vce13-desc">Üstte HX-220 hata kodu sorgusu. Sol dalda anahtar sözcük araması d1 ve d2'yi buluyor. Sağ dalda vektör araması d2, d3 ve d1'i buluyor. İki liste birleştirme kutusunda birleşiyor ve sonuç d1, d2, d3 oluyor.</desc>
      <defs>
        <marker id="vce13-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="250" y="16" width="220" height="44" rx="6" />
      <text class="t-sm t-b" x="360" y="38">Sorgu: HX-220 hata kodu</text>
      <path class="l" d="M310 60 V74 H175 V86" marker-end="url(#vce13-ah)" />
      <path class="l" d="M410 60 V74 H545 V86" marker-end="url(#vce13-ah)" />

      <rect class="n-warn" x="40" y="90" width="270" height="50" rx="6" />
      <text class="t-sm t-b t-on-warn" x="175" y="108">Anahtar sözcük araması</text>
      <text class="t-xs t-on-warn" x="175" y="126">ters indeks, BM25 puanı</text>
      <rect class="n-info" x="410" y="90" width="270" height="50" rx="6" />
      <text class="t-sm t-b t-on-info" x="545" y="108">Vektör araması</text>
      <text class="t-xs t-on-info" x="545" y="126">gömme modeli + ANN indeksi</text>
      <path class="l" d="M175 140 V156" marker-end="url(#vce13-ah)" />
      <path class="l" d="M545 140 V156" marker-end="url(#vce13-ah)" />

      <rect class="n" x="40" y="160" width="270" height="78" rx="6" />
      <text class="t-xs t-mono t-start" x="56" y="180">1. d1  HX-220 hata kodu</text>
      <text class="t-xs t-mono t-start" x="56" y="200">2. d2  HX-210 hata kodu</text>
      <text class="t-xs t-muted t-start" x="56" y="222">kodu birebir eşleştirir</text>
      <rect class="n" x="410" y="160" width="270" height="78" rx="6" />
      <text class="t-xs t-mono t-start" x="426" y="180">1. d2  HX-210 hata kodu</text>
      <text class="t-xs t-mono t-start" x="426" y="200">2. d3  Cihaz açılmıyorsa</text>
      <text class="t-xs t-mono t-start" x="426" y="220">3. d1  HX-220 hata kodu</text>

      <path class="l" d="M175 238 V252 H310 V266" marker-end="url(#vce13-ah)" />
      <path class="l" d="M545 238 V252 H410 V266" marker-end="url(#vce13-ah)" />
      <rect class="n-accent" x="235" y="270" width="250" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="360" y="288">Birleştirme</text>
      <text class="t-xs t-on-accent" x="360" y="306">puanları ya da sıraları birleştir</text>
      <path class="l" d="M360 320 V336" marker-end="url(#vce13-ah)" />
      <rect class="n-tip" x="235" y="340" width="250" height="44" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="290" y="362">1. d1</text>
      <text class="t-sm t-mono t-on-tip" x="360" y="362">2. d2</text>
      <text class="t-sm t-mono t-on-tip" x="430" y="362">3. d3</text>
    </svg>
  </DiagramFrame>
</template>
