<template>
  <DiagramFrame caption="Zeka düzeyleri için sık kullanılan üç ad. Dar yapay zeka bugün çalışan sistemlerin neredeyse tamamını kapsar. Genel yapay zeka (AGI) bir araştırma hedefidir ve tanımı tartışmalıdır. Yapay süper zeka (ASI) ise varsayımsal bir sonraki adımdır. Sınırlar keskin değildir; özellikle büyük dil modelleri ilk iki kutu arasındaki çizgiyi bulanıklaştırır.">
    <svg viewBox="0 0 720 210" role="img" aria-labelledby="yza8-title yza8-desc">
      <title id="yza8-title">Dar, genel ve süper yapay zeka</title>
      <desc id="yza8-desc">Soldan sağa üç kutu ve altında genellik ile yeteneğin arttığını gösteren bir ok. Dar yapay zeka (ANI): tek bir işte iyi, bugünkü sistemlerin neredeyse tamamı. Genel yapay zeka (AGI): insanın yapabildiği bilişsel işlerin çoğu, üzerinde uzlaşılmış bir örnek yok. Yapay süper zeka (ASI): insanı hemen her alanda büyük farkla aşar, varsayımsal.</desc>
      <defs>
        <marker id="yza8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="24" width="210" height="120" rx="8" />
      <text class="t-sm t-b t-on-accent" x="125" y="52">Dar yapay zeka (ANI)</text>
      <text class="t-xs t-on-accent" x="125" y="80">tek bir işte iyi</text>
      <text class="t-xs t-on-accent" x="125" y="100">bugünkü sistemlerin</text>
      <text class="t-xs t-on-accent" x="125" y="118">neredeyse tamamı</text>

      <rect class="n" x="255" y="24" width="210" height="120" rx="8" />
      <text class="t-sm t-b" x="360" y="52">Genel yapay zeka (AGI)</text>
      <text class="t-xs t-muted" x="360" y="80">insanın yapabildiği</text>
      <text class="t-xs t-muted" x="360" y="100">bilişsel işlerin çoğu</text>
      <text class="t-xs t-muted" x="360" y="118">uzlaşılmış bir örnek yok</text>

      <rect class="n-ghost" x="490" y="24" width="210" height="120" rx="8" />
      <text class="t-sm t-b" x="595" y="52">Yapay süper zeka (ASI)</text>
      <text class="t-xs t-muted" x="595" y="80">insanı hemen her alanda</text>
      <text class="t-xs t-muted" x="595" y="100">büyük farkla aşar</text>
      <text class="t-xs t-muted" x="595" y="118">varsayımsal</text>

      <path class="l" d="M20 176 H696" marker-end="url(#yza8-ah)" />
      <text class="t-xs t-muted" x="360" y="194">genellik ve yetenek artar</text>
    </svg>
  </DiagramFrame>
</template>
