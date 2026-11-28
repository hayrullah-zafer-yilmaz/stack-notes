<template>
  <DiagramFrame caption="FAISS bir kütüphanedir: indeks, sizin programınızın belleğinde yaşar ve yalnızca vektörleri ekleme, eğitme ve arama işini yapar. Üst veriyi saklamak, dosyaya kaydetmek, yetki, kopyalama ve parçalama sizin kodunuzun işidir. Bir vektör veritabanı bu katmanların hepsini ayrı bir hizmet olarak sunar; en alttaki indeks katmanı ise çoğu zaman FAISS'tekine benzer algoritmalarla çalışır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vch9-title vch9-desc">
      <title id="vch9-title">FAISS kütüphanesi ile vektör veritabanının karşılaştırması</title>
      <desc id="vch9-desc">Solda uygulamanızın süreci: içinde kesikli çizgili üç kutu, sizin yazdığınız kod, ve vurgulu bir FAISS indeksi kutusu. Sağda vektör veritabanı: üst üste beş katman, API, üst veri ve filtreler, kopyalama ve parçalama, kalıcılık ve en altta ANN indeksi. Kesikli bir çizgi FAISS kutusunu ANN indeksi katmanına bağlar.</desc>

      <text class="t-sm t-b" x="180" y="20">FAISS: bir kütüphane</text>
      <rect class="n" x="15" y="36" width="330" height="244" rx="8" />
      <text class="t-xs t-muted" x="180" y="54">sizin uygulamanızın süreci</text>
      <rect class="n-ghost" x="35" y="68" width="290" height="34" rx="5" />
      <text class="t-xs" x="180" y="85">sizin kodunuz: kimlik → üst veri (sözlük, SQL)</text>
      <rect class="n-ghost" x="35" y="110" width="290" height="34" rx="5" />
      <text class="t-xs" x="180" y="127">sizin kodunuz: kaydetme, yedek, yeniden yükleme</text>
      <rect class="n-ghost" x="35" y="152" width="290" height="34" rx="5" />
      <text class="t-xs" x="180" y="169">sizin kodunuz: API, yetki, eşzamanlı yazma</text>
      <rect class="n-accent" x="35" y="200" width="290" height="62" rx="6" />
      <text class="t-sm t-b t-on-accent" x="180" y="220">FAISS indeksi (bellekte)</text>
      <text class="t-xs t-mono t-on-accent" x="180" y="242">train · add · search</text>

      <text class="t-sm t-b" x="540" y="20">Vektör veritabanı: bir hizmet</text>
      <rect class="n" x="375" y="36" width="330" height="244" rx="8" />
      <text class="t-xs t-muted" x="540" y="54">ayrı sunucu ya da yönetilen hizmet</text>
      <rect class="n-info" x="395" y="68" width="290" height="30" rx="5" />
      <text class="t-xs t-on-info" x="540" y="83">API ve istemci kütüphaneleri</text>
      <rect class="n-info" x="395" y="104" width="290" height="30" rx="5" />
      <text class="t-xs t-on-info" x="540" y="119">üst veri, filtreler, yetki</text>
      <rect class="n-info" x="395" y="140" width="290" height="30" rx="5" />
      <text class="t-xs t-on-info" x="540" y="155">kopyalama ve parçalama</text>
      <rect class="n-info" x="395" y="176" width="290" height="30" rx="5" />
      <text class="t-xs t-on-info" x="540" y="191">kalıcılık: günlük, anlık görüntü</text>
      <rect class="n-accent" x="395" y="212" width="290" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="540" y="230">ANN indeksi</text>
      <text class="t-xs t-on-accent" x="540" y="248">HNSW, IVF, PQ …</text>

      <path class="l-accent l-dash" d="M325 237 H395" />
    </svg>
  </DiagramFrame>
</template>
