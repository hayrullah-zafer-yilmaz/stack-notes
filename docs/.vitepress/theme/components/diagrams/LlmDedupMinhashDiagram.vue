<template>
  <DiagramFrame caption="MinHash'in fikri: her belge kiremitlerine (art arda gelen kelime gruplarına) bölünür. Her özet fonksiyonu için kiremitlerin özet değerlerinin en küçüğü alınır ve imzaya yazılır. İki imzada aynı çıkan sütunların oranı, iki belgenin Jaccard benzerliğini tahmin eder. Sayılar temsilidir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lmn5-title lmn5-desc">
      <title id="lmn5-title">MinHash imzasıyla benzerlik tahmini</title>
      <desc id="lmn5-desc">Belge A ve Belge B ayrı ayrı kiremitlere bölünür ve altı özet fonksiyonundan geçirilerek altı sayılık imzalara dönüşür. A'nın imzası 17, 04, 88, 23, 09, 51; B'nin imzası 17, 04, 61, 23, 09, 51. Üçüncü sütun dışındaki beş sütun aynıdır. Alttaki kutuda aynı sütun oranının 5 bölü 6, yaklaşık 0,83 olduğu ve bunun Jaccard benzerliğinin tahmini olduğu yazar.</desc>
      <defs>
        <marker id="lmn5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="45" width="120" height="40" rx="6" />
      <text class="t-b" x="80" y="65">Belge A</text>
      <rect class="n" x="20" y="135" width="120" height="40" rx="6" />
      <text class="t-b" x="80" y="155">Belge B</text>

      <path class="l" d="M140 65 H166" marker-end="url(#lmn5-ah)" />
      <path class="l" d="M140 155 H166" marker-end="url(#lmn5-ah)" />

      <rect class="n-info" x="170" y="40" width="170" height="50" rx="6" />
      <text class="t-b t-on-info" x="255" y="57">Kiremitler</text>
      <text class="t-xs t-on-info" x="255" y="75">3 kelimelik gruplar</text>
      <rect class="n-info" x="170" y="130" width="170" height="50" rx="6" />
      <text class="t-b t-on-info" x="255" y="147">Kiremitler</text>
      <text class="t-xs t-on-info" x="255" y="165">3 kelimelik gruplar</text>

      <path class="l" d="M340 65 H376" marker-end="url(#lmn5-ah)" />
      <path class="l" d="M340 155 H376" marker-end="url(#lmn5-ah)" />

      <text class="t-xs t-muted" x="402" y="28">h1</text>
      <text class="t-xs t-muted" x="452" y="28">h2</text>
      <text class="t-xs t-muted" x="502" y="28">h3</text>
      <text class="t-xs t-muted" x="552" y="28">h4</text>
      <text class="t-xs t-muted" x="602" y="28">h5</text>
      <text class="t-xs t-muted" x="652" y="28">h6</text>
      <rect class="n-tip" x="380" y="45" width="44" height="40" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="402" y="65">17</text>
      <rect class="n-tip" x="430" y="45" width="44" height="40" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="452" y="65">04</text>
      <rect class="n-danger" x="480" y="45" width="44" height="40" rx="4" />
      <text class="t-sm t-mono t-on-danger" x="502" y="65">88</text>
      <rect class="n-tip" x="530" y="45" width="44" height="40" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="552" y="65">23</text>
      <rect class="n-tip" x="580" y="45" width="44" height="40" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="602" y="65">09</text>
      <rect class="n-tip" x="630" y="45" width="44" height="40" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="652" y="65">51</text>

      <rect class="n-tip" x="380" y="135" width="44" height="40" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="402" y="155">17</text>
      <rect class="n-tip" x="430" y="135" width="44" height="40" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="452" y="155">04</text>
      <rect class="n-danger" x="480" y="135" width="44" height="40" rx="4" />
      <text class="t-sm t-mono t-on-danger" x="502" y="155">61</text>
      <rect class="n-tip" x="530" y="135" width="44" height="40" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="552" y="155">23</text>
      <rect class="n-tip" x="580" y="135" width="44" height="40" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="602" y="155">09</text>
      <rect class="n-tip" x="630" y="135" width="44" height="40" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="652" y="155">51</text>

      <text class="t-xs t-muted" x="527" y="196">her sütun: bir özet fonksiyonunun en küçük değeri</text>

      <rect class="n-accent" x="100" y="220" width="520" height="60" rx="6" />
      <text class="t-b t-on-accent" x="360" y="240">Aynı sütun oranı = 5 / 6 ≈ 0,83</text>
      <text class="t-xs t-on-accent" x="360" y="261">Jaccard benzerliğinin tahmini; sütun sayısı arttıkça tahmin iyileşir</text>
    </svg>
  </DiagramFrame>
</template>
