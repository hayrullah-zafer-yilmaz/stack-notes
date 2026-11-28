<template>
  <DiagramFrame caption="Solda Object.freeze yalnızca kök nesneyi dondurur; musteri ve urunler nesneleri açık kalır ve değiştirilebilir. Sağda derinDondur çizgeyi dolaşarak her nesneyi dondurur. Müşteriden siparişe geri dönen döngü, ziyaret edilen nesneleri tutan bir WeakSet sayesinde bir kez işlenir.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="c411b-title c411b-desc">
      <title id="c411b-title">Sığ dondurma ve derin dondurma</title>
      <desc id="c411b-desc">İki panelde aynı ağaç var: siparis kök nesnesi, altında musteri ve urunler. Sol panelde yalnızca kök mavi, çocuklar turuncu ve açık. Sağ panelde üç nesne de mavi ve donmuş; musteri kutusundan köke kesikli bir döngü oku dönüyor.</desc>
      <defs>
        <marker id="c411b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="330" height="260" rx="10" />
      <rect class="n-ghost" x="370" y="10" width="330" height="260" rx="10" />
      <text class="t-sm t-b" x="185" y="36">Object.freeze: sığ</text>
      <text class="t-sm t-b" x="535" y="36">derinDondur: derin</text>

      <rect class="n-info" x="120" y="60" width="130" height="48" rx="6" />
      <text class="t-xs t-b t-on-info" x="185" y="80">siparis</text>
      <text class="t-xs t-on-info" x="185" y="98">donmuş</text>
      <path class="l" d="M165 108 L106 164" marker-end="url(#c411b-ah)" />
      <path class="l" d="M205 108 L264 164" marker-end="url(#c411b-ah)" />
      <rect class="n-warn" x="36" y="168" width="140" height="52" rx="6" />
      <text class="t-xs t-b t-on-warn" x="106" y="188">musteri</text>
      <text class="t-xs t-on-warn" x="106" y="208">açık: sehir değişti</text>
      <rect class="n-warn" x="194" y="168" width="140" height="52" rx="6" />
      <text class="t-xs t-b t-on-warn" x="264" y="188">urunler</text>
      <text class="t-xs t-on-warn" x="264" y="208">açık: push çalıştı</text>
      <text class="t-xs t-muted" x="185" y="252">yalnızca kökün kendi özellikleri</text>

      <rect class="n-info" x="470" y="60" width="130" height="48" rx="6" />
      <text class="t-xs t-b t-on-info" x="535" y="80">siparis</text>
      <text class="t-xs t-on-info" x="535" y="98">donmuş</text>
      <path class="l" d="M515 108 L456 164" marker-end="url(#c411b-ah)" />
      <path class="l" d="M555 108 L614 164" marker-end="url(#c411b-ah)" />
      <rect class="n-info" x="386" y="168" width="140" height="52" rx="6" />
      <text class="t-xs t-b t-on-info" x="456" y="188">musteri</text>
      <text class="t-xs t-on-info" x="456" y="208">donmuş</text>
      <rect class="n-info" x="544" y="168" width="140" height="52" rx="6" />
      <text class="t-xs t-b t-on-info" x="614" y="188">urunler</text>
      <text class="t-xs t-on-info" x="614" y="208">donmuş</text>
      <path class="l l-dash" d="M386 194 C376 194 376 84 466 84" marker-end="url(#c411b-ah)" />
      <text class="t-xs t-muted t-start" x="396" y="144">döngü</text>
      <text class="t-xs t-muted" x="535" y="252">WeakSet: her nesne bir kez</text>
    </svg>
  </DiagramFrame>
</template>
