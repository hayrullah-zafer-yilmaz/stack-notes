<template>
  <DiagramFrame caption="Solda atama: var b = a; satırı yalnızca referansı kopyalar. İki değişken tek bir nesneyi gösterir ve biri üzerinden yapılan değişiklik ötekinden de görünür. Sağda kopya: Kopyala metodu bellekte ikinci bir nesne oluşturur ve değerleri ona yazar. İki değişken aynı değerlere sahip iki ayrı nesneyi gösterir.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="c405a-title c405a-desc">
      <title id="c405a-title">Atama ile kopya arasındaki fark</title>
      <desc id="c405a-desc">Sol panelde a ve b değişkenleri aynı Nokta nesnesini gösteriyor; ReferenceEquals True. Sağ panelde a ve b değişkenleri aynı değerleri taşıyan iki ayrı Nokta nesnesini gösteriyor; ReferenceEquals False.</desc>
      <defs>
        <marker id="c405a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c405a-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c405a-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="330" height="240" rx="10" />
      <rect class="n-ghost" x="370" y="10" width="330" height="240" rx="10" />
      <text class="t-sm t-b t-warn" x="185" y="36">Atama: var b = a;</text>
      <text class="t-sm t-b t-tip" x="535" y="36">Kopya: var b = a.Kopyala();</text>

      <rect class="n" x="40" y="66" width="70" height="36" rx="6" />
      <text class="t-xs t-mono" x="75" y="88">a</text>
      <rect class="n" x="40" y="146" width="70" height="36" rx="6" />
      <text class="t-xs t-mono" x="75" y="168">b</text>

      <path class="l-warn" d="M110 84 L184 112" marker-end="url(#c405a-ahw)" />
      <path class="l-warn" d="M110 164 L184 140" marker-end="url(#c405a-ahw)" />

      <rect class="n-warn" x="188" y="88" width="146" height="76" rx="8" />
      <text class="t-xs t-b t-on-warn" x="261" y="118">Nokta nesnesi</text>
      <text class="t-xs t-mono t-on-warn" x="261" y="142">X = 1, Y = 2</text>

      <text class="t-xs t-mono t-warn" x="185" y="212">ReferenceEquals(a, b) → True</text>
      <text class="t-xs t-muted" x="185" y="234">tek nesne, iki ad</text>

      <rect class="n" x="390" y="66" width="70" height="36" rx="6" />
      <text class="t-xs t-mono" x="425" y="88">a</text>
      <rect class="n" x="390" y="146" width="70" height="36" rx="6" />
      <text class="t-xs t-mono" x="425" y="168">b</text>

      <path class="l" d="M460 84 H536" marker-end="url(#c405a-ah)" />
      <path class="l-tip" d="M460 164 H536" marker-end="url(#c405a-aht)" />

      <rect class="n" x="540" y="58" width="146" height="52" rx="8" />
      <text class="t-xs t-b" x="613" y="79">Nokta nesnesi</text>
      <text class="t-xs t-mono" x="613" y="98">X = 1, Y = 2</text>
      <rect class="n-tip" x="540" y="138" width="146" height="52" rx="8" />
      <text class="t-xs t-b t-on-tip" x="613" y="159">yeni Nokta nesnesi</text>
      <text class="t-xs t-mono t-on-tip" x="613" y="178">X = 1, Y = 2</text>

      <text class="t-xs t-mono t-tip" x="535" y="212">ReferenceEquals(a, b) → False</text>
      <text class="t-xs t-muted" x="535" y="234">iki nesne, aynı değerler</text>
    </svg>
  </DiagramFrame>
</template>
