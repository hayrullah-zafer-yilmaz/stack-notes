<template>
  <DiagramFrame caption="Yetki üst verisinin yolu. Üstte veri alımı, kaynak sistemin yetki listesini belgenin her parçasına kopyalar. Ortada sorgu anında sunucu, kullanıcının gruplarını kimlik sağlayıcıdan alır ve filtreyi kendisi ekler; bağlama yalnızca izinli parçalar girer. Altta birden çok belgeden türetilmiş bir özet: yetkisi kaynakların birleşimiyle verilirse sızıntı olur, yalnızca bütün kaynakları görebilen kullanıcıya gösterilmelidir.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="r04f-title r04f-desc">
      <title id="r04f-title">Yetki listesi: kaynaktan parçaya, parçadan sorguya</title>
      <desc id="r04f-desc">Birinci sıra: kaynak sistem belge ve yetki listesini verir, veri alımı listeyi her parçaya kopyalar, indeks parçayı izinli gruplarla saklar. İkinci sıra: kullanıcı soru sorar, sunucu grupları kimlik sağlayıcıdan alıp filtreyi ekler, getirme yalnızca izinli parçaları döndürür; indeksten getirmeye bir ok iner. Üçüncü sıra: üç belgeden türetilmiş bir özetten iki ok çıkar. Biri birleşim kuralına gider ve sızıntı diye işaretlenmiştir, diğeri her kaynak kuralına gider ve doğru diye işaretlenmiştir.</desc>
      <defs>
        <marker id="r04f-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="30" width="180" height="60" rx="8" />
      <text class="t-sm t-b" x="110" y="52">Kaynak sistem</text>
      <text class="t-xs t-muted" x="110" y="72">belge + yetki listesi (ACL)</text>
      <path class="l" d="M200 60 H266" marker-end="url(#r04f-ah)" />
      <rect class="n-info" x="270" y="30" width="180" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="360" y="52">Veri alımı</text>
      <text class="t-xs t-on-info" x="360" y="72">ACL her parçaya kopyalanır</text>
      <path class="l" d="M450 60 H516" marker-end="url(#r04f-ah)" />
      <rect class="n-accent" x="520" y="30" width="180" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="610" y="52">İndeks</text>
      <text class="t-xs t-mono t-on-accent" x="610" y="72">parça + izinli_gruplar</text>

      <rect class="n-strong" x="20" y="130" width="180" height="70" rx="8" />
      <text class="t-sm t-b" x="110" y="155">Kullanıcı sorusu</text>
      <text class="t-xs t-muted" x="110" y="177">oturum: ayse</text>
      <path class="l" d="M200 165 H266" marker-end="url(#r04f-ah)" />
      <rect class="n-info" x="270" y="130" width="180" height="70" rx="8" />
      <text class="t-sm t-b t-on-info" x="360" y="150">Sunucu</text>
      <text class="t-xs t-on-info" x="360" y="170">grupları kimlik sağlayıcıdan</text>
      <text class="t-xs t-on-info" x="360" y="186">alır, filtreyi kendisi ekler</text>
      <path class="l" d="M450 165 H516" marker-end="url(#r04f-ah)" />
      <rect class="n-tip" x="520" y="130" width="180" height="70" rx="8" />
      <text class="t-sm t-b t-on-tip" x="610" y="155">Getirme</text>
      <text class="t-xs t-on-tip" x="610" y="177">yalnız izinli parçalar</text>
      <path class="l" d="M610 90 V126" marker-end="url(#r04f-ah)" />

      <rect class="n-warn" x="20" y="236" width="180" height="90" rx="8" />
      <text class="t-sm t-b t-on-warn" x="110" y="260">Türetilmiş özet</text>
      <text class="t-xs t-on-warn" x="110" y="282">3 belgeden üretildi</text>
      <text class="t-xs t-on-warn" x="110" y="300">(özet, SSS, graf)</text>
      <path class="l l-danger" d="M200 256 H246" marker-end="url(#r04f-ah)" />
      <path class="l l-tip" d="M200 306 H246" marker-end="url(#r04f-ah)" />
      <rect class="n-danger" x="250" y="236" width="450" height="40" rx="8" />
      <text class="t-xs t-on-danger" x="475" y="256">Birleşim: kaynaklardan birini görebilen herkes görür → sızıntı</text>
      <rect class="n-tip" x="250" y="286" width="450" height="40" rx="8" />
      <text class="t-xs t-on-tip" x="475" y="306">Her kaynak kuralı: yalnız bütün kaynakları görebilen görür</text>
    </svg>
  </DiagramFrame>
</template>
