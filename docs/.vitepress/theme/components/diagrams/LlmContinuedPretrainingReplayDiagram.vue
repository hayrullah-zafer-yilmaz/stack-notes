<template>
  <DiagramFrame caption="Aynı oyuncak model, alan metniyle 30 tur daha eğitiliyor. Üstte yalnızca alan verisi kullanılır: model alanı öğrenir ama genel metindeki kaybı 0.50'den 2.55'e çıkar, yani eskiyi unutur. Altta her tura genel verinin yarısı da karıştırılır: genel kayıp yalnızca 0.79'a çıkar, alan kaybı biraz yüksek kalır. Sayılar sayfadaki Python örneğinin çıktısıdır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="lmm5-title lmm5-desc">
      <title id="lmm5-title">Tekrar verisi olmadan ve tekrar verisiyle sürdürülen ön eğitim</title>
      <desc id="lmm5-desc">İki satır. Üst satırda sekiz veri kutusunun hepsi alan verisidir ve sonuç kutusu genel kaybın 0.50'den 2.55'e çıktığını, alan kaybının 0.46 olduğunu söyler. Alt satırda kutuların bir kısmı genel veridir ve sonuç kutusu genel kaybın 0.79'a çıktığını, alan kaybının 0.52 olduğunu söyler.</desc>
      <defs>
        <marker id="lmm5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="30">Tekrar verisi yok</text>
      <rect class="n-warn" x="20" y="48" width="48" height="36" rx="4" />
      <text class="t-xs t-on-warn" x="44" y="66">alan</text>
      <rect class="n-warn" x="76" y="48" width="48" height="36" rx="4" />
      <text class="t-xs t-on-warn" x="100" y="66">alan</text>
      <rect class="n-warn" x="132" y="48" width="48" height="36" rx="4" />
      <text class="t-xs t-on-warn" x="156" y="66">alan</text>
      <rect class="n-warn" x="188" y="48" width="48" height="36" rx="4" />
      <text class="t-xs t-on-warn" x="212" y="66">alan</text>
      <rect class="n-warn" x="244" y="48" width="48" height="36" rx="4" />
      <text class="t-xs t-on-warn" x="268" y="66">alan</text>
      <rect class="n-warn" x="300" y="48" width="48" height="36" rx="4" />
      <text class="t-xs t-on-warn" x="324" y="66">alan</text>
      <rect class="n-warn" x="356" y="48" width="48" height="36" rx="4" />
      <text class="t-xs t-on-warn" x="380" y="66">alan</text>
      <rect class="n-warn" x="412" y="48" width="48" height="36" rx="4" />
      <text class="t-xs t-on-warn" x="436" y="66">alan</text>
      <path class="l" d="M466 66 H494" marker-end="url(#lmm5-ah)" />
      <rect class="n-danger" x="500" y="40" width="200" height="52" rx="6" />
      <text class="t-sm t-b t-on-danger" x="600" y="58">genel kayıp 0.50 → 2.55</text>
      <text class="t-xs t-on-danger" x="600" y="77">alan kaybı 0.46 · unutma</text>

      <text class="t-sm t-b t-start" x="20" y="130">Genel verinin yarısı tekrar ediliyor</text>
      <rect class="n-warn" x="20" y="148" width="48" height="36" rx="4" />
      <text class="t-xs t-on-warn" x="44" y="166">alan</text>
      <rect class="n-warn" x="76" y="148" width="48" height="36" rx="4" />
      <text class="t-xs t-on-warn" x="100" y="166">alan</text>
      <rect class="n-info" x="132" y="148" width="48" height="36" rx="4" />
      <text class="t-xs t-on-info" x="156" y="166">genel</text>
      <rect class="n-warn" x="188" y="148" width="48" height="36" rx="4" />
      <text class="t-xs t-on-warn" x="212" y="166">alan</text>
      <rect class="n-warn" x="244" y="148" width="48" height="36" rx="4" />
      <text class="t-xs t-on-warn" x="268" y="166">alan</text>
      <rect class="n-info" x="300" y="148" width="48" height="36" rx="4" />
      <text class="t-xs t-on-info" x="324" y="166">genel</text>
      <rect class="n-warn" x="356" y="148" width="48" height="36" rx="4" />
      <text class="t-xs t-on-warn" x="380" y="166">alan</text>
      <rect class="n-warn" x="412" y="148" width="48" height="36" rx="4" />
      <text class="t-xs t-on-warn" x="436" y="166">alan</text>
      <path class="l" d="M466 166 H494" marker-end="url(#lmm5-ah)" />
      <rect class="n-tip" x="500" y="140" width="200" height="52" rx="6" />
      <text class="t-sm t-b t-on-tip" x="600" y="158">genel kayıp 0.50 → 0.79</text>
      <text class="t-xs t-on-tip" x="600" y="177">alan kaybı 0.52 · az unutma</text>

      <text class="t-xs t-muted t-start" x="20" y="218">Kutular, eğitim sırasında modele verilen veri parçalarını temsil eder.</text>
      <text class="t-xs t-muted t-start" x="20" y="236">Kayıp küçükse model o metni iyi tahmin ediyordur.</text>
    </svg>
  </DiagramFrame>
</template>
