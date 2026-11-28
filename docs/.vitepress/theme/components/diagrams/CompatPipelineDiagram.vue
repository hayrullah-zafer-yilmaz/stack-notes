<template>
  <DiagramFrame caption="Uyumluluk hattı: modern kod, Browserslist'te tanımlı hedef tarayıcılara göre derleme adımında dönüştürülür. Transpiler sözdizimini eski biçime çevirir; polyfill eksik yerleşik API'leri tamamlar.">
    <svg viewBox="0 0 720 336" role="img" aria-labelledby="cp-title cp-desc">
      <title id="cp-title">Transpiler ve polyfill ile eski tarayıcılara uygun çıktı üretme</title>
      <desc id="cp-desc">Solda modern kaynak kod: bir ok fonksiyonu, şablon metni ve Array.prototype.flat çağrısı. Ortada derleme adımı: Browserslist hedefleri, transpiler (Babel, SWC, esbuild, tsc) ve polyfill (core-js). Sağda ES5 çıktısı: function ifadesi ve concat çağrısı; flat yöntemi core-js ile eklenir.</desc>
      <defs>
        <marker id="cp-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="cp-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-warn" x="255" y="20" width="200" height="56" rx="6" />
      <text class="t-b t-on-warn" x="355" y="40">Browserslist</text>
      <text class="t-xs t-mono t-on-warn" x="355" y="60">&gt; 0.5%, last 2 versions</text>
      <path class="l-warn" d="M355 76 V92" marker-end="url(#cp-ah-warn)" />

      <rect class="n-accent" x="20" y="96" width="200" height="176" rx="6" />
      <text class="t-b t-on-accent" x="120" y="116">Modern kaynak kod</text>
      <text class="t-xs t-mono t-start t-on-accent" x="32" y="146">const s = (ad) =&gt;</text>
      <text class="t-xs t-mono t-start t-on-accent" x="44" y="164">`Selam ${ad}`</text>
      <text class="t-xs t-mono t-start t-on-accent" x="32" y="194">[1, [2]].flat()</text>
      <text class="t-xs t-on-accent" x="120" y="232">ES2015+ sözdizimi</text>
      <text class="t-xs t-on-accent" x="120" y="250">ES2019 API'si (flat)</text>

      <path class="l" d="M220 184 H241" marker-end="url(#cp-ah)" />

      <rect class="n-ghost" x="245" y="96" width="220" height="176" rx="6" />
      <text class="t-xs t-muted" x="355" y="109">derleme adımı (build step)</text>
      <rect class="n-info" x="255" y="120" width="200" height="66" rx="6" />
      <text class="t-b t-on-info" x="355" y="138">Transpiler</text>
      <text class="t-xs t-on-info" x="355" y="157">Babel · SWC · esbuild · tsc</text>
      <text class="t-xs t-on-info" x="355" y="174">Sözdizimini dönüştürür</text>
      <rect class="n-info" x="255" y="196" width="200" height="66" rx="6" />
      <text class="t-b t-on-info" x="355" y="214">Polyfill</text>
      <text class="t-xs t-on-info" x="355" y="233">core-js</text>
      <text class="t-xs t-on-info" x="355" y="250">Eksik API'leri tamamlar</text>

      <path class="l" d="M465 184 H486" marker-end="url(#cp-ah)" />

      <rect class="n-tip" x="490" y="96" width="210" height="176" rx="6" />
      <text class="t-b t-on-tip" x="595" y="116">ES5 çıktısı</text>
      <text class="t-xs t-mono t-start t-on-tip" x="500" y="146">var s = function s(ad) {</text>
      <text class="t-xs t-mono t-start t-on-tip" x="512" y="164">return "Selam ".concat(ad);</text>
      <text class="t-xs t-mono t-start t-on-tip" x="500" y="182">};</text>
      <text class="t-xs t-mono t-start t-on-tip" x="500" y="212">[1, [2]].flat()</text>
      <text class="t-xs t-on-tip" x="595" y="250">flat, core-js ile eklenir</text>

      <text class="t-sm t-muted" x="360" y="298">Hedef liste ne kadar yeniyse dönüşüm ve polyfill o kadar azalır.</text>
      <text class="t-xs t-muted" x="360" y="318">Sözdizimi polyfill ile eklenemez, transpiler gerekir. Eksik API'ler ise polyfill ile tamamlanır.</text>
    </svg>
  </DiagramFrame>
</template>
