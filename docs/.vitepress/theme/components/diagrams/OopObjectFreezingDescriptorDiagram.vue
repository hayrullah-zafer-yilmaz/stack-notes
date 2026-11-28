<template>
  <DiagramFrame caption="Object.freeze nesnenin özellik tanımlayıcılarını değiştirir. Öncesinde nesne genişletilebilirdir ve dil özelliği yazılabilir, sayılabilir, yapılandırılabilirdir. Sonrasında nesne genişletilemez; özelliğin writable ve configurable bayrakları false olur, enumerable olduğu gibi kalır. Fonksiyon yeni bir nesne üretmez, aynı nesneyi döndürür.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="c411a-title c411a-desc">
      <title id="c411a-title">Object.freeze öncesi ve sonrası tanımlayıcılar</title>
      <desc id="c411a-desc">Solda dondurmadan önceki nesne: Extensible true, dil özelliğinin bütün bayrakları true. Sağda dondurmadan sonraki aynı nesne: Extensible false, writable ve configurable false, enumerable true. Ortadaki ok freeze(ayar) etiketini taşıyor.</desc>
      <defs>
        <marker id="c411a-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="30" width="280" height="230" rx="10" />
      <text class="t-sm t-b" x="160" y="56">Dondurmadan önce</text>
      <rect class="n-tip" x="40" y="72" width="240" height="32" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="160" y="92">[[Extensible]]: true</text>
      <rect class="n-strong" x="40" y="118" width="240" height="126" rx="6" />
      <text class="t-xs t-b" x="160" y="138">ayar.dil tanımlayıcısı</text>
      <text class="t-xs t-mono" x="160" y="162">value: 'tr'</text>
      <text class="t-xs t-mono" x="160" y="184">writable: true</text>
      <text class="t-xs t-mono" x="160" y="206">enumerable: true</text>
      <text class="t-xs t-mono" x="160" y="228">configurable: true</text>

      <path class="l-accent" d="M300 150 H416" marker-end="url(#c411a-aha)" />
      <text class="t-xs t-mono t-accent" x="358" y="138">freeze(ayar)</text>
      <text class="t-xs t-muted" x="358" y="172">aynı nesne</text>

      <rect class="n" x="420" y="30" width="280" height="230" rx="10" />
      <text class="t-sm t-b" x="560" y="56">Dondurmadan sonra</text>
      <rect class="n-danger" x="440" y="72" width="240" height="32" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="560" y="92">[[Extensible]]: false</text>
      <rect class="n-strong" x="440" y="118" width="240" height="126" rx="6" />
      <text class="t-xs t-b" x="560" y="138">ayar.dil tanımlayıcısı</text>
      <text class="t-xs t-mono" x="560" y="162">value: 'tr'</text>
      <text class="t-xs t-mono t-danger" x="560" y="184">writable: false</text>
      <text class="t-xs t-mono" x="560" y="206">enumerable: true</text>
      <text class="t-xs t-mono t-danger" x="560" y="228">configurable: false</text>
    </svg>
  </DiagramFrame>
</template>
