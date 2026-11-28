<template>
  <DiagramFrame caption="Kullanıcının mesajı aramaya gitmeden önce birkaç adımdan geçer: temizlenir, sohbet geçmişiyle birleştirilip kendi başına anlaşılır bir soruya çevrilir, dili ve biçimi düzeltilir. İsteğe bağlı dönüşümler (yeniden yazma, genişletme, alt sorulara bölme, çoklu sorgu, HyDE, yönlendirme) bir ya da birkaç arama sorgusu üretir. Orijinal mesaj ve geçmiş ise değişmeden cevap prompt'una gider.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r02e-title r02e-desc">
      <title id="r02e-title">Sorgu işleme adımları</title>
      <desc id="r02e-desc">Üst sırada soldan sağa: kullanıcı mesajı, birinci adım temizleme, ikinci adım geçmişi katma, üçüncü adım dil ve biçim, dördüncü adım isteğe bağlı dönüşümler. Dönüşümlerden aşağı doğru bir ok arama sorgularına iner. Kullanıcı mesajından aşağı inen kesik bir yol, cevap prompt'u kutusuna gider; orijinal mesajın üretime gittiğini gösterir.</desc>
      <defs>
        <marker id="r02e-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="60" width="96" height="60" rx="8" />
      <text class="t-sm t-b" x="58" y="82">Kullanıcı</text>
      <text class="t-sm t-b" x="58" y="100">mesajı</text>

      <path class="l" d="M106 90 H120" marker-end="url(#r02e-ah)" />

      <rect class="n-info" x="124" y="60" width="124" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="186" y="80">1. Temizle</text>
      <text class="t-xs t-on-info" x="186" y="98">Unicode, boşluk,</text>
      <text class="t-xs t-on-info" x="186" y="112">görünmez karakter</text>

      <path class="l" d="M248 90 H262" marker-end="url(#r02e-ah)" />

      <rect class="n-info" x="266" y="60" width="124" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="328" y="80">2. Geçmişi kat</text>
      <text class="t-xs t-on-info" x="328" y="98">kendi başına</text>
      <text class="t-xs t-on-info" x="328" y="112">anlaşılır soru</text>

      <path class="l" d="M390 90 H404" marker-end="url(#r02e-ah)" />

      <rect class="n-info" x="408" y="60" width="124" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="470" y="80">3. Dil ve biçim</text>
      <text class="t-xs t-on-info" x="470" y="98">dil, yazım hatası,</text>
      <text class="t-xs t-on-info" x="470" y="112">uzunluk</text>

      <path class="l" d="M532 90 H546" marker-end="url(#r02e-ah)" />

      <rect class="n-ghost" x="550" y="60" width="160" height="60" rx="8" />
      <text class="t-sm t-b" x="630" y="80">4. Dönüşümler</text>
      <text class="t-xs t-muted" x="630" y="98">isteğe bağlı,</text>
      <text class="t-xs t-muted" x="630" y="112">17.53 – 17.58</text>

      <path class="l" d="M630 120 V166" marker-end="url(#r02e-ah)" />

      <rect class="n-tip" x="560" y="170" width="150" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="635" y="188">Arama sorgusu</text>
      <text class="t-xs t-on-tip" x="635" y="206">bir ya da birkaç</text>

      <path class="l l-dash" d="M58 120 V215 H276" marker-end="url(#r02e-ah)" />
      <text class="t-xs t-muted" x="166" y="204">orijinal mesaj</text>

      <rect class="n-accent" x="280" y="190" width="170" height="50" rx="8" />
      <text class="t-sm t-b t-on-accent" x="365" y="208">Cevap prompt'u</text>
      <text class="t-xs t-on-accent" x="365" y="226">orijinal mesaj ve geçmiş</text>
    </svg>
  </DiagramFrame>
</template>
