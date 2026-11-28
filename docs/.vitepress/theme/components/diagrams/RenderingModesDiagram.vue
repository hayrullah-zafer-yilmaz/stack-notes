<template>
  <DiagramFrame caption="Üç temel render stratejisi. Yeşil kutu, kullanıcının içeriği ilk kez gördüğü adımı gösterir. CSR'de içerik JavaScript indirilip çalıştıktan sonra görünür; SSR ve SSG'de HTML hazır geldiği için içerik daha erken görünür, etkileşim ise hydration ile eklenir.">
    <svg viewBox="0 0 720 384" role="img" aria-labelledby="rnd-title rnd-desc">
      <title id="rnd-title">CSR, SSR ve SSG akışlarının karşılaştırması</title>
      <desc id="rnd-desc">Üç sütun. CSR: sunucu boş HTML ve JS paketi gönderir, tarayıcı JS'i çalıştırır, JS veriyi çeker, JS DOM'u oluşturur ve içerik görünür. SSR: sunucu her istekte veriyi çeker ve tam HTML üretir, tarayıcı HTML'i hemen gösterir, JS hydration ile etkileşim ekler. SSG: HTML derleme sırasında üretilir, CDN'e konur, istekte anında gönderilir, gerekirse hydration yapılır.</desc>
      <defs>
        <marker id="rnd-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="20" width="220" height="48" rx="6" />
      <text class="t-b" x="130" y="37">CSR</text>
      <text class="t-xs t-muted" x="130" y="55">Client-Side Rendering</text>
      <rect class="n" x="20" y="84" width="220" height="52" rx="6" />
      <text class="t-sm" x="130" y="101">Sunucu neredeyse boş HTML</text>
      <text class="t-sm" x="130" y="119">ve JS paketi gönderir</text>
      <rect class="n" x="20" y="152" width="220" height="52" rx="6" />
      <text class="t-sm" x="130" y="169">Tarayıcı JS'i indirir,</text>
      <text class="t-sm" x="130" y="187">ayrıştırır ve çalıştırır</text>
      <rect class="n" x="20" y="220" width="220" height="52" rx="6" />
      <text class="t-sm" x="130" y="237">JS veriyi fetch ile</text>
      <text class="t-sm" x="130" y="255">API'den çeker</text>
      <rect class="n-tip" x="20" y="288" width="220" height="52" rx="6" />
      <text class="t-sm t-on-tip" x="130" y="305">JS DOM'u oluşturur;</text>
      <text class="t-sm t-on-tip" x="130" y="323">içerik ancak şimdi görünür</text>
      <path class="l" d="M130 136 V148" marker-end="url(#rnd-ah)" />
      <path class="l" d="M130 204 V216" marker-end="url(#rnd-ah)" />
      <path class="l" d="M130 272 V284" marker-end="url(#rnd-ah)" />
      <text class="t-sm t-b t-muted" x="130" y="364">İlk içerik: geç</text>

      <rect class="n-strong" x="250" y="20" width="220" height="48" rx="6" />
      <text class="t-b" x="360" y="37">SSR</text>
      <text class="t-xs t-muted" x="360" y="55">Server-Side Rendering</text>
      <rect class="n" x="250" y="84" width="220" height="52" rx="6" />
      <text class="t-sm" x="360" y="101">İstek gelir; sunucu</text>
      <text class="t-sm" x="360" y="119">veriyi her istekte çeker</text>
      <rect class="n" x="250" y="152" width="220" height="52" rx="6" />
      <text class="t-sm" x="360" y="169">Sunucu sayfanın tam</text>
      <text class="t-sm" x="360" y="187">HTML'ini üretir</text>
      <rect class="n-tip" x="250" y="220" width="220" height="52" rx="6" />
      <text class="t-sm t-on-tip" x="360" y="237">Tarayıcı HTML'i</text>
      <text class="t-sm t-on-tip" x="360" y="255">hemen gösterir</text>
      <rect class="n-accent" x="250" y="288" width="220" height="52" rx="6" />
      <text class="t-sm t-on-accent" x="360" y="305">JS yüklenir; hydration</text>
      <text class="t-sm t-on-accent" x="360" y="323">ile sayfa etkileşimli olur</text>
      <path class="l" d="M360 136 V148" marker-end="url(#rnd-ah)" />
      <path class="l" d="M360 204 V216" marker-end="url(#rnd-ah)" />
      <path class="l" d="M360 272 V284" marker-end="url(#rnd-ah)" />
      <text class="t-sm t-b t-muted" x="360" y="364">İlk içerik: erken</text>

      <rect class="n-strong" x="480" y="20" width="220" height="48" rx="6" />
      <text class="t-b" x="590" y="37">SSG</text>
      <text class="t-xs t-muted" x="590" y="55">Static Site Generation</text>
      <rect class="n" x="480" y="84" width="220" height="52" rx="6" />
      <text class="t-sm" x="590" y="101">HTML, derleme (build)</text>
      <text class="t-sm" x="590" y="119">sırasında bir kez üretilir</text>
      <rect class="n" x="480" y="152" width="220" height="52" rx="6" />
      <text class="t-sm" x="590" y="169">Hazır HTML dosyaları</text>
      <text class="t-sm" x="590" y="187">CDN'e yüklenir</text>
      <rect class="n-tip" x="480" y="220" width="220" height="52" rx="6" />
      <text class="t-sm t-on-tip" x="590" y="237">İstekte dosya anında</text>
      <text class="t-sm t-on-tip" x="590" y="255">gönderilir ve görünür</text>
      <rect class="n-accent" x="480" y="288" width="220" height="52" rx="6" />
      <text class="t-sm t-on-accent" x="590" y="305">Gerekirse JS ile</text>
      <text class="t-sm t-on-accent" x="590" y="323">hydration yapılır</text>
      <path class="l" d="M590 136 V148" marker-end="url(#rnd-ah)" />
      <path class="l" d="M590 204 V216" marker-end="url(#rnd-ah)" />
      <path class="l" d="M590 272 V284" marker-end="url(#rnd-ah)" />
      <text class="t-sm t-b t-muted" x="590" y="364">İlk içerik: en erken</text>
    </svg>
  </DiagramFrame>
</template>
