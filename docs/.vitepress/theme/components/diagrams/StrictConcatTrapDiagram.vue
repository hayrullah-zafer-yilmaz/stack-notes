<template>
  <DiagramFrame caption="Dosya birleştirme tuzağının iki yüzü. Solda katı a.js önce gelir: dosya başındaki yönerge gevşek yazılmış b.js'yi de katı moda geçirir ve b.js'deki with bütün birleşik dosyayı SyntaxError ile durdurur. Sağda gevşek b.js önce gelir: a.js'nin yönergesi artık önsözde değildir, katı olması beklenen kod sessizce gevşek çalışır.">
    <svg viewBox="0 0 720 360" role="img" aria-labelledby="f6-title f6-desc">
      <title id="f6-title">Dosya birleştirmenin katı moda etkisi</title>
      <desc id="f6-desc">İki senaryo. Sol senaryoda a.js (katı) ve b.js (gevşek) birleştirilir; birleşik dosyada 'use strict' en başta olduğu için b.js kodu da katı olur ve kırmızıyla SyntaxError gösterilir. Sağ senaryoda b.js önce, a.js sonra gelir; a.js'nin 'use strict' satırı önsözün dışında kalır, etkisizdir ve a.js kodu turuncuyla gevşek çalışır.</desc>
      <defs>
        <marker id="f6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="185" y="18">1. Katı dosya önce</text>

      <rect class="n-tip" x="20" y="36" width="150" height="56" rx="6" />
      <text class="t-b t-mono t-on-tip" x="95" y="54">a.js</text>
      <text class="t-xs t-on-tip" x="95" y="75">'use strict' ile katı</text>
      <text class="t-lg" x="185" y="64">+</text>
      <rect class="n-warn" x="200" y="36" width="150" height="56" rx="6" />
      <text class="t-b t-mono t-on-warn" x="275" y="54">b.js</text>
      <text class="t-xs t-on-warn" x="275" y="75">gevşek, with kullanır</text>

      <path class="l" d="M185 96 V122" marker-end="url(#f6-ah)" />

      <rect class="n" x="20" y="126" width="330" height="180" rx="8" />
      <text class="t-b t-mono" x="185" y="144">birlesik.js</text>

      <rect class="n-tip" x="34" y="160" width="302" height="32" rx="4" />
      <text class="t-sm t-mono t-start t-on-tip" x="48" y="176">'use strict'</text>
      <text class="t-xs t-b t-end t-on-tip" x="324" y="176">önsözde ✓</text>

      <rect class="n-tip" x="34" y="198" width="302" height="32" rx="4" />
      <text class="t-sm t-start t-on-tip" x="48" y="214">a.js kodu</text>
      <text class="t-xs t-b t-end t-on-tip" x="324" y="214">katı</text>

      <rect class="n-danger" x="34" y="236" width="302" height="56" rx="4" />
      <text class="t-sm t-start t-on-danger" x="48" y="254">b.js kodu</text>
      <text class="t-xs t-b t-end t-on-danger" x="324" y="254">zorla katı</text>
      <text class="t-xs t-mono t-start t-on-danger" x="48" y="276">with (…) → SyntaxError</text>

      <text class="t-sm t-b t-danger" x="185" y="330">Birleşik dosya hiç çalışmaz</text>

      <text class="t-b" x="535" y="18">2. Gevşek dosya önce</text>

      <rect class="n-warn" x="370" y="36" width="150" height="56" rx="6" />
      <text class="t-b t-mono t-on-warn" x="445" y="54">b.js</text>
      <text class="t-xs t-on-warn" x="445" y="75">gevşek</text>
      <text class="t-lg" x="535" y="64">+</text>
      <rect class="n-tip" x="550" y="36" width="150" height="56" rx="6" />
      <text class="t-b t-mono t-on-tip" x="625" y="54">a.js</text>
      <text class="t-xs t-on-tip" x="625" y="75">'use strict' ile katı</text>

      <path class="l" d="M535 96 V122" marker-end="url(#f6-ah)" />

      <rect class="n" x="370" y="126" width="330" height="180" rx="8" />
      <text class="t-b t-mono" x="535" y="144">birlesik.js</text>

      <rect class="n-warn" x="384" y="160" width="302" height="32" rx="4" />
      <text class="t-sm t-start t-on-warn" x="398" y="176">b.js kodu</text>
      <text class="t-xs t-b t-end t-on-warn" x="674" y="176">gevşek</text>

      <rect class="n-ghost" x="384" y="198" width="302" height="32" rx="4" />
      <text class="t-sm t-mono t-start t-muted" x="398" y="214">'use strict'</text>
      <text class="t-xs t-b t-end t-muted" x="674" y="214">önsöz bitti: etkisiz ✗</text>

      <rect class="n-warn" x="384" y="236" width="302" height="56" rx="4" />
      <text class="t-sm t-start t-on-warn" x="398" y="254">a.js kodu</text>
      <text class="t-xs t-b t-end t-on-warn" x="674" y="254">gevşek çalışır</text>
      <text class="t-xs t-start t-on-warn" x="398" y="276">katı sanılır, korumalar devre dışı</text>

      <text class="t-sm t-b t-warn" x="535" y="330">Hata yok, ama katı mod da yok</text>
    </svg>
  </DiagramFrame>
</template>
