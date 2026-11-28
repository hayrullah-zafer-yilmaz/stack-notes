<template>
  <DiagramFrame caption="Nokta bir yapı, yani değer türü. List&lt;Nokta&gt;'nin dizinleyicisi elemanın bir kopyasını döndürür; kopyayı değiştirmek listedeki elemana dokunmaz. Dizide ise dizi[0] elemanın kendisidir ve atama doğrudan ona yapılır.">
    <svg viewBox="0 0 720 210" role="img" aria-labelledby="c321c-title c321c-desc">
      <title id="c321c-title">Listedeki yapı kopyalanır, dizideki yapı yerinde değişir</title>
      <desc id="c321c-desc">Solda List&lt;Nokta&gt; içindeki X = 1 değerli eleman ve ondan kopyalanan, X'i 5 yapılmış ilk değişkeni var. Sağda Nokta dizisinin içindeki eleman doğrudan X = 5 olmuş.</desc>
      <defs>
        <marker id="c321c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-mono" x="190" y="28">List&lt;Nokta&gt;</text>
      <rect class="n-strong" x="40" y="46" width="130" height="94" rx="8" />
      <text class="t-xs t-muted" x="105" y="66">liste içindeki eleman</text>
      <rect class="n-plain" x="60" y="80" width="90" height="40" rx="4" />
      <text class="t-sm t-mono" x="105" y="105">X = 1</text>

      <path class="l-warn" d="M170 100 H226" marker-end="url(#c321c-ah)" />
      <text class="t-xs t-warn" x="198" y="122">kopya</text>

      <rect class="n-warn" x="230" y="60" width="120" height="80" rx="8" />
      <text class="t-xs t-mono t-on-warn" x="290" y="82">Nokta ilk</text>
      <text class="t-sm t-mono t-on-warn" x="290" y="112">X = 5</text>

      <text class="t-xs" x="190" y="170">ilk.X = 5 yalnızca kopyayı değiştirdi;</text>
      <text class="t-xs" x="190" y="188">listedeki eleman hala X = 1</text>

      <path class="l l-thin l-dash" d="M370 20 V196" />

      <text class="t-sm t-b t-mono" x="545" y="28">Nokta[]</text>
      <rect class="n-strong" x="445" y="46" width="200" height="94" rx="8" />
      <text class="t-xs t-muted" x="545" y="66">dizinin kendi elemanı</text>
      <rect class="n-tip" x="500" y="80" width="90" height="40" rx="4" />
      <text class="t-sm t-mono t-on-tip" x="545" y="105">X = 5</text>

      <text class="t-xs" x="545" y="170">dizi[0].X = 5 doğrudan</text>
      <text class="t-xs" x="545" y="188">elemanın kendisine yazdı</text>
    </svg>
  </DiagramFrame>
</template>
