<template>
  <DiagramFrame caption="Aynı görünen metnin farklı baytlarla gelmesinin tipik nedenleri. PDF'ler bitişik harfler ve satır sonu tireleri, Word belgeleri yumuşak tireler ve bölünmez boşluklar, Windows araçları iki karakterlik satır sonları, bazı sistemler ayrık biçimli harfler, web sayfaları görünmez boşluklar getirir. Normalleştirme bunları tek bir düzene indirir; böylece aynı metin aynı baytlara, aynı aramaya ve aynı özete karşılık gelir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r03o-title r03o-desc">
      <title id="r03o-title">Metin farklarının kaynakları ve normalleştirme</title>
      <desc id="r03o-desc">Solda alt alta beş kaynak kutusu: PDF, Word, Windows araçları, ayrık biçim ve web. Her kutuda o kaynağın getirdiği fark yazar. Hepsinden ortadaki normalleştir kutusuna ok gider. Normalleştir kutusundan sağdaki tek düzen kutusuna ok gider; orada NFC, satır sonu olarak yalnızca LF, tek boşluk ve görünmez karakterlerin atılması yazar.</desc>
      <defs>
        <marker id="r03o-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="10" y="12" width="250" height="46" rx="8" />
      <text class="t-sm t-b t-on-info t-start" x="24" y="29">PDF</text>
      <text class="t-xs t-on-info t-start" x="24" y="46">ﬁ bitişik harfi, satır sonu tiresi</text>
      <rect class="n-info" x="10" y="68" width="250" height="46" rx="8" />
      <text class="t-sm t-b t-on-info t-start" x="24" y="85">Word</text>
      <text class="t-xs t-on-info t-start" x="24" y="102">yumuşak tire, bölünmez boşluk</text>
      <rect class="n-info" x="10" y="124" width="250" height="46" rx="8" />
      <text class="t-sm t-b t-on-info t-start" x="24" y="141">Windows araçları</text>
      <text class="t-xs t-mono t-on-info t-start" x="24" y="158">\r\n satır sonu</text>
      <rect class="n-info" x="10" y="180" width="250" height="46" rx="8" />
      <text class="t-sm t-b t-on-info t-start" x="24" y="197">Ayrık biçim (NFD)</text>
      <text class="t-xs t-on-info t-start" x="24" y="214">"ş" = s + birleşen çengel</text>
      <rect class="n-info" x="10" y="236" width="250" height="46" rx="8" />
      <text class="t-sm t-b t-on-info t-start" x="24" y="253">Web</text>
      <text class="t-xs t-on-info t-start" x="24" y="270">&amp;nbsp;, sıfır genişlikli boşluk</text>

      <path class="l" d="M260 35 L326 136" marker-end="url(#r03o-ah)" />
      <path class="l" d="M260 91 L326 142" marker-end="url(#r03o-ah)" />
      <path class="l" d="M260 147 H326" marker-end="url(#r03o-ah)" />
      <path class="l" d="M260 203 L326 152" marker-end="url(#r03o-ah)" />
      <path class="l" d="M260 259 L326 158" marker-end="url(#r03o-ah)" />

      <rect class="n-accent" x="330" y="112" width="140" height="70" rx="10" />
      <text class="t-sm t-b t-on-accent" x="400" y="140">Normalleştir</text>
      <text class="t-xs t-on-accent" x="400" y="158">tek fonksiyon, sürümlü</text>

      <path class="l" d="M470 147 H506" marker-end="url(#r03o-ah)" />

      <rect class="n-tip" x="510" y="72" width="200" height="150" rx="10" />
      <text class="t-sm t-b t-on-tip" x="610" y="94">Tek düzen</text>
      <text class="t-xs t-on-tip t-start" x="526" y="122">Unicode: NFC</text>
      <text class="t-xs t-on-tip t-start" x="526" y="142">satır sonu: yalnızca \n</text>
      <text class="t-xs t-on-tip t-start" x="526" y="162">boşluk: tek, sıradan boşluk</text>
      <text class="t-xs t-on-tip t-start" x="526" y="182">görünmez karakterler: atılır</text>
      <text class="t-xs t-on-tip t-start" x="526" y="202">satır sonu tiresi: birleşir</text>
    </svg>
  </DiagramFrame>
</template>
