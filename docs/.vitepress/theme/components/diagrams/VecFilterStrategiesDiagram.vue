<template>
  <DiagramFrame caption="Filtreyi vektör aramasıyla birleştirmenin üç yolu. Önce filtrelemek doğru sayıda sonuç verir ama uyan kayıt çoksa pahalılaşır. Sonra filtrelemek kolaydır ama seçici bir filtrede sonuç listesini boşaltabilir. Arama sırasında filtrelemek ikisinin arasını bulmaya çalışır; birçok vektör veritabanı bunu yapar ve filtrenin seçiciliğine göre yöntem değiştirir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vce10-title vce10-desc">
      <title id="vce10-title">Önce filtreleme, sonra filtreleme ve arama sırasında filtreleme</title>
      <desc id="vce10-desc">Üç sütun. Önce filtrele: filtreye uyan kimlikler bulunur, yalnız bunlar arasında aranır, k sonuç garanti ama çok kayıt uyarsa pahalı. Sonra filtrele: indeksten ilk N aday alınır, uymayanlar atılır, k'dan az sonuç kalabilir. Arama sırasında: indekste gezinilir, uymayan kayıt sonuca alınmaz ama yol için kullanılır, çoğu zaman k sonuç çıkar.</desc>
      <defs>
        <marker id="vce10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="20" width="210" height="48" rx="6" />
      <text class="t-sm t-b" x="125" y="38">Önce filtrele</text>
      <text class="t-xs t-muted" x="125" y="56">pre-filtering</text>
      <path class="l" d="M125 68 V86" marker-end="url(#vce10-ah)" />
      <rect class="n" x="20" y="90" width="210" height="50" rx="6" />
      <text class="t-sm" x="125" y="108">Filtreye uyan kimlikler</text>
      <text class="t-xs t-muted" x="125" y="126">üst veri indeksinden</text>
      <path class="l" d="M125 140 V158" marker-end="url(#vce10-ah)" />
      <rect class="n" x="20" y="162" width="210" height="50" rx="6" />
      <text class="t-sm" x="125" y="180">Yalnız bunlar arasında ara</text>
      <text class="t-xs t-muted" x="125" y="198">kesin ya da indeksle</text>
      <path class="l" d="M125 212 V230" marker-end="url(#vce10-ah)" />
      <rect class="n-tip" x="20" y="234" width="210" height="50" rx="6" />
      <text class="t-sm t-b t-on-tip" x="125" y="252">k sonuç garanti</text>
      <text class="t-xs t-on-tip" x="125" y="270">çok kayıt uyarsa pahalı</text>

      <rect class="n-strong" x="255" y="20" width="210" height="48" rx="6" />
      <text class="t-sm t-b" x="360" y="38">Sonra filtrele</text>
      <text class="t-xs t-muted" x="360" y="56">post-filtering</text>
      <path class="l" d="M360 68 V86" marker-end="url(#vce10-ah)" />
      <rect class="n" x="255" y="90" width="210" height="50" rx="6" />
      <text class="t-sm" x="360" y="108">İndeksten ilk N aday</text>
      <text class="t-xs t-muted" x="360" y="126">filtreye bakmadan</text>
      <path class="l" d="M360 140 V158" marker-end="url(#vce10-ah)" />
      <rect class="n" x="255" y="162" width="210" height="50" rx="6" />
      <text class="t-sm" x="360" y="180">Uymayanları at</text>
      <text class="t-xs t-muted" x="360" y="198">N adayın içinden</text>
      <path class="l" d="M360 212 V230" marker-end="url(#vce10-ah)" />
      <rect class="n-warn" x="255" y="234" width="210" height="50" rx="6" />
      <text class="t-sm t-b t-on-warn" x="360" y="252">k'dan az kalabilir</text>
      <text class="t-xs t-on-warn" x="360" y="270">seçici filtrede boş bile</text>

      <rect class="n-strong" x="490" y="20" width="210" height="48" rx="6" />
      <text class="t-sm t-b" x="595" y="38">Arama sırasında</text>
      <text class="t-xs t-muted" x="595" y="56">filtered search</text>
      <path class="l" d="M595 68 V86" marker-end="url(#vce10-ah)" />
      <rect class="n" x="490" y="90" width="210" height="50" rx="6" />
      <text class="t-sm" x="595" y="108">İndekste gezin</text>
      <text class="t-xs t-muted" x="595" y="126">ör. HNSW çizgesinde</text>
      <path class="l" d="M595 140 V158" marker-end="url(#vce10-ah)" />
      <rect class="n" x="490" y="162" width="210" height="50" rx="6" />
      <text class="t-sm" x="595" y="180">Uymayanı sonuca alma</text>
      <text class="t-xs t-muted" x="595" y="198">ama yol için kullan</text>
      <path class="l" d="M595 212 V230" marker-end="url(#vce10-ah)" />
      <rect class="n-info" x="490" y="234" width="210" height="50" rx="6" />
      <text class="t-sm t-b t-on-info" x="595" y="252">çoğu zaman k sonuç</text>
      <text class="t-xs t-on-info" x="595" y="270">çok seçici filtrede zorlanır</text>
    </svg>
  </DiagramFrame>
</template>
