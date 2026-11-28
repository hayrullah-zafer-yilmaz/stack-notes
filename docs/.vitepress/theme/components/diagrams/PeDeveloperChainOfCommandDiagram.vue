<template>
  <DiagramFrame caption="OpenAI Model Spec'teki (29 Ekim 2026 sürümü) yetki sırası. Üstteki düzey alttakini geçersiz kılabilir, alttaki üsttekini kılamaz. Aynı düzeyde daha yeni talimat eskisinin yerine geçer. Asistan mesajları, araç çıktıları, alıntılanan metinler ve dosyalar ise varsayılan olarak hiçbir yetki taşımaz: içlerindeki talimatlar bilgi olarak okunur.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="pea9-title pea9-desc">
      <title id="pea9-title">Talimatların yetki sırası</title>
      <desc id="pea9-desc">Yukarıdan aşağıya beş basamak: kök (Model Spec), sistem (OpenAI), geliştirici, kullanıcı, yönerge. Solda aşağı doğru azalan yetki oku. Sağda ayrı, kesikli bir kutu: yetkisiz içerik; asistan ve araç mesajları, alıntılar, dosyalar, web sayfaları.</desc>
      <defs>
        <marker id="pea9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l" d="M40 30 V262" marker-end="url(#pea9-ah)" />
      <text class="t-xs t-muted t-start" x="20" y="282">daha az yetki</text>
      <text class="t-xs t-muted t-start" x="20" y="16">daha çok yetki</text>

      <rect class="n-strong" x="70" y="30" width="360" height="40" rx="4" />
      <text class="t-sm t-b t-start" x="86" y="50">Kök</text>
      <text class="t-xs t-end" x="414" y="50">Model Spec'in temel kuralları</text>

      <rect class="n-strong" x="90" y="78" width="340" height="40" rx="4" />
      <text class="t-sm t-b t-start" x="106" y="98">Sistem</text>
      <text class="t-xs t-end" x="414" y="98">OpenAI'nin sistem mesajları</text>

      <rect class="n-info" x="110" y="126" width="320" height="40" rx="4" />
      <text class="t-sm t-b t-start t-on-info" x="126" y="146">Geliştirici</text>
      <text class="t-xs t-end t-on-info" x="414" y="146">developer mesajları: sizin kurallarınız</text>

      <rect class="n-accent" x="130" y="174" width="300" height="40" rx="4" />
      <text class="t-sm t-b t-start t-on-accent" x="146" y="194">Kullanıcı</text>
      <text class="t-xs t-end t-on-accent" x="414" y="194">user mesajları</text>

      <rect class="n" x="150" y="222" width="280" height="40" rx="4" />
      <text class="t-sm t-b t-start" x="166" y="242">Yönerge</text>
      <text class="t-xs t-end" x="414" y="242">bağlama göre esneyen varsayılanlar</text>

      <rect class="n-ghost" x="470" y="78" width="230" height="184" rx="6" />
      <text class="t-sm t-b" x="585" y="102">Yetkisi yok</text>
      <text class="t-xs t-muted" x="585" y="122">(varsayılan olarak)</text>
      <text class="t-xs" x="585" y="150">asistan mesajları</text>
      <text class="t-xs" x="585" y="170">araç çıktıları</text>
      <text class="t-xs" x="585" y="190">alıntılanan metinler</text>
      <text class="t-xs" x="585" y="210">dosyalar, görüntüler</text>
      <text class="t-xs" x="585" y="230">web sayfaları</text>
      <text class="t-xs t-muted" x="585" y="250">içindeki talimat = bilgi</text>
    </svg>
  </DiagramFrame>
</template>
