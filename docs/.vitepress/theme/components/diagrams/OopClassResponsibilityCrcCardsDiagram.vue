<template>
  <DiagramFrame caption="Kitap ödünç verme senaryosunun dört CRC kartı. Her kartın sol üst köşesinde altı çizili sınıf adı, solda kısa fiil öbekleriyle sorumluluklar, sağda işbirlikçiler yazar. OduncMasasi işi yürütür ama kuralları bilmez; kuralları, bilgisine sahip olan Uye, Odunc ve Kitap kartları taşır.">
    <svg viewBox="0 0 720 370" role="img" aria-labelledby="c322a-title c322a-desc">
      <title id="c322a-title">Kitap ödünç verme senaryosunun CRC kartları</title>
      <desc id="c322a-desc">İkiye iki dizilmiş dört kart var. OduncMasasi: ödünç vermeyi yürütür, iadeyi yürütür, fiş ve bildirimi başlatır; işbirlikçileri Uye, Odunc, FisYazici ve IBildirimKanali. Uye: kendi ödünçlerini bilir, ödünç sınırını denetler, ödünç alır ve iade eder; işbirlikçileri Kitap ve Odunc. Odunc: hangi kitap olduğunu bilir, son teslim gününü bilir, gecikme cezasını hesaplar; işbirlikçisi yok. Kitap: başlığını bilir, rafta olup olmadığını bilir, raftan alınır ve rafa konur; işbirlikçisi yok.</desc>

      <rect class="n-plain" x="15" y="20" width="340" height="150" rx="4" />
      <text class="t-sm t-b t-mono t-start" x="29" y="42">OduncMasasi</text>
      <path class="l l-thin" d="M29 54 H117" />
      <text class="t-xs t-muted t-start" x="29" y="72">sorumluluklar</text>
      <text class="t-xs t-muted t-start" x="237" y="72">işbirlikçiler</text>
      <path class="l l-thin" d="M225 62 V158" />
      <text class="t-xs t-start" x="29" y="98">ödünç vermeyi yürütür</text>
      <text class="t-xs t-start" x="29" y="120">iadeyi yürütür</text>
      <text class="t-xs t-start" x="29" y="142">fiş ve bildirimi başlatır</text>
      <text class="t-xs t-mono t-start" x="237" y="98">Uye, Odunc</text>
      <text class="t-xs t-mono t-start" x="237" y="120">FisYazici</text>
      <text class="t-xs t-mono t-start" x="237" y="142">IBildirimKanali</text>

      <rect class="n-plain" x="365" y="20" width="340" height="150" rx="4" />
      <text class="t-sm t-b t-mono t-start" x="379" y="42">Uye</text>
      <path class="l l-thin" d="M379 54 H405" />
      <text class="t-xs t-muted t-start" x="379" y="72">sorumluluklar</text>
      <text class="t-xs t-muted t-start" x="587" y="72">işbirlikçiler</text>
      <path class="l l-thin" d="M575 62 V158" />
      <text class="t-xs t-start" x="379" y="98">kendi ödünçlerini bilir</text>
      <text class="t-xs t-start" x="379" y="120">ödünç sınırını denetler</text>
      <text class="t-xs t-start" x="379" y="142">ödünç alır, iade eder</text>
      <text class="t-xs t-mono t-start" x="587" y="98">Kitap</text>
      <text class="t-xs t-mono t-start" x="587" y="120">Odunc</text>

      <rect class="n-plain" x="15" y="200" width="340" height="150" rx="4" />
      <text class="t-sm t-b t-mono t-start" x="29" y="222">Odunc</text>
      <path class="l l-thin" d="M29 234 H69" />
      <text class="t-xs t-muted t-start" x="29" y="252">sorumluluklar</text>
      <text class="t-xs t-muted t-start" x="237" y="252">işbirlikçiler</text>
      <path class="l l-thin" d="M225 242 V338" />
      <text class="t-xs t-start" x="29" y="278">hangi kitap olduğunu bilir</text>
      <text class="t-xs t-start" x="29" y="300">son teslim gününü bilir</text>
      <text class="t-xs t-start" x="29" y="322">gecikme cezasını hesaplar</text>
      <text class="t-xs t-muted t-start" x="237" y="278">yok</text>

      <rect class="n-plain" x="365" y="200" width="340" height="150" rx="4" />
      <text class="t-sm t-b t-mono t-start" x="379" y="222">Kitap</text>
      <path class="l l-thin" d="M379 234 H419" />
      <text class="t-xs t-muted t-start" x="379" y="252">sorumluluklar</text>
      <text class="t-xs t-muted t-start" x="587" y="252">işbirlikçiler</text>
      <path class="l l-thin" d="M575 242 V338" />
      <text class="t-xs t-start" x="379" y="278">başlığını bilir</text>
      <text class="t-xs t-start" x="379" y="300">rafta olup olmadığını bilir</text>
      <text class="t-xs t-start" x="379" y="322">raftan alınır, rafa konur</text>
      <text class="t-xs t-muted t-start" x="587" y="278">yok</text>
    </svg>
  </DiagramFrame>
</template>
