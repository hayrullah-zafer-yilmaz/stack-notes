<template>
  <DiagramFrame caption="Bir değişikliğin indeks yoluyla aranabilir hale gelmesi için geçen sürenin bileşenleri; değerler sayfadaki varsayımsal simülasyonun ortalamalarıdır. Ortalama toplam yaklaşık 2 saniyedir ve 3 saniyelik fiyat hedefini çoğu zaman tutar; 1 saniyelik stok hedefini ise yalnızca grup bekleme süresi bile aşabilir. En yavaş yüzde birlik dilim yaklaşık 4 saniyeye uzanır. Hedef bu yolun en kötü durumundan kısaysa, veri indekslenmek yerine canlı çağrılmalıdır.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="r12e-title r12e-desc">
      <title id="r12e-title">İndeks yolunun tazelik bütçesi</title>
      <desc id="r12e-desc">Yatay bir çubuk dört parçadan oluşur: değişiklik yakalama ve kuyruk 0,4 saniye, grup bekleme 1 saniye, gömme 0,15 saniye, indeks yenileme 0,5 saniye. Toplam yaklaşık 2,05 saniyedir. Altında 0'dan 4 saniyeye bir eksen vardır. 1. saniyede stok hedefini, 3. saniyede fiyat hedefini gösteren iki kesikli dikey çizgi bulunur. Eksenin sonunda p99 yaklaşık 4 saniye işareti vardır.</desc>

      <path class="l-danger l-dash" d="M260 44 V178" />
      <text class="t-xs t-b t-danger" x="260" y="32">stok hedefi: 1 sn</text>
      <path class="l-tip l-dash" d="M540 44 V178" />
      <text class="t-xs t-b t-tip" x="540" y="32">fiyat hedefi: 3 sn</text>

      <rect class="n-info" x="120" y="90" width="56" height="36" />
      <rect class="n-warn" x="176" y="90" width="140" height="36" />
      <rect class="n-accent" x="316" y="90" width="21" height="36" />
      <rect class="n-tip" x="337" y="90" width="70" height="36" />

      <text class="t-xs" x="148" y="74">CDC + kuyruk</text>
      <path class="l l-thin" d="M148 80 V90" />
      <text class="t-xs" x="218" y="146">grup bekleme</text>
      <text class="t-xs" x="318" y="146">gömme</text>
      <path class="l l-thin" d="M326 126 V138" />
      <text class="t-xs" x="380" y="160">yenileme</text>
      <path class="l l-thin" d="M372 126 V152" />

      <text class="t-xs t-b t-start" x="416" y="108">ortalama ≈ 2,05 sn</text>

      <path class="l-axis" d="M120 186 H690" />
      <path class="l l-thin" d="M120 182 V190 M260 182 V190 M400 182 V190 M540 182 V190 M680 182 V190" />
      <text class="t-xs t-muted" x="120" y="204">0</text>
      <text class="t-xs t-muted" x="260" y="204">1 sn</text>
      <text class="t-xs t-muted" x="400" y="204">2 sn</text>
      <text class="t-xs t-muted" x="540" y="204">3 sn</text>
      <text class="t-xs t-muted" x="680" y="204">4 sn</text>
      <circle class="dot-accent" cx="680" cy="186" r="4" />
      <text class="t-xs t-b t-accent t-end" x="690" y="222">p99 ≈ 4,0 sn</text>

      <text class="t-xs t-b t-start" x="20" y="108">indeks yolu</text>
    </svg>
  </DiagramFrame>
</template>
