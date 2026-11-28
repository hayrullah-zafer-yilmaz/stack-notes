<template>
  <DiagramFrame caption="_deger++ tek satırdır ama üç adımdır: oku, bir ekle, yaz. İki iş parçacığı aynı değeri, 41'i, okursa ikisi de 42 yazar. İki artış yapıldığı halde değer yalnızca bir arttı; bir güncelleme kayboldu. Interlocked.Increment üç adımı bölünmez tek bir işlem olarak yapar.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="c307c-title c307c-desc">
      <title id="c307c-title">İki iş parçacığı aynı statik alanı artırıyor</title>
      <desc id="c307c-desc">Zaman yukarıdan aşağıya akar. Solda iş parçacığı A, sağda iş parçacığı B, ortada _deger alanının değeri. Önce A 41 okur, sonra B 41 okur, sonra A 42 yazar, sonra B de 42 yazar. Altta kırmızı bir not: iki artış, değer bir arttı, bir güncelleme kayboldu.</desc>
      <defs>
        <marker id="c307c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="160" y="24">iş parçacığı A</text>
      <text class="t-sm t-b t-mono" x="360" y="24">_deger</text>
      <text class="t-sm t-b" x="560" y="24">iş parçacığı B</text>
      <text class="t-xs t-muted t-start" x="14" y="24">zaman</text>
      <path class="l-axis" d="M30 36 V214" marker-end="url(#c307c-ah)" />

      <rect class="n-info" x="60" y="40" width="200" height="36" rx="6" />
      <text class="t-xs t-on-info" x="160" y="58">oku: 41</text>
      <rect class="n" x="320" y="40" width="80" height="36" rx="6" />
      <text class="t-sm t-mono" x="360" y="58">41</text>

      <rect class="n" x="320" y="86" width="80" height="36" rx="6" />
      <text class="t-sm t-mono" x="360" y="104">41</text>
      <rect class="n-info" x="460" y="86" width="200" height="36" rx="6" />
      <text class="t-xs t-on-info" x="560" y="104">oku: 41</text>

      <rect class="n-accent" x="60" y="132" width="200" height="36" rx="6" />
      <text class="t-xs t-on-accent" x="160" y="150">41 + 1, yaz: 42</text>
      <rect class="n" x="320" y="132" width="80" height="36" rx="6" />
      <text class="t-sm t-mono" x="360" y="150">42</text>
      <path class="l" d="M260 150 H316" marker-end="url(#c307c-ah)" />

      <rect class="n-danger" x="320" y="178" width="80" height="36" rx="6" />
      <text class="t-sm t-mono t-on-danger" x="360" y="196">42</text>
      <rect class="n-accent" x="460" y="178" width="200" height="36" rx="6" />
      <text class="t-xs t-on-accent" x="560" y="196">41 + 1, yaz: 42</text>
      <path class="l" d="M460 196 H404" marker-end="url(#c307c-ah)" />

      <text class="t-sm t-danger" x="360" y="246">iki artış yapıldı, değer bir arttı: bir güncelleme kayboldu</text>
    </svg>
  </DiagramFrame>
</template>
