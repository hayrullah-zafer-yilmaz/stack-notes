<template>
  <DiagramFrame caption="JavaScript'in başlıca kullanım alanları ve her alanda öne çıkan araçlar. Aynı dil; tarayıcıda, sunucuda, mobil ve masaüstü uygulamalarda, edge ağlarında ve geliştirici araçlarında çalışır.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="ua-title ua-desc">
      <title id="ua-title">JavaScript'in kullanım alanları</title>
      <desc id="ua-desc">Ortada JavaScript, çevresinde sekiz alan: web ön yüz, sunucu, mobil, masaüstü, edge ve sunucusuz, oyun ve grafik, araçlar ve otomasyon, yapay zeka ve veri.</desc>

      <path class="l l-thin" d="M360 160 L125 52" />
      <path class="l l-thin" d="M360 160 L360 52" />
      <path class="l l-thin" d="M360 160 L595 52" />
      <path class="l l-thin" d="M360 160 L125 160" />
      <path class="l l-thin" d="M360 160 L595 160" />
      <path class="l l-thin" d="M360 160 L125 268" />
      <path class="l l-thin" d="M360 160 L360 268" />
      <path class="l l-thin" d="M360 160 L595 268" />

      <rect class="n" x="20" y="20" width="210" height="64" rx="6" />
      <text class="t-b" x="125" y="42">Web ön yüz</text>
      <text class="t-sm t-muted" x="125" y="63">React, Vue, Angular, Svelte</text>

      <rect class="n" x="255" y="20" width="210" height="64" rx="6" />
      <text class="t-b" x="360" y="42">Sunucu</text>
      <text class="t-sm t-muted" x="360" y="63">Node.js, Deno, Bun</text>

      <rect class="n" x="490" y="20" width="210" height="64" rx="6" />
      <text class="t-b" x="595" y="42">Mobil</text>
      <text class="t-sm t-muted" x="595" y="63">React Native, Ionic, PWA</text>

      <rect class="n" x="20" y="128" width="210" height="64" rx="6" />
      <text class="t-b" x="125" y="150">Masaüstü</text>
      <text class="t-sm t-muted" x="125" y="171">Electron, Tauri</text>

      <rect class="n-accent" x="255" y="128" width="210" height="64" rx="6" />
      <text class="t-lg t-on-accent" x="360" y="150">JavaScript</text>
      <text class="t-sm t-on-accent" x="360" y="171">ECMAScript + host API'leri</text>

      <rect class="n" x="490" y="128" width="210" height="64" rx="6" />
      <text class="t-b" x="595" y="150">Edge ve sunucusuz</text>
      <text class="t-sm t-muted" x="595" y="171">Cloudflare Workers, Lambda</text>

      <rect class="n" x="20" y="236" width="210" height="64" rx="6" />
      <text class="t-b" x="125" y="258">Oyun ve grafik</text>
      <text class="t-sm t-muted" x="125" y="279">Canvas, WebGL, WebGPU</text>

      <rect class="n" x="255" y="236" width="210" height="64" rx="6" />
      <text class="t-b" x="360" y="258">Araçlar ve otomasyon</text>
      <text class="t-sm t-muted" x="360" y="279">Vite, ESLint, Playwright</text>

      <rect class="n" x="490" y="236" width="210" height="64" rx="6" />
      <text class="t-b" x="595" y="258">Yapay zeka ve veri</text>
      <text class="t-sm t-muted" x="595" y="279">TensorFlow.js, D3.js</text>
    </svg>
  </DiagramFrame>
</template>
