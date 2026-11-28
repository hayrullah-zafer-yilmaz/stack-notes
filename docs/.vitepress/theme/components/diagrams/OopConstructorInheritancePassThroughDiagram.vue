<template>
  <DiagramFrame caption="Özel bir istisna sınıfının üç standart yapıcısı. Her biri hiçbir iş yapmadan argümanlarını Exception'ın aynı imzalı yapıcısına iletir; parametresiz olanın base() çağrısını derleyici ekler. Yapıcılar devralınmadığı için bu üç satırlık tekrar her istisna sınıfında yeniden yazılır.">
    <svg viewBox="0 0 720 228" role="img" aria-labelledby="c508c-title c508c-desc">
      <title id="c508c-title">Geçiren yapıcılar</title>
      <desc id="c508c-desc">Solda TutarGecersizException sınıfının üç yapıcısı, sağda Exception sınıfının aynı imzalı üç yapıcısı var: parametresiz, string message alan ve string message ile Exception inner alan. Her soldaki yapıcıdan sağdakine bir ok gidiyor; oklar örtük base(), : base(message) ve : base(message, inner) diye etiketli.</desc>
      <defs>
        <marker id="c508c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="155" y="22">TutarGecersizException yapıcıları</text>
      <text class="t-sm t-b" x="565" y="22">Exception yapıcıları (taban)</text>

      <rect class="n-plain" x="20" y="44" width="270" height="36" rx="6" />
      <text class="t-xs t-mono" x="155" y="62">()</text>
      <rect class="n-plain" x="20" y="96" width="270" height="36" rx="6" />
      <text class="t-xs t-mono" x="155" y="114">(string message)</text>
      <rect class="n-plain" x="20" y="148" width="270" height="36" rx="6" />
      <text class="t-xs t-mono" x="155" y="166">(string message, Exception inner)</text>

      <rect class="n-info" x="430" y="44" width="270" height="36" rx="6" />
      <text class="t-xs t-mono t-on-info" x="565" y="62">()</text>
      <rect class="n-info" x="430" y="96" width="270" height="36" rx="6" />
      <text class="t-xs t-mono t-on-info" x="565" y="114">(string message)</text>
      <rect class="n-info" x="430" y="148" width="270" height="36" rx="6" />
      <text class="t-xs t-mono t-on-info" x="565" y="166">(string message, Exception inner)</text>

      <path class="l-accent" d="M292 62 L426 62" marker-end="url(#c508c-ah)" />
      <text class="t-xs t-accent" x="360" y="52">örtük base()</text>
      <path class="l-accent" d="M292 114 L426 114" marker-end="url(#c508c-ah)" />
      <text class="t-xs t-accent" x="360" y="104">: base(message)</text>
      <path class="l-accent" d="M292 166 L426 166" marker-end="url(#c508c-ah)" />
      <text class="t-xs t-accent" x="360" y="156">: base(message, inner)</text>

      <text class="t-xs t-muted" x="360" y="210">Üç yapıcı da iş yapmaz; yalnızca argümanlarını aynı imzalı taban yapıcıya iletir.</text>
    </svg>
  </DiagramFrame>
</template>
