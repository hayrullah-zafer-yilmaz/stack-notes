<template>
  <DiagramFrame caption="Açıklama yöntemlerini iki soruyla sınıflandırabilirsiniz. Açıklama modelin kendi yapısından mı geliyor, yoksa model eğitildikten sonra ayrı bir araçla mı üretiliyor? Tek bir kararı mı açıklıyor, yoksa modelin genel davranışını mı?">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="yzi7-title yzi7-desc">
      <title id="yzi7-title">Açıklama yöntemlerinin iki boyutu</title>
      <desc id="yzi7-desc">İki satır ve iki sütunlu tablo. Satırlar yapısı gereği yorumlanabilir modeller ve sonradan açıklama; sütunlar yerel ve genel açıklama. Hücrelerde örnek yöntemler yazar.</desc>

      <rect class="n-strong" x="190" y="12" width="255" height="48" rx="6" />
      <text class="t-b" x="317" y="30">Yerel açıklama</text>
      <text class="t-xs t-muted" x="317" y="48">tek bir karar neden böyle?</text>

      <rect class="n-strong" x="455" y="12" width="255" height="48" rx="6" />
      <text class="t-b" x="582" y="30">Genel açıklama</text>
      <text class="t-xs t-muted" x="582" y="48">model genelde neye bakıyor?</text>

      <rect class="n-strong" x="10" y="70" width="170" height="88" rx="6" />
      <text class="t-b" x="95" y="100">Yapısı gereği</text>
      <text class="t-xs t-muted" x="95" y="120">intrinsic</text>
      <text class="t-xs t-muted" x="95" y="136">model kendini anlatır</text>

      <rect class="n-strong" x="10" y="168" width="170" height="88" rx="6" />
      <text class="t-b" x="95" y="198">Sonradan</text>
      <text class="t-xs t-muted" x="95" y="218">post-hoc</text>
      <text class="t-xs t-muted" x="95" y="234">ayrı bir araç açıklar</text>

      <rect class="n-tip" x="190" y="70" width="255" height="88" rx="6" />
      <text class="t-sm t-on-tip" x="317" y="96">doğrusal modelde bir kararın</text>
      <text class="t-sm t-on-tip" x="317" y="114">özellik katkıları,</text>
      <text class="t-sm t-on-tip" x="317" y="132">karar ağacında izlenen yol</text>

      <rect class="n-tip" x="455" y="70" width="255" height="88" rx="6" />
      <text class="t-sm t-on-tip" x="582" y="96">doğrusal modelin ağırlıkları,</text>
      <text class="t-sm t-on-tip" x="582" y="114">karar ağacının bütün</text>
      <text class="t-sm t-on-tip" x="582" y="132">kuralları</text>

      <rect class="n-info" x="190" y="168" width="255" height="88" rx="6" />
      <text class="t-sm t-on-info" x="317" y="194">LIME, tek örnek için SHAP,</text>
      <text class="t-sm t-on-info" x="317" y="212">karşı olgusal açıklama,</text>
      <text class="t-sm t-on-info" x="317" y="230">görüntüde önem haritası</text>

      <rect class="n-info" x="455" y="168" width="255" height="88" rx="6" />
      <text class="t-sm t-on-info" x="582" y="194">permütasyon önemi,</text>
      <text class="t-sm t-on-info" x="582" y="212">SHAP özet grafikleri,</text>
      <text class="t-sm t-on-info" x="582" y="230">basit vekil model</text>
    </svg>
  </DiagramFrame>
</template>
