<template>
  <DiagramFrame caption="Standarttan programa: TC39 komitesi ECMA-262 şartnamesini yazar, motorlar bu şartnameyi uygular, motorlar host ortamlarına gömülür. Sizin JavaScript kodunuz bu katmanların en üstünde çalışır.">
    <svg viewBox="0 0 720 452" role="img" aria-labelledby="er-title er-desc">
      <title id="er-title">TC39, ECMA-262, motorlar ve host ortamları arasındaki ilişki</title>
      <desc id="er-desc">Yukarıdan aşağıya: TC39 komitesi ECMA-262 şartnamesini yazar. Şartnameyi üç motor uygular: V8, SpiderMonkey ve JavaScriptCore. Motorlar tarayıcılara ve sunucu çalışma zamanlarına gömülür. En altta JavaScript, ECMAScript ile host ortamının API'lerinin birleşimi olarak gösterilir.</desc>
      <defs>
        <marker id="er-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="er-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="210" y="20" width="300" height="56" rx="6" />
      <text class="t-b" x="360" y="40">TC39</text>
      <text class="t-sm t-muted" x="360" y="60">Ecma International teknik komitesi</text>
      <path class="l-accent" d="M360 76 V104" marker-end="url(#er-ah-accent)" />
      <text class="t-xs t-muted t-start" x="372" y="90">yazar ve her yıl günceller</text>

      <rect class="n-accent" x="140" y="110" width="440" height="56" rx="6" />
      <text class="t-b t-on-accent" x="360" y="130">ECMA-262 · ECMAScript şartnamesi</text>
      <text class="t-sm t-on-accent" x="360" y="150">Sözdizimi, tipler, anlam kuralları, yerleşik nesneler</text>

      <path class="l" d="M360 166 V184" />
      <path class="l" d="M360 184 H125 V200" marker-end="url(#er-ah)" />
      <path class="l" d="M360 184 V200" marker-end="url(#er-ah)" />
      <path class="l" d="M360 184 H595 V200" marker-end="url(#er-ah)" />
      <text class="t-xs t-muted t-start" x="610" y="184">uygular</text>

      <rect class="n" x="20" y="206" width="210" height="58" rx="6" />
      <text class="t-b" x="125" y="226">V8</text>
      <text class="t-xs t-muted" x="125" y="246">Chrome · Edge · Node.js · Deno</text>

      <rect class="n" x="255" y="206" width="210" height="58" rx="6" />
      <text class="t-b" x="360" y="226">SpiderMonkey</text>
      <text class="t-xs t-muted" x="360" y="246">Firefox</text>

      <rect class="n" x="490" y="206" width="210" height="58" rx="6" />
      <text class="t-b" x="595" y="226">JavaScriptCore</text>
      <text class="t-xs t-muted" x="595" y="246">Safari · Bun</text>

      <path class="l" d="M125 264 V278 H595 V264" />
      <path class="l" d="M360 264 V278" />
      <path class="l" d="M185 278 V292" marker-end="url(#er-ah)" />
      <path class="l" d="M535 278 V292" marker-end="url(#er-ah)" />
      <text class="t-xs t-muted" x="360" y="290">host ortamlarına gömülür (embedded)</text>

      <rect class="n-info" x="20" y="298" width="330" height="58" rx="6" />
      <text class="t-b t-on-info" x="185" y="318">Tarayıcılar</text>
      <text class="t-sm t-on-info" x="185" y="338">Web API'leri: DOM, fetch, Storage, Canvas</text>

      <rect class="n-info" x="370" y="298" width="330" height="58" rx="6" />
      <text class="t-b t-on-info" x="535" y="318">Node.js, Deno, Bun</text>
      <text class="t-sm t-on-info" x="535" y="338">Sistem API'leri: fs, process, http, Buffer</text>

      <path class="l" d="M185 356 V382" marker-end="url(#er-ah)" />
      <path class="l" d="M535 356 V382" marker-end="url(#er-ah)" />

      <rect class="n-tip" x="20" y="388" width="680" height="50" rx="6" />
      <text class="t-b t-on-tip" x="360" y="405">JavaScript = ECMAScript + host ortamının API'leri</text>
      <text class="t-sm t-on-tip" x="360" y="425">Kodunuz hangi ortamda çalışıyorsa o ortamın API'lerine erişir</text>
    </svg>
  </DiagramFrame>
</template>
