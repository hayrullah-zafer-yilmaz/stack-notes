<template>
  <DiagramFrame caption="Alan nesneyle birlikte doğar ve nesne yaşadıkça değerini korur; her Tikla çağrısı aynı _toplam alanını bir artırır. Yerel değişken buSefer ise her çağrıda yeniden oluşur, 0 ile başlar ve çağrı bitince ortadan kalkar.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="opd8-title opd8-desc">
      <title id="opd8-title">Alanın ve yerel değişkenin yaşam süresi</title>
      <desc id="opd8-desc">Yatay bir zaman ekseni üzerinde üç satır var. En üstte sayac nesnesinin yaşamı boyunca süren uzun bir çubuk, ortada aynı uzunlukta _toplam alanının çubuğu ve üzerinde 0, 1, 2, 3 değerleri var. En altta üç kısa çubuk, üç Tikla çağrısını gösteriyor; her birinde buSefer değişkeni 0'dan 1'e çıkıyor ve çağrı bitince kayboluyor.</desc>
      <defs>
        <marker id="opd8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-start" x="20" y="48">nesne</text>
      <text class="t-xs t-b t-start" x="20" y="100">alan</text>
      <text class="t-xs t-mono t-start t-muted" x="20" y="116">_toplam</text>
      <text class="t-xs t-b t-start" x="20" y="152">yerel değişken</text>
      <text class="t-xs t-mono t-start t-muted" x="20" y="168">buSefer</text>

      <rect class="n-strong" x="140" y="30" width="560" height="36" rx="6" />
      <text class="t-xs" x="420" y="48">sayac nesnesi: new ile doğar, kullanıldıkça yaşar</text>

      <rect class="n-accent" x="140" y="82" width="560" height="36" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="190" y="100">0</text>
      <text class="t-sm t-mono t-on-accent" x="375" y="100">1</text>
      <text class="t-sm t-mono t-on-accent" x="545" y="100">2</text>
      <text class="t-sm t-mono t-on-accent" x="675" y="100">3</text>

      <path class="l l-thin l-dash" d="M290 142 V118" />
      <path class="l l-thin l-dash" d="M460 142 V118" />
      <path class="l l-thin l-dash" d="M630 142 V118" />

      <rect class="n-info" x="230" y="142" width="120" height="36" rx="6" />
      <text class="t-xs t-mono t-on-info" x="290" y="160">0 → 1</text>
      <rect class="n-info" x="400" y="142" width="120" height="36" rx="6" />
      <text class="t-xs t-mono t-on-info" x="460" y="160">0 → 1</text>
      <rect class="n-info" x="570" y="142" width="120" height="36" rx="6" />
      <text class="t-xs t-mono t-on-info" x="630" y="160">0 → 1</text>

      <text class="t-xs t-mono t-muted" x="290" y="194">1. Tikla()</text>
      <text class="t-xs t-mono t-muted" x="460" y="194">2. Tikla()</text>
      <text class="t-xs t-mono t-muted" x="630" y="194">3. Tikla()</text>

      <path class="l-axis" d="M140 218 H696" marker-end="url(#opd8-ah)" />
      <text class="t-xs t-muted t-end" x="700" y="236">zaman</text>
    </svg>
  </DiagramFrame>
</template>
