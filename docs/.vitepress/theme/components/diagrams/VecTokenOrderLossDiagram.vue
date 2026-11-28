<template>
  <DiagramFrame caption="Token vektörlerinin ortalaması sırayı siler. Aynı dört parçadan oluşan iki cümle, sıraları farklı olsa da aynı ortalamayı verir. Konum vektörleri eklense bile iki cümlede aynı token'lar ve aynı konumlar kullanıldığı için ortalama değişmez. Sayılar sayfadaki koddan alındı.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="vca15-title vca15-desc">
      <title id="vca15-title">Ortalama alınca sıra kaybolur</title>
      <desc id="vca15-desc">Üstte önce, ödeme, sonra, kargo parçaları; altta önce, kargo, sonra, ödeme parçaları. Her satırın dört parçası okla bir ortalama kutusuna gider. İki ortalama kutusu da sağdaki aynı vektöre bağlanır: eksi 0,02, eksi 0,34, 0,01, 0,03. Altta konum eklense de ortalama değişmez notu var.</desc>
      <defs>
        <marker id="vca15-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="16" y="30" width="70" height="34" rx="4" />
      <text class="t-sm" x="51" y="47">önce</text>
      <rect class="n-info" x="92" y="30" width="70" height="34" rx="4" />
      <text class="t-sm t-on-info" x="127" y="47">ödeme</text>
      <rect class="n" x="168" y="30" width="70" height="34" rx="4" />
      <text class="t-sm" x="203" y="47">sonra</text>
      <rect class="n-tip" x="244" y="30" width="70" height="34" rx="4" />
      <text class="t-sm t-on-tip" x="279" y="47">kargo</text>

      <rect class="n" x="16" y="140" width="70" height="34" rx="4" />
      <text class="t-sm" x="51" y="157">önce</text>
      <rect class="n-tip" x="92" y="140" width="70" height="34" rx="4" />
      <text class="t-sm t-on-tip" x="127" y="157">kargo</text>
      <rect class="n" x="168" y="140" width="70" height="34" rx="4" />
      <text class="t-sm" x="203" y="157">sonra</text>
      <rect class="n-info" x="244" y="140" width="70" height="34" rx="4" />
      <text class="t-sm t-on-info" x="279" y="157">ödeme</text>

      <path class="l" d="M314 47 H346" marker-end="url(#vca15-ah)" />
      <path class="l" d="M314 157 H346" marker-end="url(#vca15-ah)" />

      <rect class="n-strong" x="350" y="27" width="110" height="40" rx="6" />
      <text class="t-sm t-b" x="405" y="47">ortalama</text>
      <rect class="n-strong" x="350" y="137" width="110" height="40" rx="6" />
      <text class="t-sm t-b" x="405" y="157">ortalama</text>

      <path class="l" d="M460 47 H490 V92 H512" marker-end="url(#vca15-ah)" />
      <path class="l" d="M460 157 H490 V112 H512" marker-end="url(#vca15-ah)" />

      <rect class="n-danger" x="516" y="80" width="190" height="44" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="611" y="96">[−0,02 −0,34 0,01 0,03]</text>
      <text class="t-xs t-b t-on-danger" x="611" y="113">iki cümle, tek vektör</text>

      <text class="t-xs t-muted" x="165" y="104">aynı parçalar, farklı sıra</text>
      <text class="t-xs t-muted" x="360" y="214">konum vektörleri eklense de toplam aynı kalır: ortalama yine değişmez</text>
    </svg>
  </DiagramFrame>
</template>
