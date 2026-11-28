<template>
  <DiagramFrame caption="Statik üyeler ve örnek üyeleri. Statik ToplamKitapSayisi sınıfın kendisinde durur ve tek kopyadır; sınıfın adıyla okunur. Ad, Yazar ve Okuyucu ise bir kalıptır: new her çalıştığında bu üyelerin yeni bir kopyası oluşur ve her kitap kendi değerlerini taşır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="opc7-title opc7-desc">
      <title id="opc7-title">Kitap sınıfında statik üye ve iki örneğin kendi üyeleri</title>
      <desc id="opc7-desc">Solda Kitap sınıfı kutusu. İçinde üstte statik ToplamKitapSayisi = 2 kutusu ve Kitap.ToplamKitapSayisi erişimi, altta kesikli çerçeveli örnek üyeleri kalıbı: Ad, Yazar, Okuyucu ve OduncVer, IadeAl, Durum. Kalıptan new okları sağdaki iki nesneye gider: sefiller nesnesi Ad Sefiller, Okuyucu Ayşe; nutuk nesnesi Ad Nutuk, Okuyucu null.</desc>
      <defs>
        <marker id="opc7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="20" width="300" height="252" rx="10" />
      <text class="t-b" x="170" y="40">Kitap (sınıf)</text>

      <rect class="n-accent" x="40" y="58" width="260" height="76" rx="6" />
      <text class="t-xs t-on-accent" x="170" y="74">static: tek kopya</text>
      <text class="t-sm t-mono t-b t-on-accent" x="170" y="96">ToplamKitapSayisi = 2</text>
      <text class="t-xs t-mono t-on-accent" x="170" y="118">Kitap.ToplamKitapSayisi</text>

      <rect class="n-ghost" x="40" y="148" width="260" height="108" rx="6" />
      <text class="t-xs t-muted" x="170" y="164">örnek üyeleri: kalıp</text>
      <text class="t-sm t-mono" x="170" y="188">Ad, Yazar, Okuyucu</text>
      <text class="t-sm t-mono" x="170" y="210">OduncVer, IadeAl, Durum</text>
      <text class="t-xs t-muted" x="170" y="236">her nesnede ayrı kopya</text>

      <path class="l" d="M300 190 H360 V86 H416" marker-end="url(#opc7-ah)" />
      <path class="l" d="M300 214 H416" marker-end="url(#opc7-ah)" />
      <text class="t-xs t-mono t-muted" x="380" y="150">new</text>

      <rect class="n" x="420" y="30" width="280" height="112" rx="8" />
      <text class="t-sm t-mono t-b" x="560" y="50">sefiller</text>
      <text class="t-sm" x="560" y="74">Ad = Sefiller</text>
      <text class="t-sm" x="560" y="96">Okuyucu = Ayşe</text>
      <text class="t-xs t-mono t-muted" x="560" y="122">sefiller.Okuyucu</text>

      <rect class="n" x="420" y="158" width="280" height="112" rx="8" />
      <text class="t-sm t-mono t-b" x="560" y="178">nutuk</text>
      <text class="t-sm" x="560" y="202">Ad = Nutuk</text>
      <text class="t-sm" x="560" y="224">Okuyucu = null</text>
      <text class="t-xs t-mono t-muted" x="560" y="250">nutuk.Durum()</text>
    </svg>
  </DiagramFrame>
</template>
