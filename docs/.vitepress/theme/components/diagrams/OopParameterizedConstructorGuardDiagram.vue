<template>
  <DiagramFrame caption="Rezervasyon yapıcısındaki koruma ifadeleri sırayla çalışır. Bir kural çiğnendiği anda yapıcı istisna fırlatır ve new hiçbir nesne döndürmez; alanlar ancak bütün denetimler geçilince atanır.">
    <svg viewBox="0 0 720 420" role="img" aria-labelledby="c502a-title c502a-desc">
      <title id="c502a-title">Koruma ifadeleriyle kurulan bir nesne</title>
      <desc id="c502a-desc">Yukarıda new Rezervasyon çağrısı. Altında dört denetim kutusu alt alta: otel null mı, misafir boş mu, kisiSayisi sıfır ya da negatif mi, geceSayisi 1 ile 30 arasında mı. Her denetimden sağa bir ok çıkar ve fırlatılan istisnayı gösterir: ArgumentNullException, ArgumentException, iki kez ArgumentOutOfRangeException. Dört denetim de geçilirse akış aşağıda alanların atanmasına ve geçerli bir nesnenin dönmesine ulaşır.</desc>
      <defs>
        <marker id="c502a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c502a-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="40" y="12" width="360" height="34" rx="6" />
      <text class="t-xs t-mono" x="220" y="29">new Rezervasyon(otel, misafir, 2, 45)</text>

      <text class="t-xs t-b t-muted t-start" x="40" y="68">koruma ifadeleri (sırayla)</text>
      <text class="t-xs t-b t-muted t-start" x="470" y="68">kural çiğnenirse</text>

      <rect class="n" x="40" y="80" width="360" height="34" rx="6" />
      <text class="t-xs t-mono" x="220" y="97">ThrowIfNull(otel)</text>
      <rect class="n" x="40" y="134" width="360" height="34" rx="6" />
      <text class="t-xs t-mono" x="220" y="151">ThrowIfNullOrWhiteSpace(misafir)</text>
      <rect class="n" x="40" y="188" width="360" height="34" rx="6" />
      <text class="t-xs t-mono" x="220" y="205">ThrowIfNegativeOrZero(kisiSayisi)</text>
      <rect class="n" x="40" y="242" width="360" height="34" rx="6" />
      <text class="t-xs t-mono" x="220" y="259">geceSayisi: 1 ile 30 arası</text>

      <path class="l" d="M220 46 L220 76" marker-end="url(#c502a-ah)" />
      <path class="l" d="M220 114 L220 130" marker-end="url(#c502a-ah)" />
      <path class="l" d="M220 168 L220 184" marker-end="url(#c502a-ah)" />
      <path class="l" d="M220 222 L220 238" marker-end="url(#c502a-ah)" />
      <path class="l" d="M220 276 L220 300" marker-end="url(#c502a-ah)" />

      <rect class="n-danger" x="470" y="80" width="240" height="34" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="590" y="97">ArgumentNullException</text>
      <rect class="n-danger" x="470" y="134" width="240" height="34" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="590" y="151">ArgumentException</text>
      <rect class="n-danger" x="470" y="188" width="240" height="34" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="590" y="205">ArgumentOutOfRangeException</text>
      <rect class="n-danger" x="470" y="242" width="240" height="34" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="590" y="259">ArgumentOutOfRangeException</text>

      <path class="l-danger" d="M400 97 L466 97" marker-end="url(#c502a-ahd)" />
      <path class="l-danger" d="M400 151 L466 151" marker-end="url(#c502a-ahd)" />
      <path class="l-danger" d="M400 205 L466 205" marker-end="url(#c502a-ahd)" />
      <path class="l-danger" d="M400 259 L466 259" marker-end="url(#c502a-ahd)" />

      <rect class="n-plain" x="40" y="304" width="360" height="34" rx="6" />
      <text class="t-xs" x="220" y="321">alanlar atanır</text>
      <path class="l" d="M220 338 L220 360" marker-end="url(#c502a-ah)" />
      <rect class="n-tip" x="40" y="364" width="360" height="40" rx="8" />
      <text class="t-sm t-b t-on-tip" x="220" y="384">geçerli bir nesne döner</text>

      <rect class="n-ghost" x="470" y="304" width="240" height="100" rx="8" />
      <text class="t-xs t-b" x="590" y="330">istisna fırlarsa</text>
      <text class="t-xs" x="590" y="352">new referans döndürmez;</text>
      <text class="t-xs" x="590" y="370">çağıranın elinde geçersiz</text>
      <text class="t-xs" x="590" y="388">bir nesne olmaz</text>
    </svg>
  </DiagramFrame>
</template>
