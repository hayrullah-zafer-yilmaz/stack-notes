<template>
  <DiagramFrame caption="Dağıt-topla: koordinatör sorguyu her parçaya gönderir, her parça kendi içindeki en yakın k sonucu uzaklıklarıyla döndürür, koordinatör bu listeleri birleştirip genel en iyi k'yı seçer. Bu örnekte en yakın üç vektörün üçü de parça 2'de. Her parçadan k = 3 yerine yalnızca k / n = 1 sonuç istenseydi e ve f hiç koordinatöre ulaşmaz, sonuç d, j, g olurdu.">
    <svg viewBox="0 0 720 420" role="img" aria-labelledby="vch3-title vch3-desc">
      <title id="vch3-title">Dağıt-topla ile dağıtık vektör araması</title>
      <desc id="vch3-desc">Üstte koordinatör kutusu, dört parçaya oklarla sorgu ve k = 3 gönderir. Her parça kutusunda kendi en iyi üç sonucu ve uzaklıkları yazar. Parça 2'nin sonuçları d 0,10, e 0,12 ve f 0,15'tir ve vurgulanmıştır. Parçalardan aşağıya oklar birleştirme kutusuna iner. En altta sonuç kutusu: d, e, f. Altta bir uyarı: her parçadan bir sonuç istenseydi sonuç d, j, g olurdu.</desc>
      <defs>
        <marker id="vch3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="220" y="14" width="280" height="50" rx="6" />
      <text class="t-sm t-b" x="360" y="32">Koordinatör</text>
      <text class="t-xs t-mono" x="360" y="50">sorgu vektörü, k = 3</text>

      <path class="l" d="M300 64 V82 H90 V110" marker-end="url(#vch3-ah)" />
      <path class="l" d="M340 64 V96 H270 V110" marker-end="url(#vch3-ah)" />
      <path class="l" d="M380 64 V96 H450 V110" marker-end="url(#vch3-ah)" />
      <path class="l" d="M420 64 V82 H630 V110" marker-end="url(#vch3-ah)" />
      <text class="t-xs t-muted t-start" x="530" y="100">dağıt</text>

      <rect class="n" x="10" y="114" width="160" height="104" rx="6" />
      <text class="t-sm t-b" x="90" y="132">Parça 1</text>
      <text class="t-xs t-mono" x="90" y="156">a  0,40</text>
      <text class="t-xs t-mono" x="90" y="176">b  0,52</text>
      <text class="t-xs t-mono" x="90" y="196">c  0,61</text>

      <rect class="n-accent" x="190" y="114" width="160" height="104" rx="6" />
      <text class="t-sm t-b t-on-accent" x="270" y="132">Parça 2</text>
      <text class="t-xs t-mono t-on-accent" x="270" y="156">d  0,10</text>
      <text class="t-xs t-mono t-on-accent" x="270" y="176">e  0,12</text>
      <text class="t-xs t-mono t-on-accent" x="270" y="196">f  0,15</text>

      <rect class="n" x="370" y="114" width="160" height="104" rx="6" />
      <text class="t-sm t-b" x="450" y="132">Parça 3</text>
      <text class="t-xs t-mono" x="450" y="156">g  0,33</text>
      <text class="t-xs t-mono" x="450" y="176">h  0,47</text>
      <text class="t-xs t-mono" x="450" y="196">i  0,58</text>

      <rect class="n" x="550" y="114" width="160" height="104" rx="6" />
      <text class="t-sm t-b" x="630" y="132">Parça 4</text>
      <text class="t-xs t-mono" x="630" y="156">j  0,29</text>
      <text class="t-xs t-mono" x="630" y="176">m  0,44</text>
      <text class="t-xs t-mono" x="630" y="196">n  0,70</text>

      <path class="l" d="M90 218 V236 H300 V252" marker-end="url(#vch3-ah)" />
      <path class="l" d="M270 218 V252" marker-end="url(#vch3-ah)" />
      <path class="l" d="M450 218 V252" marker-end="url(#vch3-ah)" />
      <path class="l" d="M630 218 V236 H420 V252" marker-end="url(#vch3-ah)" />
      <text class="t-xs t-muted t-start" x="530" y="248">topla</text>

      <rect class="n-strong" x="200" y="256" width="320" height="50" rx="6" />
      <text class="t-sm t-b" x="360" y="274">Koordinatör: birleştir</text>
      <text class="t-xs t-mono" x="360" y="292">12 aday içinden en küçük 3 uzaklık</text>

      <path class="l" d="M360 306 V324" marker-end="url(#vch3-ah)" />
      <rect class="n-tip" x="220" y="328" width="280" height="40" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="360" y="348">sonuç: d 0,10 · e 0,12 · f 0,15</text>

      <text class="t-xs t-warn" x="360" y="396">her parçadan yalnızca 1 sonuç istenseydi: d 0,10 · j 0,29 · g 0,33 (e ve f kaybolur)</text>
    </svg>
  </DiagramFrame>
</template>
