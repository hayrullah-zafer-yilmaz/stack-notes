<template>
  <DiagramFrame caption="Sözcük torbası, cümledeki sözcükleri sırasını unutarak bir torbaya döker ve yalnızca kaç kez geçtiklerini sayar. “önce ödeme sonra kargo” ile “önce kargo sonra ödeme” aynı torbaya, dolayısıyla aynı sayım vektörüne dönüşür.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="vca5-title vca5-desc">
      <title id="vca5-title">Sözcük torbası ve sayım vektörü</title>
      <desc id="vca5-desc">Solda iki cümle: önce ödeme sonra kargo ve önce kargo sonra ödeme. İkisinden de okla ortadaki torba kutusuna gidilir; torbada önce, ödeme, sonra, kargo sözcükleri karışık durur. Torbadan sağdaki tabloya ok gider. Tablonun başlık satırında yedi sözcük, altındaki satırda sayılar vardır: geldi 0, geç 0, kargo 1, sonra 1, çok 0, ödeme 1, önce 1.</desc>
      <defs>
        <marker id="vca5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="16" y="40" width="190" height="40" rx="6" />
      <text class="t-sm" x="111" y="60">önce ödeme sonra kargo</text>
      <rect class="n" x="16" y="110" width="190" height="40" rx="6" />
      <text class="t-sm" x="111" y="130">önce kargo sonra ödeme</text>

      <path class="l" d="M206 60 H226 V88 H242" marker-end="url(#vca5-ah)" />
      <path class="l" d="M206 130 H226 V102 H242" marker-end="url(#vca5-ah)" />

      <rect class="n-warn" x="246" y="40" width="130" height="110" rx="16" />
      <text class="t-xs t-b t-on-warn" x="311" y="56">torba</text>
      <text class="t-sm t-on-warn" x="286" y="80">sonra</text>
      <text class="t-sm t-on-warn" x="340" y="96">önce</text>
      <text class="t-sm t-on-warn" x="290" y="116">kargo</text>
      <text class="t-sm t-on-warn" x="338" y="134">ödeme</text>

      <path class="l" d="M376 95 H394" marker-end="url(#vca5-ah)" />

      <rect class="n-strong" x="398" y="56" width="44" height="30" />
      <text class="t-xs t-b" x="420" y="71">geldi</text>
      <rect class="n-strong" x="442" y="56" width="44" height="30" />
      <text class="t-xs t-b" x="464" y="71">geç</text>
      <rect class="n-strong" x="486" y="56" width="44" height="30" />
      <text class="t-xs t-b" x="508" y="71">kargo</text>
      <rect class="n-strong" x="530" y="56" width="44" height="30" />
      <text class="t-xs t-b" x="552" y="71">sonra</text>
      <rect class="n-strong" x="574" y="56" width="44" height="30" />
      <text class="t-xs t-b" x="596" y="71">çok</text>
      <rect class="n-strong" x="618" y="56" width="44" height="30" />
      <text class="t-xs t-b" x="640" y="71">ödeme</text>
      <rect class="n-strong" x="662" y="56" width="44" height="30" />
      <text class="t-xs t-b" x="684" y="71">önce</text>

      <rect class="n" x="398" y="86" width="44" height="34" />
      <text class="t-mono" x="420" y="103">0</text>
      <rect class="n" x="442" y="86" width="44" height="34" />
      <text class="t-mono" x="464" y="103">0</text>
      <rect class="n-info" x="486" y="86" width="44" height="34" />
      <text class="t-mono t-on-info" x="508" y="103">1</text>
      <rect class="n-info" x="530" y="86" width="44" height="34" />
      <text class="t-mono t-on-info" x="552" y="103">1</text>
      <rect class="n" x="574" y="86" width="44" height="34" />
      <text class="t-mono" x="596" y="103">0</text>
      <rect class="n-info" x="618" y="86" width="44" height="34" />
      <text class="t-mono t-on-info" x="640" y="103">1</text>
      <rect class="n-info" x="662" y="86" width="44" height="34" />
      <text class="t-mono t-on-info" x="684" y="103">1</text>
      <text class="t-xs t-muted" x="552" y="138">iki cümle için de aynı sayım vektörü</text>

      <rect class="n-danger" x="140" y="186" width="440" height="52" rx="6" />
      <text class="t-sm t-b t-on-danger" x="360" y="204">Sıra kaybolur</text>
      <text class="t-xs t-on-danger" x="360" y="224">anlamı farklı iki cümle aynı vektörü alır; vektörden sıra geri kurulamaz</text>
    </svg>
  </DiagramFrame>
</template>
