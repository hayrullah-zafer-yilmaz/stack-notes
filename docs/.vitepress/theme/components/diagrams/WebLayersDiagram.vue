<template>
  <DiagramFrame caption="Web sayfasının üç katmanı: HTML yapıyı, CSS görünümü, JavaScript davranışı tanımlar. Tarayıcı üçünü birleştirerek etkileşimli sayfayı oluşturur.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="wl-title wl-desc">
      <title id="wl-title">HTML, CSS ve JavaScript katmanları</title>
      <desc id="wl-desc">Üç kart yan yana: HTML yapı ve içerik, CSS sunum ve görünüm, JavaScript davranış ve etkileşim. Üçü de aşağıdaki "tarayıcıdaki etkileşimli sayfa" kutusunda birleşir.</desc>
      <defs>
        <marker id="wl-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="wl-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="20" width="210" height="180" rx="6" />
      <text class="t-lg" x="125" y="50">HTML</text>
      <text class="t-sm t-muted" x="125" y="74">Yapı ve içerik</text>
      <rect class="n-plain" x="40" y="96" width="170" height="84" rx="6" />
      <text class="t-sm t-mono t-start" x="54" y="118">&lt;button id="btn"&gt;</text>
      <text class="t-sm t-mono t-start" x="70" y="138">Kaydet</text>
      <text class="t-sm t-mono t-start" x="54" y="158">&lt;/button&gt;</text>

      <rect class="n" x="255" y="20" width="210" height="180" rx="6" />
      <text class="t-lg" x="360" y="50">CSS</text>
      <text class="t-sm t-muted" x="360" y="74">Sunum ve görünüm</text>
      <rect class="n-plain" x="275" y="96" width="170" height="84" rx="6" />
      <text class="t-sm t-mono t-start" x="289" y="118">#btn {</text>
      <text class="t-sm t-mono t-start" x="305" y="138">color: navy;</text>
      <text class="t-sm t-mono t-start" x="289" y="158">}</text>

      <rect class="n-accent" x="490" y="20" width="210" height="180" rx="6" />
      <text class="t-lg t-on-accent" x="595" y="50">JavaScript</text>
      <text class="t-sm t-on-accent" x="595" y="74">Davranış ve etkileşim</text>
      <rect class="n-plain" x="510" y="96" width="170" height="84" rx="6" />
      <text class="t-sm t-mono t-start" x="518" y="118">btn.addEventListener(</text>
      <text class="t-sm t-mono t-start" x="534" y="138">'click', kaydet</text>
      <text class="t-sm t-mono t-start" x="518" y="158">)</text>

      <path class="l" d="M125 200 V245" marker-end="url(#wl-ah)" />
      <path class="l" d="M360 200 V245" marker-end="url(#wl-ah)" />
      <path class="l-accent" d="M595 200 V245" marker-end="url(#wl-ah-accent)" />

      <rect class="n-tip" x="20" y="252" width="680" height="58" rx="6" />
      <text class="t-b t-on-tip" x="360" y="273">Tarayıcıdaki etkileşimli sayfa</text>
      <text class="t-sm t-on-tip" x="360" y="294">Lacivert bir "Kaydet" düğmesi; tıklandığında kaydet fonksiyonu çalışır</text>
    </svg>
  </DiagramFrame>
</template>
