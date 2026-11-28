<template>
  <DiagramFrame caption="Object.freeze yalnızca nesnenin kendi veri özelliklerini kilitler. Özel alanlar özellik değildir; Map, Set ve Date verilerini iç yuvalarda tutar; bir erişimcinin set fonksiyonu nesnenin dışındaki bir değişkene yazabilir. Bu dört yer dondurmanın dışında kalır ve donmuş nesne üzerinden değiştirilebilir.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="c411c-title c411c-desc">
      <title id="c411c-title">Dondurmanın ulaşmadığı yerler</title>
      <desc id="c411c-desc">Ortada mavi bir kutu donmuş nesnenin veri özelliklerinin kilitli olduğunu söylüyor. Dört köşede turuncu kutular var: özel alanlar, Map ve Set iç verisi, erişimcinin yazdığı dış değişken ve Date iç değeri. Ortadaki kutudan bu kutulara kesikli çizgiler gidiyor.</desc>

      <path class="l-warn l-dash" d="M250 100 L220 76" />
      <path class="l-warn l-dash" d="M470 100 L500 76" />
      <path class="l-warn l-dash" d="M250 160 L220 184" />
      <path class="l-warn l-dash" d="M470 160 L500 184" />

      <rect class="n-info" x="250" y="90" width="220" height="80" rx="8" />
      <text class="t-sm t-b t-on-info" x="360" y="120">donmuş nesne</text>
      <text class="t-xs t-on-info" x="360" y="146">veri özellikleri: kilitli</text>

      <rect class="n-warn" x="20" y="20" width="200" height="56" rx="6" />
      <text class="t-xs t-b t-on-warn" x="120" y="42">#özel alanlar</text>
      <text class="t-xs t-on-warn" x="120" y="62">özellik değil: değişir</text>

      <rect class="n-warn" x="500" y="20" width="200" height="56" rx="6" />
      <text class="t-xs t-b t-on-warn" x="600" y="42">Map ve Set</text>
      <text class="t-xs t-on-warn" x="600" y="62">iç yuva: set() çalışır</text>

      <rect class="n-warn" x="20" y="184" width="200" height="56" rx="6" />
      <text class="t-xs t-b t-on-warn" x="120" y="206">erişimci (set)</text>
      <text class="t-xs t-on-warn" x="120" y="226">dıştaki değişkene yazar</text>

      <rect class="n-warn" x="500" y="184" width="200" height="56" rx="6" />
      <text class="t-xs t-b t-on-warn" x="600" y="206">Date</text>
      <text class="t-xs t-on-warn" x="600" y="226">iç yuva: setFullYear()</text>
    </svg>
  </DiagramFrame>
</template>
