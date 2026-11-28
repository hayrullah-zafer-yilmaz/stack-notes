<template>
  <DiagramFrame caption="İki nesne modeli. Solda sınıf tabanlı model: Kitap sınıfı kodda yazılmış bir kalıptır ve new ile ondan örnekler üretilir; kalıp ile örnekler farklı türden şeylerdir. Sağda prototip tabanlı model: kitap sıradan bir nesnedir; sefiller ve nutuk ona bağlanmış başka nesnelerdir ve kendilerinde olmayanı ona devreder. Burada tek tür varlık vardır: nesne.">
    <svg viewBox="0 0 720 256" role="img" aria-labelledby="opc10-title opc10-desc">
      <title id="opc10-title">Sınıf tabanlı ve prototip tabanlı nesne modelleri</title>
      <desc id="opc10-desc">Sol yarıda üstte class Kitap kutusu, kalıp ve derleme anında sabit notuyla. new okları aşağıdaki sefiller ve nutuk örneklerine iner. Altta iki tür varlık: sınıf ve örnek yazılı. Sağ yarıda üstte kitap adlı sıradan bir nesne. Aşağıdaki sefiller ve nutuk nesnelerinden yukarı, kitap nesnesine devreder okları çıkar. Her birinin altında Object.create(kitap) yazılı. Altta tek tür varlık: nesne yazılı.</desc>
      <defs>
        <marker id="opc10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opc10-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="180" y="20">Sınıf tabanlı (C#)</text>

      <rect class="n-strong" x="90" y="40" width="180" height="56" rx="6" />
      <text class="t-sm t-mono t-b" x="180" y="60">class Kitap</text>
      <text class="t-xs t-muted" x="180" y="80">kalıp, derleme anında sabit</text>

      <path class="l" d="M180 96 V118 H100 V146" marker-end="url(#opc10-ah)" />
      <path class="l" d="M180 118 H260 V146" marker-end="url(#opc10-ah)" />
      <text class="t-xs t-mono t-muted t-start" x="188" y="108">new</text>

      <rect class="n" x="40" y="150" width="120" height="50" rx="6" />
      <text class="t-sm t-mono" x="100" y="168">sefiller</text>
      <text class="t-xs t-muted" x="100" y="186">örnek</text>

      <rect class="n" x="200" y="150" width="120" height="50" rx="6" />
      <text class="t-sm t-mono" x="260" y="168">nutuk</text>
      <text class="t-xs t-muted" x="260" y="186">örnek</text>

      <text class="t-xs t-muted" x="180" y="236">iki tür varlık: sınıf ve örnek</text>

      <path class="l-thin l-dash" d="M360 10 V246" />

      <text class="t-b" x="540" y="20">Prototip tabanlı (JavaScript)</text>

      <rect class="n-accent" x="450" y="40" width="180" height="56" rx="6" />
      <text class="t-sm t-mono t-b t-on-accent" x="540" y="60">kitap</text>
      <text class="t-xs t-on-accent" x="540" y="80">sıradan bir nesne</text>

      <path class="l-accent" d="M460 150 V118 H520 V100" marker-end="url(#opc10-aha)" />
      <path class="l-accent" d="M620 150 V118 H560 V100" marker-end="url(#opc10-aha)" />
      <text class="t-xs t-accent" x="540" y="132">devreder</text>

      <rect class="n" x="400" y="150" width="120" height="50" rx="6" />
      <text class="t-sm t-mono" x="460" y="168">sefiller</text>
      <text class="t-xs t-muted" x="460" y="186">nesne</text>

      <rect class="n" x="560" y="150" width="120" height="50" rx="6" />
      <text class="t-sm t-mono" x="620" y="168">nutuk</text>
      <text class="t-xs t-muted" x="620" y="186">nesne</text>

      <text class="t-xs t-mono t-muted" x="460" y="214">Object.create(kitap)</text>
      <text class="t-xs t-mono t-muted" x="620" y="214">Object.create(kitap)</text>

      <text class="t-xs t-muted" x="540" y="236">tek tür varlık: nesne</text>
    </svg>
  </DiagramFrame>
</template>
