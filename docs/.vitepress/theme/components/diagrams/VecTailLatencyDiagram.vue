<template>
  <DiagramFrame caption="Her parça isteklerin yalnızca %1'inde yavaş (1 saniye) cevap versin. Sorgu bütün parçaları beklediği için, en az bir parçanın yavaş kalma olasılığı 1 − 0,99^n olur (n parça sayısı) ve parça sayısıyla hızla büyür. 100 parçada sorguların %63'ü bir saniyeyi aşar. Bu, Dean ve Barroso'nun 2013'teki 'The Tail at Scale' makalesindeki örnektir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vch4-title vch4-desc">
      <title id="vch4-title">Kuyruk gecikmesinin parça sayısıyla büyümesi</title>
      <desc id="vch4-desc">Dört çubuklu grafik. Yatay eksende parça sayısı: 1, 10, 50 ve 100. Dikey eksende sorgunun yavaş kalma olasılığı. Değerler sırasıyla yüzde 1,0, yüzde 9,6, yüzde 39,5 ve yüzde 63,4.</desc>

      <path class="l-thin l-dash" d="M90 190 H690" />
      <path class="l-thin l-dash" d="M90 140 H690" />
      <path class="l-thin l-dash" d="M90 90 H690" />
      <path class="l-thin l-dash" d="M90 40 H690" />
      <text class="t-xs t-muted t-end" x="82" y="240">%0</text>
      <text class="t-xs t-muted t-end" x="82" y="190">%25</text>
      <text class="t-xs t-muted t-end" x="82" y="140">%50</text>
      <text class="t-xs t-muted t-end" x="82" y="90">%75</text>
      <text class="t-xs t-muted t-end" x="82" y="40">%100</text>

      <rect class="n-tip" x="125" y="238" width="80" height="2" />
      <rect class="n-info" x="275" y="220.8" width="80" height="19.2" />
      <rect class="n-warn" x="425" y="161" width="80" height="79" />
      <rect class="n-danger" x="575" y="113.2" width="80" height="126.8" />

      <text class="t-sm t-b" x="165" y="224">%1,0</text>
      <text class="t-sm t-b" x="315" y="206">%9,6</text>
      <text class="t-sm t-b" x="465" y="147">%39,5</text>
      <text class="t-sm t-b" x="615" y="99">%63,4</text>

      <path class="l-axis" d="M90 240 H690" />
      <path class="l-axis" d="M90 240 V30" />

      <text class="t-sm" x="165" y="258">1 parça</text>
      <text class="t-sm" x="315" y="258">10 parça</text>
      <text class="t-sm" x="465" y="258">50 parça</text>
      <text class="t-sm" x="615" y="258">100 parça</text>
      <text class="t-xs t-muted" x="390" y="284">sorgunun en az bir yavaş parçayı beklemesi olasılığı</text>
    </svg>
  </DiagramFrame>
</template>
