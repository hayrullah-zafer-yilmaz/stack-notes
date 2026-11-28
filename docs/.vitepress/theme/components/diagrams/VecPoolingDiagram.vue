<template>
  <DiagramFrame caption="Havuzlama, token vektörlerini tek bir cümle vektörüne indirir. Örnekte üç gerçek token ve iki dolgu token'ı var; dikkat maskesi dolguları işaretler. Ortalama ve en büyük değer havuzlaması yalnızca gerçek token'ları kullanır, CLS havuzlaması ilk token'ın vektörünü alır. Sayılar sayfadaki koddan alındı.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vca19-title vca19-desc">
      <title id="vca19-title">Ortalama, en büyük değer ve CLS havuzlaması</title>
      <desc id="vca19-desc">Solda beş satırlık bir tablo: üç gerçek token vektörü ve iki sıfırlardan oluşan dolgu vektörü; yanlarında maske değerleri 1, 1, 1, 0, 0. Sağda üç sonuç kutusu: ortalama havuzlama 0,8, 0,133, 0,1; en büyük değer 0,9, 0,3, 0,2; CLS 0,9, 0,1, 0,0. En altta maskesiz ortalamanın 0,48, 0,08, 0,06 verdiği bir uyarı kutusu var.</desc>
      <defs>
        <marker id="vca19-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="150" y="22">token vektörleri</text>
      <text class="t-sm t-b" x="282" y="22">maske</text>

      <rect class="n-accent" x="40" y="36" width="220" height="30" rx="4" />
      <text class="t-xs t-mono t-on-accent t-start" x="50" y="51">[CLS]</text>
      <text class="t-sm t-mono t-on-accent t-end" x="250" y="51">0,9  0,1  0,0</text>
      <rect class="n-info" x="40" y="70" width="220" height="30" rx="4" />
      <text class="t-xs t-mono t-on-info t-start" x="50" y="85">token 2</text>
      <text class="t-sm t-mono t-on-info t-end" x="250" y="85">0,7  0,3  0,2</text>
      <rect class="n-info" x="40" y="104" width="220" height="30" rx="4" />
      <text class="t-xs t-mono t-on-info t-start" x="50" y="119">token 3</text>
      <text class="t-sm t-mono t-on-info t-end" x="250" y="119">0,8  0,0  0,1</text>
      <rect class="n-ghost" x="40" y="138" width="220" height="30" rx="4" />
      <text class="t-xs t-mono t-muted t-start" x="50" y="153">dolgu</text>
      <text class="t-sm t-mono t-muted t-end" x="250" y="153">0,0  0,0  0,0</text>
      <rect class="n-ghost" x="40" y="172" width="220" height="30" rx="4" />
      <text class="t-xs t-mono t-muted t-start" x="50" y="187">dolgu</text>
      <text class="t-sm t-mono t-muted t-end" x="250" y="187">0,0  0,0  0,0</text>

      <text class="t-sm t-mono t-b" x="282" y="51">1</text>
      <text class="t-sm t-mono t-b" x="282" y="85">1</text>
      <text class="t-sm t-mono t-b" x="282" y="119">1</text>
      <text class="t-sm t-mono t-muted" x="282" y="153">0</text>
      <text class="t-sm t-mono t-muted" x="282" y="187">0</text>

      <path class="l" d="M304 85 H340 V58 H396" marker-end="url(#vca19-ah)" />
      <path class="l" d="M304 102 H396" marker-end="url(#vca19-ah)" />
      <path class="l" d="M304 119 H340 V146 H396" marker-end="url(#vca19-ah)" />

      <rect class="n-tip" x="400" y="38" width="300" height="40" rx="6" />
      <text class="t-sm t-b t-on-tip t-start" x="414" y="58">ortalama</text>
      <text class="t-sm t-mono t-on-tip t-end" x="688" y="58">[0,8  0,133  0,1]</text>
      <rect class="n" x="400" y="82" width="300" height="40" rx="6" />
      <text class="t-sm t-b t-start" x="414" y="102">en büyük değer</text>
      <text class="t-sm t-mono t-end" x="688" y="102">[0,9  0,3  0,2]</text>
      <rect class="n" x="400" y="126" width="300" height="40" rx="6" />
      <text class="t-sm t-b t-start" x="414" y="146">CLS (ilk token)</text>
      <text class="t-sm t-mono t-end" x="688" y="146">[0,9  0,1  0,0]</text>

      <rect class="n-warn" x="40" y="230" width="660" height="50" rx="6" />
      <text class="t-sm t-b t-on-warn" x="370" y="247">maske unutulursa: dolgular da ortalamaya girer</text>
      <text class="t-sm t-mono t-on-warn" x="370" y="266">[0,48  0,08  0,06]  ← aynı cümle, grubun uzunluğuna göre farklı vektör</text>
    </svg>
  </DiagramFrame>
</template>
