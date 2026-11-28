<template>
  <DiagramFrame caption="Örnekleme, 0 ile 1 arasındaki bir çizgiyi kelimelerin olasılıkları kadar parçaya bölmek gibidir. 0 ile 1 arasında rastgele bir r sayısı çekilir ve r hangi parçaya düşerse o kelime seçilir. Geniş parçaya düşmek daha olasıdır, ama dar parçalar da seçilebilir.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="lmg2-title lmg2-desc">
      <title id="lmg2-title">Birikimli olasılık çizgisi üzerinde rastgele seçim</title>
      <desc id="lmg2-desc">0'dan 1'e uzanan yatay bir çubuk sekiz parçaya bölünmüş: güzel 0.406, sıcak 0.246, soğuk 0.149 ve toplamı 0.198 olan beş küçük parça. Üstten inen bir ok r = 0.639 noktasını gösterir; bu nokta sıcak parçasının içindedir.</desc>
      <defs>
        <marker id="lmg2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="40" y="80" width="260" height="50" rx="2" />
      <rect class="n-accent" x="300" y="80" width="157.7" height="50" rx="2" />
      <rect class="n" x="457.6" y="80" width="95.6" height="50" rx="2" />
      <rect class="n-strong" x="553.3" y="80" width="52.5" height="50" rx="2" />
      <rect class="n-strong" x="605.8" y="80" width="35.2" height="50" rx="2" />
      <rect class="n-strong" x="641" y="80" width="21.3" height="50" rx="2" />
      <rect class="n-strong" x="662.3" y="80" width="12.9" height="50" rx="2" />
      <rect class="n-strong" x="675.2" y="80" width="4.8" height="50" rx="2" />
      <text class="t-b" x="170" y="98">güzel</text>
      <text class="t-xs t-muted" x="170" y="116">0.406</text>
      <text class="t-b t-on-accent" x="378.8" y="98">sıcak</text>
      <text class="t-xs t-on-accent" x="378.8" y="116">0.246</text>
      <text class="t-b" x="505.5" y="98">soğuk</text>
      <text class="t-xs t-muted" x="505.5" y="116">0.149</text>
      <path class="l l-thin" d="M553.3 140 V148 H680.0 V140" />
      <text class="t-xs t-muted" x="616.6" y="162">diğer 5 kelime</text>
      <text class="t-xs t-muted" x="616.6" y="178">toplam 0.198</text>
      <text class="t-sm t-b t-accent" x="448.96" y="22">r = 0.639</text>
      <path class="l-accent" d="M449.0 32 V76" marker-end="url(#lmg2-ah)" />
      <path class="l l-thin" d="M40.0 140 V146" />
      <path class="l l-thin" d="M300.0 140 V146" />
      <path class="l l-thin" d="M457.6 140 V146" />
      <path class="l l-thin" d="M553.3 140 V146" />
      <path class="l l-thin" d="M680.0 140 V146" />
      <text class="t-xs t-muted" x="40" y="160">0</text>
      <text class="t-xs t-muted" x="300.0" y="160">0.406</text>
      <text class="t-xs t-muted" x="457.649" y="160">0.653</text>
      <text class="t-xs t-muted t-end" x="549.286" y="160">0.802</text>
      <text class="t-xs t-muted" x="680" y="196">1</text>
      <text class="t-sm" x="360" y="212">0.406 ≤ 0.639 &lt; 0.653 olduğu için seçilen kelime: sıcak</text>
    </svg>
  </DiagramFrame>
</template>
