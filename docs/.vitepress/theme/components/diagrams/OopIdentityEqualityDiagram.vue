<template>
  <DiagramFrame caption="İki değişken, tek nesne; aynı değerler, iki nesne. ayse ve ayniAyse aynı Ogrenci nesnesini gösterir, bu yüzden biri üzerinden yapılan değişiklik ötekinden de görünür. ikizi ise aynı değerleri taşıyan ayrı bir nesnedir; sıradan bir sınıf için ne ReferenceEquals ne de == onu ayse ile aynı sayar.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="ope11-title ope11-desc">
      <title id="ope11-title">Üç değişken ve iki Ogrenci nesnesi</title>
      <desc id="ope11-desc">Solda üç değişken: ayse, ayniAyse ve ikizi. ayse ile ayniAyse'den çıkan oklar aynı Ogrenci nesnesine, No 101 ve Ad Ayşe, gider. ikizi'den çıkan ok, aynı değerleri taşıyan ikinci bir Ogrenci nesnesine gider. Altta ReferenceEquals(ayse, ayniAyse) True ve ReferenceEquals(ayse, ikizi) False yazıyor.</desc>
      <defs>
        <marker id="ope11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="ope11-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="100" y="22">değişkenler</text>
      <rect class="n" x="30" y="40" width="140" height="40" rx="6" />
      <text class="t-sm t-mono t-b" x="100" y="60">ayse</text>
      <rect class="n" x="30" y="110" width="140" height="40" rx="6" />
      <text class="t-sm t-mono t-b" x="100" y="130">ayniAyse</text>
      <rect class="n" x="30" y="190" width="140" height="40" rx="6" />
      <text class="t-sm t-mono t-b" x="100" y="210">ikizi</text>

      <path class="l-accent" d="M170 60 H326" marker-end="url(#ope11-aha)" />
      <path class="l-accent" d="M170 130 H240 V110 H326" marker-end="url(#ope11-aha)" />
      <path class="l" d="M170 210 H326" marker-end="url(#ope11-ah)" />

      <text class="t-xs t-muted" x="430" y="22">nesneler</text>
      <rect class="n-accent" x="330" y="40" width="200" height="100" rx="8" />
      <text class="t-xs t-on-accent" x="430" y="58">Ogrenci nesnesi 1</text>
      <text class="t-sm t-mono t-on-accent" x="430" y="86">No = 101</text>
      <text class="t-sm t-mono t-on-accent" x="430" y="110">Ad = Ayşe</text>

      <rect class="n" x="330" y="170" width="200" height="80" rx="8" />
      <text class="t-xs t-muted" x="430" y="188">Ogrenci nesnesi 2</text>
      <text class="t-sm t-mono" x="430" y="210">No = 101</text>
      <text class="t-sm t-mono" x="430" y="232">Ad = Ayşe</text>

      <text class="t-xs t-accent t-start" x="548" y="80">iki değişken,</text>
      <text class="t-xs t-accent t-start" x="548" y="96">tek nesne</text>
      <text class="t-xs t-start" x="548" y="202">aynı değerler,</text>
      <text class="t-xs t-start" x="548" y="218">ayrı nesne</text>

      <text class="t-xs t-mono t-tip" x="180" y="278">ReferenceEquals(ayse, ayniAyse): True</text>
      <text class="t-xs t-mono t-danger" x="540" y="278">ReferenceEquals(ayse, ikizi): False</text>
    </svg>
  </DiagramFrame>
</template>
