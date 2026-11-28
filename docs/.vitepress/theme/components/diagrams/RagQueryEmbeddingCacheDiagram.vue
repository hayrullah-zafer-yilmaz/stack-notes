<template>
  <DiagramFrame caption="Sorgu vektörü önbelleği. Soru önce temizlenir, sonra model adı, sürüm, kalıp ve metinden bir özet anahtar üretilir. Anahtar önbellekte varsa model hiç çağrılmaz. Anahtar ham metin yerine özet olduğu için önbellek sorunun kendisini düz metin olarak saklamaz; kalıbın ya da modelin değişmesi de kendiliğinden yeni bir anahtar demektir.">
    <svg viewBox="0 0 720 220" role="img" aria-labelledby="r02j-title r02j-desc">
      <title id="r02j-title">Sorgu vektörü için önbellek akışı</title>
      <desc id="r02j-desc">Soldan sağa: soru, temizle, anahtar üret ve önbellekte var mı kararı. Evet ise sağ üstteki vektörü döndür kutusuna gidilir. Hayır ise sağ alttaki modeli çağır ve önbelleğe yaz kutusuna gidilir; oradan yukarı bir ok vektörü döndür kutusuna çıkar.</desc>
      <defs>
        <marker id="r02j-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="80" width="90" height="50" rx="8" />
      <text class="t-sm t-b" x="55" y="105">Soru</text>
      <path class="l" d="M100 105 H116" marker-end="url(#r02j-ah)" />

      <rect class="n-info" x="120" y="80" width="110" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="175" y="98">Temizle</text>
      <text class="t-xs t-on-info" x="175" y="116">NFC, boşluk</text>
      <path class="l" d="M230 105 H246" marker-end="url(#r02j-ah)" />

      <rect class="n-info" x="250" y="72" width="170" height="66" rx="8" />
      <text class="t-sm t-b t-on-info" x="335" y="90">Anahtar üret</text>
      <text class="t-xs t-mono t-on-info" x="335" y="108">özet(model, sürüm,</text>
      <text class="t-xs t-mono t-on-info" x="335" y="124">kalıp, metin)</text>
      <path class="l" d="M420 105 H436" marker-end="url(#r02j-ah)" />

      <rect class="n-warn" x="440" y="80" width="130" height="50" rx="8" />
      <text class="t-sm t-b t-on-warn" x="505" y="105">Önbellekte var mı?</text>

      <path class="l" d="M570 92 L596 50" marker-end="url(#r02j-ah)" />
      <text class="t-xs t-b t-tip" x="560" y="66">evet</text>
      <rect class="n-tip" x="600" y="20" width="110" height="44" rx="8" />
      <text class="t-sm t-b t-on-tip" x="655" y="42">Vektörü döndür</text>

      <path class="l" d="M570 118 L596 160" marker-end="url(#r02j-ah)" />
      <text class="t-xs t-b t-warn" x="560" y="146">hayır</text>
      <rect class="n-accent" x="600" y="140" width="110" height="56" rx="8" />
      <text class="t-sm t-b t-on-accent" x="655" y="160">Modeli çağır</text>
      <text class="t-xs t-on-accent" x="655" y="178">önbelleğe yaz</text>

      <path class="l" d="M655 140 V68" marker-end="url(#r02j-ah)" />

      <text class="t-xs t-muted" x="300" y="172">isabet: yalnızca temizleme ve özet, model çağrılmaz</text>
      <text class="t-xs t-muted" x="300" y="190">ıska: bir model çağrısı ve ağ gecikmesi</text>
    </svg>
  </DiagramFrame>
</template>
