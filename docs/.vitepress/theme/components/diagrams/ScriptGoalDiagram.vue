<template>
  <DiagramFrame caption="Bir dosyanın klasik betik mi (Script) yoksa modül mü (Module) olarak ayrıştırılacağına motor değil ortam karar verir. Tarayıcıda tek ölçüt script öğesinin type niteliğidir. Node.js önce dosya uzantısına, .js için en yakın package.json dosyasındaki type alanına bakar; alan yoksa CommonJS varsayar.">
    <svg viewBox="0 0 720 372" role="img" aria-labelledby="f8-title f8-desc">
      <title id="f8-title">Ortamın Script ya da Module hedefini seçmesi</title>
      <desc id="f8-desc">Karar ağacı. Sol dalda tarayıcı: script öğesinde type="module" varsa Module, yoksa Script. Sağ dalda Node.js: .mjs uzantısı Module, .cjs uzantısı CommonJS; .js uzantısında package.json type alanına bakılır: "module" ise Module, "commonjs" ise CommonJS, alan yoksa CommonJS denenir ve modül sözdizimi bulunursa Module olarak yeniden ayrıştırılır.</desc>
      <defs>
        <marker id="f8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="250" y="12" width="220" height="40" rx="6" />
      <text class="t-b t-on-accent" x="360" y="32">Ortam bir dosya yükler</text>
      <path class="l" d="M300 52 V64 H175 V76" marker-end="url(#f8-ah)" />
      <path class="l" d="M420 52 V64 H535 V76" marker-end="url(#f8-ah)" />

      <rect class="n-strong" x="40" y="80" width="270" height="48" rx="6" />
      <text class="t-b" x="175" y="97">Tarayıcı</text>
      <text class="t-xs t-mono t-muted" x="175" y="115">&lt;script&gt; öğesi</text>
      <path class="l" d="M175 128 V156" marker-end="url(#f8-ah)" />

      <rect class="n-plain" x="40" y="160" width="270" height="40" rx="6" />
      <text class="t-sm" x="175" y="180">type="module" var mı?</text>

      <path class="l" d="M110 200 V256" marker-end="url(#f8-ah)" />
      <text class="t-xs t-b t-tip t-start" x="116" y="228">evet</text>
      <path class="l" d="M240 200 V256" marker-end="url(#f8-ah)" />
      <text class="t-xs t-b t-info t-start" x="246" y="228">hayır</text>

      <rect class="n-tip" x="40" y="260" width="130" height="48" rx="6" />
      <text class="t-b t-on-tip" x="105" y="284">Module</text>
      <rect class="n-info" x="180" y="260" width="130" height="48" rx="6" />
      <text class="t-b t-on-info" x="245" y="284">Script</text>

      <rect class="n-strong" x="370" y="80" width="330" height="48" rx="6" />
      <text class="t-b" x="535" y="97">Node.js</text>
      <text class="t-xs t-muted" x="535" y="115">önce dosya uzantısı</text>

      <path class="l" d="M418 128 V156" marker-end="url(#f8-ah)" />
      <text class="t-xs t-mono t-b t-start" x="424" y="143">.mjs</text>
      <path class="l" d="M530 128 V156" marker-end="url(#f8-ah)" />
      <text class="t-xs t-mono t-b t-start" x="536" y="143">.cjs</text>
      <path class="l" d="M647 128 V156" marker-end="url(#f8-ah)" />
      <text class="t-xs t-mono t-b t-start" x="653" y="143">.js</text>

      <rect class="n-tip" x="370" y="160" width="96" height="40" rx="6" />
      <text class="t-b t-on-tip" x="418" y="180">Module</text>
      <rect class="n-info" x="482" y="160" width="96" height="40" rx="6" />
      <text class="t-b t-on-info" x="530" y="174">CommonJS</text>
      <text class="t-xs t-on-info" x="530" y="190">(Script)</text>
      <rect class="n-plain" x="594" y="160" width="106" height="40" rx="6" />
      <text class="t-xs t-mono" x="647" y="174">package.json</text>
      <text class="t-xs" x="647" y="190">"type" alanı?</text>

      <path class="l" d="M610 200 L430 256" marker-end="url(#f8-ah)" />
      <text class="t-xs t-mono t-b t-tip" x="500" y="222">"module"</text>
      <path class="l" d="M640 200 L545 256" marker-end="url(#f8-ah)" />
      <text class="t-xs t-mono t-b t-info" x="608" y="238">"commonjs"</text>
      <path class="l" d="M670 200 V256" marker-end="url(#f8-ah)" />
      <text class="t-xs t-b t-start" x="676" y="228">yok</text>

      <rect class="n-tip" x="370" y="260" width="110" height="48" rx="6" />
      <text class="t-b t-on-tip" x="425" y="284">Module</text>
      <rect class="n-info" x="490" y="260" width="110" height="48" rx="6" />
      <text class="t-b t-on-info" x="545" y="276">CommonJS</text>
      <text class="t-xs t-on-info" x="545" y="294">(Script)</text>
      <rect class="n-warn" x="610" y="260" width="90" height="48" rx="6" />
      <text class="t-sm t-b t-on-warn" x="655" y="276">CommonJS*</text>
      <text class="t-xs t-on-warn" x="655" y="294">varsayılan</text>

      <text class="t-xs t-muted t-start" x="370" y="330">* Node.js 22.7+ : CommonJS olarak ayrıştırılamaz ve</text>
      <text class="t-xs t-muted t-start" x="370" y="346">import/export içerirse Module olarak yeniden denenir.</text>

      <text class="t-xs t-muted t-start" x="40" y="330">Uzantının tarayıcı için önemi yoktur:</text>
      <text class="t-xs t-muted t-start" x="40" y="346">.mjs dosyası da type olmadan Script olur.</text>
    </svg>
  </DiagramFrame>
</template>
