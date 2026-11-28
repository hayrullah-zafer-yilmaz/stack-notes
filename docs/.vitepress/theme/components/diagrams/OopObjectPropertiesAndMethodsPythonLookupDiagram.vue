<template>
  <DiagramFrame caption="Python k.kunye ifadesinde adı önce nesnenin sözlüğünde, bulamazsa sınıfın sözlüğünde arar. Üstteki durumda kunye sınıfta bulunur; sınıftaki fonksiyon, nesneye bağlanarak bağlı metot nesnesine dönüşür. Alttaki durumda nesneye aynı adla bir metin yazılmıştır; arama ilk adımda biter, sınıfa hiç bakılmaz ve metni çağırmak TypeError verir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c402b-title c402b-desc">
      <title id="c402b-title">Python'da k.kunye aramasının iki adımı ve gölgeleme</title>
      <desc id="c402b-desc">Üst sırada k.kunye ifadesinden bir ok k.__dict__ kutusuna gider; orada yalnızca ad vardır, kunye yoktur. Arama Kitap.__dict__ kutusuna geçer ve kunye fonksiyonunu bulur. Son kutu, __self__ değeri k, __func__ değeri kunye olan bağlı metottur. Alt sırada k.kunye'ye bir metin atandıktan sonraki durum var: k.kunye() ifadesinden gelen ok k.__dict__ içinde kunye anahtarını bulur, kesikli çizgili Kitap.__dict__ kutusu atlanır ve ok TypeError kutusuna gider.</desc>
      <defs>
        <marker id="c402b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c402b-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c402b-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="241" y="16">1. nesnenin sözlüğü</text>
      <text class="t-xs t-muted" x="441" y="16">2. sınıfın sözlüğü</text>
      <text class="t-xs t-muted" x="630" y="16">sonuç</text>

      <rect class="n" x="16" y="56" width="110" height="50" rx="8" />
      <text class="t-sm t-mono t-b" x="71" y="81">k.kunye</text>

      <rect class="n" x="156" y="36" width="170" height="90" rx="8" />
      <text class="t-sm t-mono t-b" x="241" y="56">k.__dict__</text>
      <text class="t-xs t-mono" x="241" y="80">'ad': 'Nutuk'</text>
      <text class="t-xs t-muted" x="241" y="104">kunye yok</text>

      <rect class="n-strong" x="356" y="36" width="170" height="90" rx="8" />
      <text class="t-sm t-mono t-b" x="441" y="56">Kitap.__dict__</text>
      <text class="t-xs t-mono" x="441" y="80">'__init__': fonksiyon</text>
      <text class="t-xs t-mono t-b" x="441" y="100">'kunye': fonksiyon</text>

      <rect class="n-tip" x="556" y="36" width="148" height="90" rx="8" />
      <text class="t-sm t-b t-on-tip" x="630" y="56">bağlı metot</text>
      <text class="t-xs t-mono t-on-tip" x="630" y="80">__self__ = k</text>
      <text class="t-xs t-mono t-on-tip" x="630" y="100">__func__ = kunye</text>

      <path class="l" d="M126 81 H154" marker-end="url(#c402b-ah)" />
      <path class="l" d="M326 81 H354" marker-end="url(#c402b-ah)" />
      <path class="l-tip" d="M526 81 H554" marker-end="url(#c402b-aht)" />

      <text class="t-xs t-mono t-muted" x="360" y="150">k.kunye = "Atatürk'ün ..." atamasından sonra</text>

      <rect class="n" x="16" y="196" width="110" height="50" rx="8" />
      <text class="t-sm t-mono t-b" x="71" y="221">k.kunye()</text>

      <rect class="n-danger" x="156" y="170" width="170" height="90" rx="8" />
      <text class="t-sm t-mono t-b t-on-danger" x="241" y="190">k.__dict__</text>
      <text class="t-xs t-mono t-on-danger" x="241" y="214">'ad': 'Nutuk'</text>
      <text class="t-xs t-mono t-b t-on-danger" x="241" y="234">'kunye': '...'</text>

      <rect class="n-ghost" x="356" y="170" width="170" height="44" rx="8" />
      <text class="t-xs t-mono t-muted" x="441" y="186">Kitap.__dict__</text>
      <text class="t-xs t-muted" x="441" y="202">bakılmaz</text>

      <rect class="n-danger" x="556" y="170" width="148" height="90" rx="8" />
      <text class="t-sm t-b t-on-danger" x="630" y="196">bir str</text>
      <text class="t-xs t-on-danger" x="630" y="218">çağrılamaz</text>
      <text class="t-xs t-mono t-on-danger" x="630" y="240">TypeError</text>

      <path class="l" d="M126 221 H154" marker-end="url(#c402b-ah)" />
      <path class="l-danger" d="M326 244 H554" marker-end="url(#c402b-ahd)" />
      <text class="t-xs t-danger" x="441" y="230">bulundu, arama durur</text>

      <text class="t-xs t-muted" x="360" y="286">Veri ve metot aynı ad alanındadır: nesnedeki ad, sınıftaki metodu gizler.</text>
    </svg>
  </DiagramFrame>
</template>
