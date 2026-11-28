<template>
  <DiagramFrame caption="Aynı dil, farklı ortamlar: ECMAScript çekirdeği her yerde aynıdır; her ortam kendi motorunu ve kendi host API'lerini (DOM, dosya sistemi, sensörler…) ekler.">
    <svg viewBox="0 0 720 420" role="img" aria-labelledby="env-title env-desc">
      <title id="env-title">JavaScript çalışma ortamları haritası</title>
      <desc id="env-desc">Ortada ECMAScript çekirdeği ve JavaScript motoru kutusu. Üstte tarayıcılar, sunucu çalışma zamanları ve edge/serverless; altta mobil, masaüstü ve gömülü sistemler grupları; her grup ortadaki kutuya bağlıdır.</desc>

      <path class="l l-dash" d="M300 170 L125 130" />
      <path class="l l-dash" d="M360 170 L360 130" />
      <path class="l l-dash" d="M420 170 L595 130" />
      <path class="l l-dash" d="M300 250 L125 290" />
      <path class="l l-dash" d="M360 250 L360 290" />
      <path class="l l-dash" d="M420 250 L595 290" />

      <rect class="n-info" x="20" y="20" width="210" height="110" rx="6" />
      <text class="t-b t-on-info" x="125" y="42">Tarayıcılar</text>
      <text class="t-sm t-on-info" x="125" y="68">Chrome · Edge · Opera — V8</text>
      <text class="t-sm t-on-info" x="125" y="88">Firefox — SpiderMonkey</text>
      <text class="t-sm t-on-info" x="125" y="108">Safari — JavaScriptCore</text>

      <rect class="n" x="255" y="20" width="210" height="110" rx="6" />
      <text class="t-b" x="360" y="42">Sunucu çalışma zamanları</text>
      <text class="t-sm" x="360" y="68">Node.js — V8 + libuv</text>
      <text class="t-sm" x="360" y="88">Deno — V8 + Rust/Tokio</text>
      <text class="t-sm" x="360" y="108">Bun — JavaScriptCore + Zig</text>

      <rect class="n" x="490" y="20" width="210" height="110" rx="6" />
      <text class="t-b" x="595" y="42">Edge ve serverless</text>
      <text class="t-sm" x="595" y="68">Cloudflare Workers — V8</text>
      <text class="t-sm" x="595" y="88">Deno Deploy · Vercel Edge</text>
      <text class="t-sm" x="595" y="108">AWS Lambda (Node.js)</text>

      <rect class="n-accent" x="230" y="170" width="260" height="80" rx="6" />
      <text class="t-lg t-on-accent" x="360" y="196">ECMAScript çekirdeği</text>
      <text class="t-sm t-on-accent" x="360" y="222">JavaScript motoru + host API'leri</text>

      <rect class="n" x="20" y="290" width="210" height="110" rx="6" />
      <text class="t-b" x="125" y="312">Mobil</text>
      <text class="t-sm" x="125" y="338">React Native — Hermes</text>
      <text class="t-sm" x="125" y="358">Ionic / Capacitor — WebView</text>
      <text class="t-sm" x="125" y="378">NativeScript</text>

      <rect class="n" x="255" y="290" width="210" height="110" rx="6" />
      <text class="t-b" x="360" y="312">Masaüstü</text>
      <text class="t-sm" x="360" y="338">Electron — Chromium + Node</text>
      <text class="t-sm" x="360" y="358">NW.js</text>
      <text class="t-sm" x="360" y="378">Tauri — OS WebView + Rust</text>

      <rect class="n" x="490" y="290" width="210" height="110" rx="6" />
      <text class="t-b" x="595" y="312">Gömülü ve IoT</text>
      <text class="t-sm" x="595" y="338">Espruino · Kaluma</text>
      <text class="t-sm" x="595" y="358">Moddable XS · QuickJS</text>
      <text class="t-sm" x="595" y="378">Duktape · JerryScript · Elk</text>
    </svg>
  </DiagramFrame>
</template>
