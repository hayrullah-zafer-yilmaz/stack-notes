<template>
  <DiagramFrame caption="Tazelik gecikmesi. Bir belge değiştiği andan indeksleme hattı yeni sürümü indekse yazana kadar geçen sürede, sorgu hattı hala eski parçaları bulur. Bu aralıkta gelen bir soru, eski bilgiye dayalı bir cevap alır. Gece çalışan bir indeksleme işinde bu aralık bir gün kadar, belge değişince tetiklenen artımlı indekslemede birkaç dakika olabilir.">
    <svg viewBox="0 0 720 200" role="img" aria-labelledby="r01f-title r01f-desc">
      <title id="r01f-title">Belgenin değişmesi ile indeksin güncellenmesi arasındaki aralık</title>
      <desc id="r01f-desc">Soldan sağa bir zaman ekseni. Üç işaret: belge değişti, indeksleme başladı, indeks güncel. İlk ve son işaret arasındaki bölge turuncu renkle eski cevap aralığı olarak işaretlidir. Bu aralığın ortasında gelen bir soru eski parçayı alır; aralıktan sonra gelen soru yeni parçayı alır.</desc>
      <defs>
        <marker id="r01f-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-warn" x="160" y="70" width="340" height="40" rx="4" />
      <text class="t-sm t-b t-on-warn" x="330" y="90">eski cevap aralığı (tazelik gecikmesi)</text>

      <path class="l-axis" d="M30 130 H690" marker-end="url(#r01f-ah)" />
      <text class="t-xs t-muted t-end" x="690" y="150">zaman</text>

      <circle class="dot-accent" cx="160" cy="130" r="5" />
      <text class="t-xs t-b" x="160" y="152">belge değişti</text>
      <circle class="dot" cx="400" cy="130" r="5" />
      <text class="t-xs" x="400" y="152">indeksleme başladı</text>
      <circle class="dot-accent" cx="500" cy="130" r="5" />
      <text class="t-xs t-b" x="500" y="152">indeks güncel</text>

      <path class="l l-thin" d="M290 30 V66" marker-end="url(#r01f-ah)" />
      <text class="t-xs t-b t-danger" x="290" y="20">bu soru eski parçayı alır</text>
      <path class="l l-thin" d="M600 30 V126" marker-end="url(#r01f-ah)" />
      <text class="t-xs t-b t-tip" x="600" y="20">bu soru yeni parçayı alır</text>

      <text class="t-xs t-muted" x="330" y="182">gece çalışan iş: bir güne kadar; değişince tetiklenen iş: dakikalar</text>
    </svg>
  </DiagramFrame>
</template>
