<template>
  <DiagramFrame caption="Anonim nesnenin iki anlamı. Solda Nokta türünün adı var, ama nesneyi hiçbir değişken göstermiyor; nesne yalnızca o ifade boyunca kullanılır. Sağda yanit değişkeninin adı var, ama nesnenin türünün kodda yazılabilecek bir adı yok; türü derleyici üretti.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="c414a-title c414a-desc">
      <title id="c414a-title">Adı olmayan değişken ve adı olmayan tür</title>
      <desc id="c414a-desc">Sol panelde Console.WriteLine(new Nokta(1, 2)) satırı ve altında bir Nokta nesnesi var. Nesneye bağlanan bir değişken kutusu yok; yerinde kesik çizgili boş bir kutu duruyor. Sağ panelde var yanit = new { Id = 7, Ad = "Defter" } satırı var. yanit değişkeninden çıkan ok bir nesneye gidiyor; nesnenin altında türünün derleyicinin ürettiği bir ad olduğu yazıyor.</desc>
      <defs>
        <marker id="c414a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="330" height="250" rx="10" />
      <rect class="n-ghost" x="370" y="10" width="330" height="250" rx="10" />

      <text class="t-sm t-b" x="185" y="36">1. Adı olmayan değişken</text>
      <text class="t-xs t-mono" x="185" y="62">Console.WriteLine(new Nokta(1, 2));</text>

      <rect class="n-ghost l-dash" x="45" y="110" width="100" height="40" rx="6" />
      <text class="t-xs t-muted" x="95" y="134">değişken yok</text>
      <path class="l l-thin l-dash" d="M145 130 H183" />

      <rect class="n-strong" x="185" y="100" width="145" height="60" rx="6" />
      <text class="t-xs t-b" x="257" y="122">Nokta</text>
      <text class="t-xs t-mono" x="257" y="142">X = 1, Y = 2</text>

      <text class="t-xs" x="185" y="196">Türün adı var: Nokta</text>
      <text class="t-xs t-muted" x="185" y="218">Nesneyi hiçbir değişken göstermiyor;</text>
      <text class="t-xs t-muted" x="185" y="236">ifade bitince erişilemez olur.</text>

      <text class="t-sm t-b" x="535" y="36">2. Adı olmayan tür</text>
      <text class="t-xs t-mono" x="535" y="62">var yanit = new { Id = 7, Ad = "Defter" };</text>

      <rect class="n" x="390" y="110" width="90" height="40" rx="6" />
      <text class="t-xs t-mono" x="435" y="134">yanit</text>
      <path class="l-accent" d="M480 130 H520" marker-end="url(#c414a-ah)" />

      <rect class="n-accent" x="522" y="100" width="160" height="60" rx="6" />
      <text class="t-xs t-b t-on-accent" x="602" y="122">tür: (adsız)</text>
      <text class="t-xs t-mono t-on-accent" x="602" y="142">Id = 7, Ad = Defter</text>

      <text class="t-xs" x="535" y="196">Değişkenin adı var: yanit</text>
      <text class="t-xs t-muted" x="535" y="218">Türü derleyici üretti (&lt;&gt;f__AnonymousType0);</text>
      <text class="t-xs t-muted" x="535" y="236">bu adı kodda yazamazsınız.</text>
    </svg>
  </DiagramFrame>
</template>
