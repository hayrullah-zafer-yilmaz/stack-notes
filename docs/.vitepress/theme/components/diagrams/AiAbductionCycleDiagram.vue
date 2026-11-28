<template>
  <DiagramFrame caption="Teşhis döngüsü: abdüksiyon bir açıklama önerir, tümdengelim o açıklama doğruysa neyin görülmesi gerektiğini çıkarır, yeni bir gözlem bu öngörüyü sınar. Sıralama güncellenir ve döngü, yeterince güçlü bir açıklama kalana kadar sürer.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="yzd10-title yzd10-desc">
      <title id="yzd10-title">Abdüksiyon döngüsü</title>
      <desc id="yzd10-desc">Üst sırada soldan sağa: gözlem, açıklama öner (abdüksiyon) ve öngörü çıkar (tümdengelim). Sağ alttaki sına adımına, oradan güncelle adımına geçilir. Güncelle adımından bir ok yukarı, açıklama öner adımına döner; bir ok da sola, açıklamanın kabul edildiği kutuya gider.</desc>
      <defs>
        <marker id="yzd10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzd10-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="30" y="30" width="190" height="64" rx="6" />
      <text class="t-b" x="125" y="48">1. Gözlem</text>
      <text class="t-xs t-muted" x="125" y="66">beklenmeyen bir şey</text>
      <text class="t-xs" x="125" y="82">araba çalışmıyor</text>

      <rect class="n-tip" x="265" y="30" width="190" height="64" rx="6" />
      <text class="t-b t-on-tip" x="360" y="48">2. Açıklama öner</text>
      <text class="t-xs t-on-tip" x="360" y="66">abdüksiyon</text>
      <text class="t-xs t-on-tip" x="360" y="82">akü bitmiş olabilir</text>

      <rect class="n-accent" x="500" y="30" width="190" height="64" rx="6" />
      <text class="t-b t-on-accent" x="595" y="48">3. Öngörü çıkar</text>
      <text class="t-xs t-on-accent" x="595" y="66">tümdengelim</text>
      <text class="t-xs t-on-accent" x="595" y="82">akü bitikse farlar yanmaz</text>

      <rect class="n-info" x="500" y="190" width="190" height="64" rx="6" />
      <text class="t-b t-on-info" x="595" y="208">4. Sına</text>
      <text class="t-xs t-on-info" x="595" y="226">yeni gözlem</text>
      <text class="t-xs t-on-info" x="595" y="242">farları yakmayı dene</text>

      <rect class="n" x="265" y="190" width="190" height="64" rx="6" />
      <text class="t-b" x="360" y="208">5. Güncelle</text>
      <text class="t-xs t-muted" x="360" y="226">sıralamayı yenile</text>
      <text class="t-xs" x="360" y="242">uymayan aday elenir</text>

      <rect class="n-strong" x="30" y="190" width="190" height="64" rx="6" />
      <text class="t-b" x="125" y="208">Açıklama kabul</text>
      <text class="t-xs t-muted" x="125" y="226">yeterince güçlüyse</text>
      <text class="t-xs" x="125" y="242">aküyü değiştir</text>

      <path class="l" d="M220 62 H261" marker-end="url(#yzd10-ah)" />
      <path class="l" d="M455 62 H496" marker-end="url(#yzd10-ah)" />
      <path class="l" d="M595 94 V186" marker-end="url(#yzd10-ah)" />
      <path class="l" d="M500 222 H459" marker-end="url(#yzd10-ah)" />
      <path class="l" d="M265 222 H224" marker-end="url(#yzd10-ah)" />
      <path class="l-accent l-dash" d="M360 190 V98" marker-end="url(#yzd10-ah-accent)" />
      <text class="t-xs t-accent t-end" x="350" y="142">yeni gözlemle tekrarla</text>
    </svg>
  </DiagramFrame>
</template>
