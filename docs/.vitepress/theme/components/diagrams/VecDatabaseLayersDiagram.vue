<template>
  <DiagramFrame caption="Bir vektör kütüphanesi yalnızca indeksi ve aramayı verir; kayıtları saklamak, üst veriyi tutmak, silmek, yedeklemek ve kimin neyi görebileceğine karar vermek sizin kodunuza kalır. Bir vektör veritabanı aynı indeksin çevresine bu katmanları ekler.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="vce1-title vce1-desc">
      <title id="vce1-title">Vektör kütüphanesi ile vektör veritabanı</title>
      <desc id="vce1-desc">Solda bir vektör kütüphanesi: içinde yalnızca indeks ve arama kutusu var, kalıcılık, üst veri ve yetki kesik çizgili bir kutuda uygulamanın kendi koduna bırakılmış. Sağda bir vektör veritabanı: yukarıdan aşağıya API, üst veri ve filtreleme, indeks, kalıcı depolama, yetki ve kiracılar, parçalama ve kopyalama katmanları.</desc>

      <rect class="n-ghost" x="20" y="20" width="290" height="290" rx="8" />
      <text class="t-b" x="165" y="44">Vektör kütüphanesi</text>
      <text class="t-xs t-muted" x="165" y="64">ör. FAISS</text>
      <rect class="n-accent" x="45" y="84" width="240" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="165" y="104">İndeks + arama</text>
      <text class="t-xs t-on-accent" x="165" y="124">vektör ver, en yakın k kimliği al</text>
      <rect class="n-ghost" x="45" y="170" width="240" height="116" rx="6" />
      <text class="t-sm t-b" x="165" y="192">Sizin kodunuz</text>
      <text class="t-xs t-muted" x="165" y="216">kayıtları ve üst veriyi saklamak</text>
      <text class="t-xs t-muted" x="165" y="236">silmek, güncellemek, yedeklemek</text>
      <text class="t-xs t-muted" x="165" y="256">yetki, kiracılar, birden çok makine</text>

      <rect class="n-ghost" x="340" y="20" width="360" height="290" rx="8" />
      <text class="t-b" x="520" y="44">Vektör veritabanı</text>
      <rect class="n-info" x="360" y="62" width="320" height="32" rx="6" />
      <text class="t-sm t-on-info" x="520" y="78">API: ekle, güncelle, sil, ara</text>
      <rect class="n" x="360" y="102" width="320" height="32" rx="6" />
      <text class="t-sm" x="520" y="118">Üst veri ve filtreleme</text>
      <rect class="n-accent" x="360" y="142" width="320" height="32" rx="6" />
      <text class="t-sm t-b t-on-accent" x="520" y="158">İndeks (HNSW, IVF, ...)</text>
      <rect class="n" x="360" y="182" width="320" height="32" rx="6" />
      <text class="t-sm" x="520" y="198">Kalıcı depolama, günlük, yedek</text>
      <rect class="n" x="360" y="222" width="320" height="32" rx="6" />
      <text class="t-sm" x="520" y="238">Yetki ve kiracılar</text>
      <rect class="n" x="360" y="262" width="320" height="32" rx="6" />
      <text class="t-sm" x="520" y="278">Parçalama ve kopyalama</text>
    </svg>
  </DiagramFrame>
</template>
