<template>
  <DiagramFrame caption="JavaScript'in üç kilit düzeyi iç içedir. Object.preventExtensions yalnızca yeni özellik eklemeyi yasaklar. Object.seal ayrıca silmeyi ve tanımlayıcıyı yeniden yapılandırmayı yasaklar, ama değerler değişebilir. Object.freeze değer değiştirmeyi de yasaklar. Her donmuş nesne mühürlüdür, her mühürlü nesne genişletilemezdir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="c412a-title c412a-desc">
      <title id="c412a-title">preventExtensions, seal ve freeze</title>
      <desc id="c412a-desc">Üç iç içe kutu: en dışta preventExtensions, ortada seal, en içte freeze. Her kutunun sağ üst köşesinde ekleme, silme ve değiştirme işlemlerinin izinli mi yasak mı olduğu yazıyor. En içteki kutuda isFrozen, isSealed ve isExtensible arasındaki ilişki gösteriliyor.</desc>

      <rect class="n-tip" x="20" y="20" width="680" height="250" rx="12" />
      <text class="t-sm t-b t-mono t-on-tip t-start" x="40" y="48">Object.preventExtensions</text>
      <text class="t-xs t-on-tip t-end" x="680" y="48">ekleme ✗   silme ✓   değiştirme ✓</text>

      <rect class="n-warn" x="50" y="70" width="620" height="180" rx="10" />
      <text class="t-sm t-b t-mono t-on-warn t-start" x="70" y="98">Object.seal</text>
      <text class="t-xs t-on-warn t-end" x="650" y="98">ekleme ✗   silme ✗   değiştirme ✓</text>

      <rect class="n-info" x="80" y="120" width="560" height="110" rx="8" />
      <text class="t-sm t-b t-mono t-on-info t-start" x="100" y="148">Object.freeze</text>
      <text class="t-xs t-on-info t-end" x="620" y="148">ekleme ✗   silme ✗   değiştirme ✗</text>
      <text class="t-xs t-on-info" x="360" y="186">her donmuş nesne mühürlü, her mühürlü nesne genişletilemez</text>
      <text class="t-xs t-mono t-on-info" x="360" y="210">isFrozen ⇒ isSealed ⇒ !isExtensible</text>
    </svg>
  </DiagramFrame>
</template>
