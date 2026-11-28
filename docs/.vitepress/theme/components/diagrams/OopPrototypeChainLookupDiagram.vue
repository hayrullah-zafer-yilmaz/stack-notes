<template>
  <DiagramFrame caption="Prototip zincirinde okuma. Solda sefiller nesnesinden null'a uzanan zincir, sağda beş okuma ve her birinin bulunduğu halka var. ad ve okuyucu sefiller'in kendi özellikleridir; kendi okuyucu değeri kitap'taki null'ı gölgeler. durum kitap'ta, toString Object.prototype'ta bulunur. sayfaSayisi hiçbir halkada yoktur; arama null'a ulaşınca durur ve sonuç undefined olur.">
    <svg viewBox="0 0 720 350" role="img" aria-labelledby="opc9-title opc9-desc">
      <title id="opc9-title">sefiller nesnesinin prototip zinciri ve özellik aramaları</title>
      <desc id="opc9-desc">Sol sütunda yukarıdan aşağı dört halka: sefiller nesnesi (ad Sefiller, okuyucu Ayşe), kitap nesnesi (okuyucu null, oduncVer ve durum metotları), Object.prototype (toString, hasOwnProperty ve diğerleri) ve null. Halkalar arasında [[Prototype]] okları var. Sağ sütunda beş okuma kutusu kendi halkasına bağlanır: sefiller.ad ve sefiller.okuyucu birinci halkada, sefiller.durum ikinci halkada, sefiller.toString üçüncü halkada bulunur; sefiller.sayfaSayisi null'a kadar bulunamaz ve undefined döner.</desc>
      <defs>
        <marker id="opc9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opc9-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opc9-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="165" y="16">Prototip zinciri</text>
      <text class="t-b" x="540" y="16">Okuma ve bulunduğu yer</text>

      <rect class="n-accent" x="30" y="34" width="270" height="74" rx="8" />
      <text class="t-sm t-mono t-b t-on-accent" x="165" y="52">sefiller</text>
      <text class="t-xs t-mono t-on-accent" x="165" y="74">ad: 'Sefiller'</text>
      <text class="t-xs t-mono t-on-accent" x="165" y="94">okuyucu: 'Ayşe'</text>

      <path class="l" d="M165 108 V130" marker-end="url(#opc9-ah)" />
      <text class="t-xs t-mono t-muted t-start" x="175" y="120">[[Prototype]]</text>

      <rect class="n" x="30" y="134" width="270" height="70" rx="8" />
      <text class="t-sm t-mono t-b" x="165" y="152">kitap</text>
      <text class="t-xs t-mono" x="165" y="172">okuyucu: null</text>
      <text class="t-xs t-mono" x="165" y="190">oduncVer(), durum()</text>

      <path class="l" d="M165 204 V226" marker-end="url(#opc9-ah)" />
      <text class="t-xs t-mono t-muted t-start" x="175" y="216">[[Prototype]]</text>

      <rect class="n" x="30" y="230" width="270" height="56" rx="8" />
      <text class="t-sm t-mono t-b" x="165" y="248">Object.prototype</text>
      <text class="t-xs t-mono" x="165" y="270">toString(), hasOwnProperty() ...</text>

      <path class="l" d="M165 286 V302" marker-end="url(#opc9-ah)" />

      <rect class="n-ghost" x="110" y="306" width="110" height="30" rx="8" />
      <text class="t-sm t-mono" x="165" y="321">null</text>

      <rect class="n-tip" x="380" y="34" width="320" height="34" rx="6" />
      <text class="t-xs t-mono t-start t-on-tip" x="392" y="51">sefiller.ad</text>
      <text class="t-xs t-end t-on-tip" x="688" y="51">kendi özelliği</text>
      <path class="l-tip" d="M380 51 H304" marker-end="url(#opc9-aht)" />

      <rect class="n-tip" x="380" y="74" width="320" height="34" rx="6" />
      <text class="t-xs t-mono t-start t-on-tip" x="392" y="91">sefiller.okuyucu</text>
      <text class="t-xs t-end t-on-tip" x="688" y="91">kitap'takini gölgeler</text>
      <path class="l-tip" d="M380 91 H304" marker-end="url(#opc9-aht)" />

      <rect class="n-tip" x="380" y="152" width="320" height="34" rx="6" />
      <text class="t-xs t-mono t-start t-on-tip" x="392" y="169">sefiller.durum()</text>
      <text class="t-xs t-end t-on-tip" x="688" y="169">kitap'ta bulundu</text>
      <path class="l-tip" d="M380 169 H304" marker-end="url(#opc9-aht)" />

      <rect class="n-tip" x="380" y="241" width="320" height="34" rx="6" />
      <text class="t-xs t-mono t-start t-on-tip" x="392" y="258">sefiller.toString()</text>
      <text class="t-xs t-end t-on-tip" x="688" y="258">Object.prototype'ta bulundu</text>
      <path class="l-tip" d="M380 258 H304" marker-end="url(#opc9-aht)" />

      <rect class="n-danger" x="380" y="304" width="320" height="34" rx="6" />
      <text class="t-xs t-mono t-start t-on-danger" x="392" y="321">sefiller.sayfaSayisi</text>
      <text class="t-xs t-end t-on-danger" x="688" y="321">bulunamadı: undefined</text>
      <path class="l-danger l-dash" d="M380 321 H224" marker-end="url(#opc9-ahd)" />
    </svg>
  </DiagramFrame>
</template>
