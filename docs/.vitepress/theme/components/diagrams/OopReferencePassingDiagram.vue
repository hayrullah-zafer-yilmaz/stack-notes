<template>
  <DiagramFrame caption="Bir referansı metoda vermek, referansın bir kopyasını vermektir. Solda h ile hesap aynı nesneyi gösterir; nesnede yapılan değişiklik çağırana da görünür. Ortada h'ye yeni bir nesne atanır; bu yalnızca kopyayı değiştirir, hesap eski nesnede kalır. Sağda ref ile h, hesap değişkeninin kendisine dönüşür; atama çağıranın değişkenini de değiştirir ve eski nesne erişilemez olur.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opf2-title opf2-desc">
      <title id="opf2-title">Referansı değerle ve ref ile metoda vermek</title>
      <desc id="opf2-desc">Üç sütun. Birinci sütun BonusEkle: hesap ve h değişkenlerinden çıkan iki ok aynı Hesap nesnesine gider, nesnede Bakiye 110 yazar. İkinci sütun YeniHesapAta: hesap Bakiye 110 olan nesneyi, h ise Bakiye 0 olan yeni bir nesneyi gösterir. Üçüncü sütun YeniHesapAtaRef: hesap ve h tek bir kutudur, ok Bakiye 0 olan yeni nesneye gider; Bakiye 110 olan eski nesne kesik çizgili ve erişilemez. Altta sonuçlar: 110, 110 ve 0.</desc>
      <defs>
        <marker id="opf2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-mono" x="130" y="22">BonusEkle(hesap)</text>
      <text class="t-sm t-b t-mono" x="360" y="22">YeniHesapAta(hesap)</text>
      <text class="t-sm t-b t-mono" x="590" y="22">YeniHesapAtaRef(ref hesap)</text>

      <rect class="n" x="28" y="56" width="70" height="30" rx="6" />
      <text class="t-sm t-mono" x="63" y="71">hesap</text>
      <rect class="n" x="28" y="122" width="70" height="30" rx="6" />
      <text class="t-sm t-mono" x="63" y="137">h</text>
      <path class="l" d="M98 71 H116 V92 H134" marker-end="url(#opf2-ah)" />
      <path class="l" d="M98 137 H116 V116 H134" marker-end="url(#opf2-ah)" />
      <rect class="n-accent" x="138" y="78" width="96" height="52" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="186" y="94">Hesap</text>
      <text class="t-sm t-on-accent" x="186" y="114">Bakiye = 110</text>
      <text class="t-xs t-muted" x="130" y="182">h, referansın kopyası;</text>
      <text class="t-xs t-muted" x="130" y="198">nesne aynı, değişiklik görünür</text>

      <path class="l l-thin l-dash" d="M245 36 V288" />

      <rect class="n" x="258" y="56" width="70" height="30" rx="6" />
      <text class="t-sm t-mono" x="293" y="71">hesap</text>
      <rect class="n" x="258" y="122" width="70" height="30" rx="6" />
      <text class="t-sm t-mono" x="293" y="137">h</text>
      <path class="l" d="M328 71 H364" marker-end="url(#opf2-ah)" />
      <path class="l" d="M328 137 H364" marker-end="url(#opf2-ah)" />
      <rect class="n-accent" x="368" y="46" width="96" height="50" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="416" y="61">Hesap</text>
      <text class="t-sm t-on-accent" x="416" y="80">Bakiye = 110</text>
      <rect class="n-plain" x="368" y="112" width="96" height="50" rx="6" />
      <text class="t-xs t-mono" x="416" y="127">yeni Hesap</text>
      <text class="t-sm" x="416" y="146">Bakiye = 0</text>
      <text class="t-xs t-muted" x="360" y="182">atama yalnızca kopyayı</text>
      <text class="t-xs t-muted" x="360" y="198">değiştirdi; hesap yerinde</text>

      <path class="l l-thin l-dash" d="M475 36 V288" />

      <rect class="n" x="488" y="88" width="84" height="44" rx="6" />
      <text class="t-sm t-mono" x="530" y="103">hesap</text>
      <text class="t-xs t-mono t-muted" x="530" y="121">ve h</text>
      <path class="l" d="M572 110 H584 V137 H596" marker-end="url(#opf2-ah)" />
      <rect class="n-ghost" x="600" y="46" width="96" height="50" rx="6" />
      <text class="t-xs t-mono t-muted" x="648" y="61">Hesap</text>
      <text class="t-sm t-muted" x="648" y="80">Bakiye = 110</text>
      <rect class="n-accent" x="600" y="112" width="96" height="50" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="648" y="127">yeni Hesap</text>
      <text class="t-sm t-on-accent" x="648" y="146">Bakiye = 0</text>
      <text class="t-xs t-muted" x="590" y="182">ref: h, değişkenin kendisi;</text>
      <text class="t-xs t-muted" x="590" y="198">eski nesne artık erişilemez</text>

      <rect class="n-tip" x="30" y="228" width="200" height="48" rx="6" />
      <text class="t-xs t-on-tip" x="130" y="243">çağıran sonra okur</text>
      <text class="t-sm t-b t-on-tip" x="130" y="262">Bakiye: 110</text>

      <rect class="n-warn" x="260" y="228" width="200" height="48" rx="6" />
      <text class="t-xs t-on-warn" x="360" y="243">yeni nesne kayboldu</text>
      <text class="t-sm t-b t-on-warn" x="360" y="262">Bakiye: 110</text>

      <rect class="n-info" x="490" y="228" width="200" height="48" rx="6" />
      <text class="t-xs t-on-info" x="590" y="243">değişken de değişti</text>
      <text class="t-sm t-b t-on-info" x="590" y="262">Bakiye: 0</text>
    </svg>
  </DiagramFrame>
</template>
