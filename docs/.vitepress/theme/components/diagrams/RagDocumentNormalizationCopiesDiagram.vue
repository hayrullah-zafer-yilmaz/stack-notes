<template>
  <DiagramFrame caption="Bir metin, üç kopya. Saklanan metin hafifçe normalleştirilir ve kullanıcıya gösterim, gömme, parçalama ve atıf doğrulaması için kullanılır. Eşleşme anahtarı buna Türkçe küçük harf ve gerekirse NFKC ekler; anahtar sözcük indeksi ve sorgu aynı anahtarla üretilir. Tekilleştirme anahtarı en sert olanıdır: noktalama ve bütün boşluk farkları da silinir ve özeti alınır. Her kopya, ham metne bir konum haritasıyla bağlanabilir.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r03p-title r03p-desc">
      <title id="r03p-title">Saklanan metin, eşleşme anahtarı ve tekilleştirme anahtarı</title>
      <desc id="r03p-desc">Solda ham metin kutusu. Ondan saklanan metin kutusuna ok gider; altında NFC, satır sonu ve boşluk, kullanım alanları gösterim, gömme ve atıf. Saklanan metinden eşleşme anahtarı kutusuna ok gider; altında Türkçe küçük harf ve NFKC, kullanım alanı anahtar sözcük indeksi ve sorgu. Eşleşme anahtarından tekilleştirme anahtarı kutusuna ok gider; altında noktalama ve boşluklar silinir ve özet alınır. Saklanan metinden ham metne kesikli bir konum haritası oku döner.</desc>
      <defs>
        <marker id="r03p-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="60" width="120" height="60" rx="8" />
      <text class="t-sm t-b" x="70" y="84">Ham metin</text>
      <text class="t-xs t-muted" x="70" y="102">ayrıştırıcıdan</text>

      <path class="l" d="M130 90 H166" marker-end="url(#r03p-ah)" />
      <rect class="n-tip" x="170" y="60" width="160" height="60" rx="8" />
      <text class="t-sm t-b t-on-tip" x="250" y="84">Saklanan metin</text>
      <text class="t-xs t-on-tip" x="250" y="102">hafif</text>

      <path class="l" d="M330 90 H366" marker-end="url(#r03p-ah)" />
      <rect class="n-accent" x="370" y="60" width="160" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="450" y="84">Eşleşme anahtarı</text>
      <text class="t-xs t-on-accent" x="450" y="102">orta</text>

      <path class="l" d="M530 90 H566" marker-end="url(#r03p-ah)" />
      <rect class="n-warn" x="570" y="60" width="140" height="60" rx="8" />
      <text class="t-sm t-b t-on-warn" x="640" y="84">Tekilleştirme</text>
      <text class="t-xs t-on-warn" x="640" y="102">sert</text>

      <text class="t-xs t-b t-muted" x="250" y="146">NFC, \n, tek boşluk</text>
      <text class="t-xs t-muted" x="250" y="164">görünmez karakterler</text>
      <text class="t-xs t-b t-muted" x="450" y="146">+ Türkçe küçük harf</text>
      <text class="t-xs t-muted" x="450" y="164">+ gerekirse NFKC</text>
      <text class="t-xs t-b t-muted" x="640" y="146">+ noktalama silinir</text>
      <text class="t-xs t-muted" x="640" y="164">+ SHA-256 özeti</text>

      <rect class="n-plain" x="170" y="184" width="160" height="40" rx="8" />
      <text class="t-xs" x="250" y="204">gösterim · gömme · atıf</text>
      <rect class="n-plain" x="370" y="184" width="160" height="40" rx="8" />
      <text class="t-xs" x="450" y="204">anahtar sözcük araması</text>
      <rect class="n-plain" x="570" y="184" width="140" height="40" rx="8" />
      <text class="t-xs" x="640" y="204">yinelenen belge bulma</text>

      <path class="l l-dash" d="M210 60 V30 H70 V56" marker-end="url(#r03p-ah)" />
      <text class="t-xs t-muted" x="140" y="22">konum haritası</text>
    </svg>
  </DiagramFrame>
</template>
