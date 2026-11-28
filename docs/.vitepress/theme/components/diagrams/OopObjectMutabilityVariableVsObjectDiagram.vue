<template>
  <DiagramFrame caption="Solda değişken bir referans tutar: readonly, const, final ya da Swift'te let, değişkenin başka bir nesneyi göstermesini engeller, ama gösterilen nesnenin içi değişebilir. Sağda değişken bir değer türü tutar: Değer değişkenin içinde durduğu için kilit değerin bütün alanlarına uzanır. Kopyası ise ayrı bir değerdir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c410a-title c410a-desc">
      <title id="c410a-title">Değişkeni kilitlemek ve değeri kilitlemek</title>
      <desc id="c410a-desc">Sol panelde kilitli bir değişkenden içi değişebilen bir nesneye ok gidiyor; başka bir nesneye giden kesikli ok reddediliyor. Sağ panelde değişkenin içinde x ve y alanları duruyor ve d.x ataması derlenmiyor; altında ayrı bir kopya kutusu var.</desc>
      <defs>
        <marker id="c410a-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c410a-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="330" height="280" rx="10" />
      <rect class="n-ghost" x="370" y="10" width="330" height="280" rx="10" />
      <text class="t-sm t-b" x="185" y="36">Referans türü: değişken kilitli</text>
      <text class="t-sm t-b" x="535" y="36">Değer türü: değer bütünüyle kilitli</text>

      <rect class="n-accent" x="40" y="70" width="130" height="60" rx="6" />
      <text class="t-xs t-b t-on-accent" x="105" y="94">değişken</text>
      <text class="t-xs t-mono t-on-accent" x="105" y="114">readonly / const</text>

      <path class="l-accent" d="M170 100 H196" marker-end="url(#c410a-aha)" />

      <rect class="n-info" x="200" y="60" width="135" height="80" rx="6" />
      <text class="t-xs t-b t-on-info" x="267" y="84">nesne</text>
      <text class="t-xs t-on-info" x="267" y="104">içi değişebilir</text>
      <text class="t-xs t-mono t-on-info" x="267" y="124">Add(...)  ✓</text>

      <rect class="n-ghost" x="200" y="180" width="135" height="44" rx="6" />
      <text class="t-xs t-muted" x="267" y="206">başka nesne</text>
      <path class="l-danger l-dash" d="M105 130 V202 H196" marker-end="url(#c410a-ahd)" />
      <text class="t-xs t-danger t-start" x="40" y="250">✗ başka nesneyi gösteremez</text>
      <text class="t-xs t-muted" x="185" y="276">C# readonly alan, const, final, Swift let</text>

      <rect class="n-accent" x="400" y="60" width="270" height="110" rx="6" />
      <text class="t-xs t-b t-on-accent" x="535" y="82">değişken = değerin kendisi</text>
      <rect class="n-strong" x="420" y="96" width="110" height="56" rx="6" />
      <text class="t-xs t-mono" x="475" y="128">x = 1</text>
      <rect class="n-strong" x="550" y="96" width="100" height="56" rx="6" />
      <text class="t-xs t-mono" x="600" y="128">y = 2</text>

      <text class="t-xs t-mono t-danger" x="535" y="196">✗ d.x = 5 derlenmez</text>

      <rect class="n" x="400" y="214" width="270" height="40" rx="6" />
      <text class="t-xs" x="535" y="238">var kopya = d: ayrı bir değer</text>
      <text class="t-xs t-muted" x="535" y="276">C# readonly yapı alanı, Swift let ile yapı</text>
    </svg>
  </DiagramFrame>
</template>
