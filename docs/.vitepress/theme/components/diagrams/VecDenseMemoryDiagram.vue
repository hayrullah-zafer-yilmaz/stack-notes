<template>
  <DiagramFrame caption="Yoğun vektörlerin bellek hesabı. Her sayı 32 bitlik bir kayan noktalı sayıdır ve 4 bayt tutar. 384 boyutlu bir vektör 1.536 bayttır; bir milyon belge yaklaşık 1,5 GB eder. Aynı belge sayısı 3.072 boyutla 12 GB'ı geçer. Hesaba indeks ve üst veri dahil değildir.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="vca9-title vca9-desc">
      <title id="vca9-title">Yoğun vektörlerin bellek ihtiyacı</title>
      <desc id="vca9-desc">Üstte bir sayı kutusu: 4 bayt. Ok ile 384 sayılık bir vektör kutusuna gidilir: 1.536 bayt. Ok ile bir milyon vektörlük bir yığına gidilir: yaklaşık 1,5 GB. Altta üç yatay çubuk karşılaştırma yapar: 384 boyut 1,54 GB, 768 boyut 3,07 GB, 3.072 boyut 12,29 GB.</desc>
      <defs>
        <marker id="vca9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="30" y="30" width="120" height="50" rx="6" />
      <text class="t-sm t-b t-on-info" x="90" y="48">1 sayı</text>
      <text class="t-xs t-mono t-on-info" x="90" y="66">float32 = 4 bayt</text>
      <path class="l" d="M150 55 H196" marker-end="url(#vca9-ah)" />
      <text class="t-xs t-muted" x="173" y="42">× 384</text>

      <rect class="n-info" x="200" y="30" width="180" height="50" rx="6" />
      <text class="t-sm t-b t-on-info" x="290" y="48">1 vektör</text>
      <text class="t-xs t-mono t-on-info" x="290" y="66">1.536 bayt</text>
      <path class="l" d="M380 55 H436" marker-end="url(#vca9-ah)" />
      <text class="t-xs t-muted" x="408" y="42">× 1 milyon</text>

      <rect class="n-accent" x="448" y="38" width="240" height="50" rx="6" />
      <rect class="n-accent" x="444" y="34" width="240" height="50" rx="6" />
      <rect class="n-accent" x="440" y="30" width="240" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="560" y="48">1 milyon belge</text>
      <text class="t-xs t-mono t-on-accent" x="560" y="66">≈ 1,54 GB</text>

      <text class="t-sm t-b t-start" x="30" y="128">Bir milyon vektör, boyuta göre</text>
      <text class="t-sm t-mono t-end" x="120" y="158">384</text>
      <rect class="n-tip" x="130" y="146" width="62" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="200" y="158">1,54 GB</text>
      <text class="t-sm t-mono t-end" x="120" y="192">768</text>
      <rect class="n-tip" x="130" y="180" width="124" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="262" y="192">3,07 GB</text>
      <text class="t-sm t-mono t-end" x="120" y="226">3.072</text>
      <rect class="n-warn" x="130" y="214" width="496" height="24" rx="3" />
      <text class="t-xs t-mono t-start" x="634" y="226">12,29 GB</text>
    </svg>
  </DiagramFrame>
</template>
