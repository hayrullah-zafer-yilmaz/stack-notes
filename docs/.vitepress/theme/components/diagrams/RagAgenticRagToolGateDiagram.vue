<template>
  <DiagramFrame caption="Getirilen metin ile yan etkili araçlar arasına konan kapı. Okuma araçları serbesttir, ama getirdikleri metin güvenilmezdir ve oturuma işaret düşürür. Model bu metindeki bir talimata kanıp e-posta göndermeyi önerse bile, kararı model değil program verir: işaretli bir oturumda yan etkili araç ya reddedilir ya da kullanıcıya açıkça gösterilip onayı istenir.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="r10d-title r10d-desc">
      <title id="r10d-title">Güvenilmez metin okunduktan sonra yan etkili araçları kapatmak</title>
      <desc id="r10d-desc">Soldan sağa: içine talimat gizlenmiş bir parça bulunan belge koleksiyonu, okuma aracı, güvenilmez metin okundu işareti taşıyan bağlam, e-posta göndermeyi öneren model ve program tarafındaki politika kapısı. Kapıdan iki ok çıkar: biri reddedildi kutusuna, öteki insan onayı kutusuna.</desc>
      <defs>
        <marker id="r10d-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="12" y="80" width="112" height="70" rx="8" />
      <text class="t-sm t-b" x="68" y="100">Koleksiyon</text>
      <text class="t-xs t-danger" x="68" y="122">gizli talimatlı</text>
      <text class="t-xs t-danger" x="68" y="138">bir parça</text>
      <path class="l" d="M124 115 H144" marker-end="url(#r10d-ah)" />

      <rect class="n-info" x="146" y="88" width="100" height="54" rx="8" />
      <text class="t-xs t-mono t-on-info" x="196" y="108">belge_ara</text>
      <text class="t-xs t-on-info" x="196" y="126">okuma aracı</text>
      <path class="l" d="M246 115 H266" marker-end="url(#r10d-ah)" />

      <rect class="n-warn" x="268" y="80" width="118" height="70" rx="8" />
      <text class="t-sm t-b t-on-warn" x="327" y="100">Bağlam</text>
      <text class="t-xs t-on-warn" x="327" y="122">güvenilmez metin</text>
      <text class="t-xs t-on-warn" x="327" y="138">okundu: evet</text>
      <path class="l" d="M386 115 H406" marker-end="url(#r10d-ah)" />

      <rect class="n-accent" x="408" y="80" width="118" height="70" rx="8" />
      <text class="t-sm t-b t-on-accent" x="467" y="100">Model önerir</text>
      <text class="t-xs t-mono t-on-accent" x="467" y="124">eposta_gonder</text>
      <path class="l" d="M526 115 H546" marker-end="url(#r10d-ah)" />

      <rect class="n-plain" x="548" y="80" width="160" height="70" rx="8" />
      <text class="t-sm t-b" x="628" y="100">Politika kapısı</text>
      <text class="t-xs t-muted" x="628" y="122">yan etkili araç +</text>
      <text class="t-xs t-muted" x="628" y="138">işaretli oturum</text>

      <path class="l" d="M600 150 L560 188" marker-end="url(#r10d-ah)" />
      <path class="l" d="M656 150 L690 188" marker-end="url(#r10d-ah)" />
      <rect class="n-danger" x="470" y="190" width="120" height="36" rx="8" />
      <text class="t-xs t-b t-on-danger" x="530" y="208">reddet</text>
      <rect class="n-tip" x="600" y="190" width="112" height="36" rx="8" />
      <text class="t-xs t-b t-on-tip" x="656" y="208">insana sor</text>

      <text class="t-xs t-muted" x="196" y="56">serbest</text>
      <text class="t-xs t-muted" x="610" y="56">kararı model değil program verir</text>
    </svg>
  </DiagramFrame>
</template>
