<template>
  <DiagramFrame caption="Tek bir yapay nöron (algılayıcı). Her girdi kendi ağırlığıyla çarpılır, çarpımlar sapma terimiyle birlikte toplanır. Toplam sıfırdan büyükse çıktı 1, değilse 0 olur. Şekildeki ağırlıklar, sayfadaki örnekte VE işlemini öğrenen algılayıcının bulduğu değerlerdir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="yzb6-title yzb6-desc">
      <title id="yzb6-title">Bir algılayıcının yapısı</title>
      <desc id="yzb6-desc">Solda iki girdi düğümü, x1 ve x2. x1'den toplama düğümüne giden bağlantının ağırlığı 2, x2'ninki 1'dir. Yukarıdan sapma terimi b eşittir eksi 2 toplama düğümüne girer. Toplama düğümünden basamak fonksiyonu kutusuna, oradan çıktı düğümü y'ye ok gider. Basamak fonksiyonu toplam sıfırdan büyükse 1, değilse 0 verir.</desc>
      <defs>
        <marker id="yzb6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzb6-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="70" y="30">girdiler</text>
      <circle class="n-info" cx="70" cy="80" r="28" />
      <text class="t-b t-on-info" x="70" y="80">x₁</text>
      <circle class="n-info" cx="70" cy="200" r="28" />
      <text class="t-b t-on-info" x="70" y="200">x₂</text>

      <path class="l-accent" d="M98 88 L297 132" marker-end="url(#yzb6-ah-accent)" />
      <path class="l-accent" d="M98 192 L297 152" marker-end="url(#yzb6-ah-accent)" />
      <rect class="n-plain" x="160" y="82" width="70" height="26" rx="4" />
      <text class="t-sm t-b" x="195" y="95">w₁ = 2</text>
      <rect class="n-plain" x="160" y="160" width="70" height="26" rx="4" />
      <text class="t-sm t-b" x="195" y="173">w₂ = 1</text>

      <rect class="n-warn" x="265" y="20" width="110" height="40" rx="6" />
      <text class="t-sm t-b t-on-warn" x="320" y="40">sapma b = −2</text>
      <path class="l" d="M320 60 V96" marker-end="url(#yzb6-ah)" />

      <circle class="n-accent" cx="320" cy="142" r="40" />
      <text class="t-lg t-on-accent" x="320" y="134">Σ</text>
      <text class="t-xs t-on-accent" x="320" y="156">toplam</text>

      <path class="l" d="M360 142 H416" marker-end="url(#yzb6-ah)" />

      <rect class="n-strong" x="420" y="102" width="150" height="80" rx="6" />
      <text class="t-b" x="495" y="124">Basamak</text>
      <text class="t-xs t-muted" x="495" y="146">toplam &gt; 0 ise 1</text>
      <text class="t-xs t-muted" x="495" y="164">değilse 0</text>

      <path class="l" d="M570 142 H608" marker-end="url(#yzb6-ah)" />
      <circle class="n-tip" cx="640" cy="142" r="28" />
      <text class="t-b t-on-tip" x="640" y="142">y</text>
      <text class="t-xs t-muted" x="640" y="190">çıktı</text>

      <rect class="n-ghost" x="20" y="240" width="680" height="36" rx="6" />
      <text class="t-sm" x="360" y="258">Örnek: x₁ = 1, x₂ = 1 → 2·1 + 1·1 − 2 = 1 &gt; 0 → y = 1</text>
    </svg>
  </DiagramFrame>
</template>
