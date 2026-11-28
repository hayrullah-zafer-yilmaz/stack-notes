<template>
  <DiagramFrame caption="Üstte bellek eşlemeli dosya (mmap): vektörler diskteki bir dosyada durur, işletim sistemi yalnızca dokunulan sayfaları RAM'deki sayfa önbelleğine alır. Sık okunan sayfalar RAM'de kalır, ötekiler gerektiğinde diskten okunur. Altta DiskANN tarzı bir SSD indeksi: sıkıştırılmış kodlar RAM'de adayları seçer, tam vektörler ve çizge SSD'den yalnızca bu adaylar için okunur.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="vce7-title vce7-desc">
      <title id="vce7-title">Bellek ve disk arasında vektör saklama</title>
      <desc id="vce7-desc">Üst bölüm: solda RAM'deki sayfa önbelleği, sağda diskteki vektör dosyası; dosyanın bazı sayfaları önbelleğe kopyalanmış. Alt bölüm: sorgu, RAM'deki sıkıştırılmış kodlarla aday seçer, sonra SSD'deki tam vektörlerle adayları yeniden puanlar ve sonucu verir.</desc>
      <defs>
        <marker id="vce7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="24">Bellek eşlemeli dosya (mmap)</text>
      <rect class="n-info" x="20" y="40" width="260" height="110" rx="8" />
      <text class="t-sm t-b t-on-info" x="150" y="60">RAM: sayfa önbelleği</text>
      <rect class="n-accent" x="40" y="80" width="64" height="40" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="72" y="100">sayfa 2</text>
      <rect class="n-accent" x="118" y="80" width="64" height="40" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="150" y="100">sayfa 5</text>
      <rect class="n-ghost" x="196" y="80" width="64" height="40" rx="4" />
      <text class="t-xs t-muted" x="228" y="100">boş</text>
      <text class="t-xs t-on-info" x="150" y="136">sık okunanlar burada kalır</text>

      <rect class="n" x="400" y="40" width="300" height="110" rx="8" />
      <text class="t-sm t-b" x="550" y="60">Disk: vektör dosyası</text>
      <rect class="n-strong" x="414" y="80" width="40" height="40" rx="4" />
      <text class="t-xs t-mono" x="434" y="100">1</text>
      <rect class="n-accent" x="460" y="80" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="480" y="100">2</text>
      <rect class="n-strong" x="506" y="80" width="40" height="40" rx="4" />
      <text class="t-xs t-mono" x="526" y="100">3</text>
      <rect class="n-strong" x="552" y="80" width="40" height="40" rx="4" />
      <text class="t-xs t-mono" x="572" y="100">4</text>
      <rect class="n-accent" x="598" y="80" width="40" height="40" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="618" y="100">5</text>
      <rect class="n-strong" x="644" y="80" width="40" height="40" rx="4" />
      <text class="t-xs t-mono" x="664" y="100">6</text>
      <text class="t-xs t-muted" x="550" y="136">bütün vektörler burada</text>
      <path class="l" d="M398 100 H284" marker-end="url(#vce7-ah)" />
      <text class="t-xs t-muted" x="340" y="88">dokunulunca</text>
      <text class="t-xs t-muted" x="340" y="114">yükle</text>

      <text class="t-sm t-b t-start" x="20" y="186">DiskANN tarzı SSD indeksi</text>
      <rect class="n-strong" x="20" y="204" width="120" height="70" rx="6" />
      <text class="t-sm t-b" x="80" y="230">Sorgu</text>
      <text class="t-xs t-muted" x="80" y="250">vektörü</text>
      <path class="l" d="M140 239 H172" marker-end="url(#vce7-ah)" />
      <rect class="n-info" x="176" y="204" width="170" height="70" rx="6" />
      <text class="t-sm t-b t-on-info" x="261" y="224">RAM</text>
      <text class="t-xs t-on-info" x="261" y="244">sıkıştırılmış kodlar</text>
      <text class="t-xs t-on-info" x="261" y="260">adayları seç</text>
      <path class="l" d="M346 239 H378" marker-end="url(#vce7-ah)" />
      <rect class="n" x="382" y="204" width="180" height="70" rx="6" />
      <text class="t-sm t-b" x="472" y="224">SSD</text>
      <text class="t-xs t-muted" x="472" y="244">çizge + tam vektörler</text>
      <text class="t-xs t-muted" x="472" y="260">adayları kesin puanla</text>
      <path class="l" d="M562 239 H594" marker-end="url(#vce7-ah)" />
      <rect class="n-tip" x="598" y="204" width="102" height="70" rx="6" />
      <text class="t-sm t-b t-on-tip" x="649" y="230">İlk k</text>
      <text class="t-xs t-on-tip" x="649" y="250">sonuç</text>
      <text class="t-xs t-muted" x="360" y="304">RAM'de yalnızca küçük kodlar durur; büyük veri SSD'den seçici okunur</text>
    </svg>
  </DiagramFrame>
</template>
