<template>
  <DiagramFrame caption="Siparişin durumu dört fotoğrafta. Her metot çağrısı siparişi bir durumdan ötekine taşır; nesne hep aynı nesnedir, değişen yalnızca alanlarının değerleridir. Kargodaki siparişe ürün ekleme denemesi reddedildiği için durumu hiç değiştirmedi.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="ope7-title ope7-desc">
      <title id="ope7-title">Siparis nesnesinin dört ayrı andaki durumu</title>
      <desc id="ope7-desc">Soldan sağa dört kart: fotoğraf 1 Hazirlaniyor ve boş ürün listesi; fotoğraf 2 Hazirlaniyor ve Klavye, Fare; fotoğraf 3 Kargoda ve Klavye, Fare; fotoğraf 4 TeslimEdildi ve Klavye, Fare. Kartlar arasındaki oklarda UrunEkle iki kez, KargoyaVer ve TeslimEt çağrıları yazıyor. Üçüncü kartın altında UrunEkle Mousepad reddedildi, durum aynı notu var.</desc>
      <defs>
        <marker id="ope7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-mono" x="175" y="26">UrunEkle ×2</text>
      <text class="t-sm t-mono" x="359" y="26">KargoyaVer()</text>
      <text class="t-sm t-mono" x="543" y="26">TeslimEt()</text>
      <path class="l l-thin l-dash" d="M175 38 V104" />
      <path class="l l-thin l-dash" d="M359 38 V104" />
      <path class="l l-thin l-dash" d="M543 38 V104" />

      <rect class="n" x="10" y="60" width="146" height="110" rx="8" />
      <text class="t-xs t-muted" x="83" y="78">fotoğraf 1</text>
      <text class="t-sm t-mono t-b" x="83" y="104">Hazirlaniyor</text>
      <text class="t-xs t-muted" x="83" y="128">ürünler</text>
      <text class="t-xs t-mono" x="83" y="148">(boş)</text>

      <rect class="n" x="194" y="60" width="146" height="110" rx="8" />
      <text class="t-xs t-muted" x="267" y="78">fotoğraf 2</text>
      <text class="t-sm t-mono t-b" x="267" y="104">Hazirlaniyor</text>
      <text class="t-xs t-muted" x="267" y="128">ürünler</text>
      <text class="t-xs t-mono" x="267" y="148">Klavye, Fare</text>

      <rect class="n-info" x="378" y="60" width="146" height="110" rx="8" />
      <text class="t-xs t-on-info" x="451" y="78">fotoğraf 3</text>
      <text class="t-sm t-mono t-b t-on-info" x="451" y="104">Kargoda</text>
      <text class="t-xs t-on-info" x="451" y="128">ürünler</text>
      <text class="t-xs t-mono t-on-info" x="451" y="148">Klavye, Fare</text>

      <rect class="n-tip" x="562" y="60" width="146" height="110" rx="8" />
      <text class="t-xs t-on-tip" x="635" y="78">fotoğraf 4</text>
      <text class="t-sm t-mono t-b t-on-tip" x="635" y="104">TeslimEdildi</text>
      <text class="t-xs t-on-tip" x="635" y="128">ürünler</text>
      <text class="t-xs t-mono t-on-tip" x="635" y="148">Klavye, Fare</text>

      <path class="l" d="M156 115 H190" marker-end="url(#ope7-ah)" />
      <path class="l" d="M340 115 H374" marker-end="url(#ope7-ah)" />
      <path class="l" d="M524 115 H558" marker-end="url(#ope7-ah)" />

      <path class="l-danger l-dash" d="M451 170 V196" />
      <rect class="n-danger" x="366" y="196" width="170" height="54" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="451" y="214">UrunEkle(Mousepad)</text>
      <text class="t-xs t-on-danger" x="451" y="234">reddedildi, durum aynı</text>
    </svg>
  </DiagramFrame>
</template>
