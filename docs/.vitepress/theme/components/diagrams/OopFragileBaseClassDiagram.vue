<template>
  <DiagramFrame caption="Kırılgan taban sınıf sorunu. Solda taban sınıfın ilk hali: HepsiniEkle ürünleri listeye doğrudan ekler ve sayaç doğru çıkar. Sağda yalnızca taban sınıfın içi değişti: HepsiniEkle artık her ürün için Ekle metodunu çağırıyor. Ekle sanal olduğu için çağrı alt sınıfın Ekle metoduna döner ve her ürün ikinci kez sayılır. Alt sınıfın koduna hiç dokunulmadı.">
    <svg viewBox="0 0 720 380" role="img" aria-labelledby="opc1-title opc1-desc">
      <title id="opc1-title">Taban sınıftaki bir değişikliğin alt sınıfı bozması</title>
      <desc id="opc1-desc">İki sütun var. Sol sütun Sepet sürüm 1: SayacliSepet.HepsiniEkle sayacı 3 artırır, Sepet.HepsiniEkle AddRange ile ürünleri ekler, sonuç sayaç 3. Sağ sütun Sepet sürüm 2: SayacliSepet.HepsiniEkle sayacı 3 artırır, Sepet.HepsiniEkle her ürün için Ekle çağırır, çağrı sanal olduğu için SayacliSepet.Ekle metoduna gider ve sayacı üç kez daha artırır, sonuç sayaç 6.</desc>
      <defs>
        <marker id="opc1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opc1-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="180" y="22">Sepet, sürüm 1</text>
      <text class="t-b" x="540" y="22">Sepet, sürüm 2</text>
      <path class="l-thin l-dash" d="M360 10 V370" />

      <rect class="n-accent" x="40" y="44" width="280" height="52" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="180" y="62">SayacliSepet.HepsiniEkle</text>
      <text class="t-xs t-on-accent" x="180" y="82">sayaç += 3, sonra base.HepsiniEkle</text>

      <path class="l" d="M180 96 V122" marker-end="url(#opc1-ah)" />

      <rect class="n" x="40" y="126" width="280" height="52" rx="6" />
      <text class="t-sm t-mono" x="180" y="144">Sepet.HepsiniEkle</text>
      <text class="t-xs t-mono t-muted" x="180" y="164">urunler.AddRange(...)</text>

      <path class="l" d="M180 178 V300" marker-end="url(#opc1-ah)" />

      <rect class="n-tip" x="40" y="304" width="280" height="56" rx="6" />
      <text class="t-b t-on-tip" x="180" y="324">Sayaç: 3</text>
      <text class="t-xs t-on-tip" x="180" y="344">her ürün bir kez sayıldı</text>

      <rect class="n-accent" x="400" y="44" width="280" height="52" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="540" y="62">SayacliSepet.HepsiniEkle</text>
      <text class="t-xs t-on-accent" x="540" y="82">sayaç += 3, sonra base.HepsiniEkle</text>

      <path class="l" d="M540 96 V122" marker-end="url(#opc1-ah)" />

      <rect class="n-warn" x="400" y="126" width="280" height="52" rx="6" />
      <text class="t-sm t-mono t-on-warn" x="540" y="144">Sepet.HepsiniEkle</text>
      <text class="t-xs t-on-warn" x="540" y="164">her ürün için Ekle(urun)</text>

      <path class="l-danger" d="M540 178 V214" marker-end="url(#opc1-ahd)" />
      <text class="t-xs t-danger t-start" x="550" y="196">virtual: alt sınıfa döner</text>

      <rect class="n-danger" x="400" y="218" width="280" height="52" rx="6" />
      <text class="t-sm t-mono t-on-danger" x="540" y="236">SayacliSepet.Ekle</text>
      <text class="t-xs t-on-danger" x="540" y="256">sayaç += 1, üç kez</text>

      <path class="l" d="M540 270 V300" marker-end="url(#opc1-ah)" />

      <rect class="n-danger" x="400" y="304" width="280" height="56" rx="6" />
      <text class="t-b t-on-danger" x="540" y="324">Sayaç: 6</text>
      <text class="t-xs t-on-danger" x="540" y="344">her ürün iki kez sayıldı</text>
    </svg>
  </DiagramFrame>
</template>
