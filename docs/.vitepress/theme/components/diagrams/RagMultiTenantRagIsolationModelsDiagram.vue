<template>
  <DiagramFrame caption="Üç yalıtım modeli. Solda her kiracının kendi indeksi vardır; bir kiracının sorgusu başka indekse hiç dokunmaz, ama indeks sayısı kiracı sayısıyla büyür. Ortada tek bir veritabanında her kiracıya ayrı bir bölüm (namespace ya da shard) ayrılır; depolama ayrıdır, yönetim tektir. Sağda bütün kiracıların parçaları tek indekste karışık durur ve yalıtım yalnızca her sorguya eklenen kiracı filtresine bağlıdır.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="r12g-title r12g-desc">
      <title id="r12g-title">Çok kiracılı RAG'de üç yalıtım modeli</title>
      <desc id="r12g-desc">Üç sütun vardır. Birinci sütunda A, B ve C kiracıları için üç ayrı indeks kutusu durur. İkinci sütunda tek bir veritabanı kutusunun içinde A, B ve C için üç ayrı bölüm vardır. Üçüncü sütunda tek bir indeks kutusunun içinde A, B ve C etiketli kayıtlar karışık dizilmiştir ve altta "filtre: kiracı = A" yazan bir şerit vardır. Her sütunun altında yalıtım gücü, maliyet ve kiracı silme yolu yazar.</desc>

      <text class="t-sm t-b" x="130" y="26">Kiracı başına indeks</text>
      <rect class="n-info" x="34" y="56" width="56" height="80" rx="6" />
      <text class="t-lg t-on-info" x="62" y="96">A</text>
      <rect class="n-info" x="102" y="56" width="56" height="80" rx="6" />
      <text class="t-lg t-on-info" x="130" y="96">B</text>
      <rect class="n-info" x="170" y="56" width="56" height="80" rx="6" />
      <text class="t-lg t-on-info" x="198" y="96">C</text>
      <text class="t-xs t-b t-tip" x="130" y="170">yalıtım: en güçlü</text>
      <text class="t-xs" x="130" y="190">maliyet: kiracı sayısıyla büyür</text>
      <text class="t-xs t-muted" x="130" y="210">kiracı silme: indeksi sil</text>

      <text class="t-sm t-b" x="360" y="26">Kiracı başına bölüm</text>
      <rect class="n" x="260" y="46" width="200" height="100" rx="8" />
      <text class="t-xs t-muted" x="360" y="60">tek veritabanı</text>
      <rect class="n-info" x="274" y="72" width="52" height="62" rx="4" />
      <text class="t-lg t-on-info" x="300" y="103">A</text>
      <rect class="n-info" x="334" y="72" width="52" height="62" rx="4" />
      <text class="t-lg t-on-info" x="360" y="103">B</text>
      <rect class="n-info" x="394" y="72" width="52" height="62" rx="4" />
      <text class="t-lg t-on-info" x="420" y="103">C</text>
      <text class="t-xs t-b t-tip" x="360" y="170">yalıtım: güçlü, depolama ayrı</text>
      <text class="t-xs" x="360" y="190">maliyet: orta</text>
      <text class="t-xs t-muted" x="360" y="210">kiracı silme: bölümü sil</text>

      <text class="t-sm t-b" x="590" y="26">Ortak indeks + filtre</text>
      <rect class="n" x="490" y="46" width="200" height="100" rx="8" />
      <text class="t-sm t-mono" x="590" y="66">A  C  B  A  B  C</text>
      <text class="t-sm t-mono" x="590" y="86">B  A  C  C  A  B</text>
      <text class="t-sm t-mono" x="590" y="106">C  B  A  B  C  A</text>
      <rect class="n-warn" x="510" y="118" width="160" height="20" rx="4" />
      <text class="t-xs t-on-warn" x="590" y="128">filtre: kiracı = A</text>
      <text class="t-xs t-b t-danger" x="590" y="170">yalıtım: yalnızca filtreye bağlı</text>
      <text class="t-xs" x="590" y="190">maliyet: en düşük</text>
      <text class="t-xs t-muted" x="590" y="210">kiracı silme: filtreyle sil</text>
    </svg>
  </DiagramFrame>
</template>
