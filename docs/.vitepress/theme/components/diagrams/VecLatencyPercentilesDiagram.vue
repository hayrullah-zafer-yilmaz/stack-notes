<template>
  <DiagramFrame caption="Bu sayfadaki benzetimden 10.000 isteğin süre dağılımı (2 ms'lik dilimler). İsteklerin çoğu 2 ile 8 ms arasında biter; ama yaklaşık %2'si, örneğin önbellek kaçırma ya da bir duraklama yüzünden, 20 ile 65 ms arasına düşer. Ortanca (p50) bu kuyruğu hiç görmez, ortalama onu biraz yansıtır, p99 ise doğrudan kuyruğun içindedir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vcg13-title vcg13-desc">
      <title id="vcg13-title">Gecikme dağılımı ve yüzdelik dilimler</title>
      <desc id="vcg13-desc">Bir histogram: solda 3 ile 8 milisaniye arasında yüksek bir tepe, sağda 20 ile 65 milisaniye arasında çok alçak, uzun bir kuyruk. Dikey çizgiler: p50 4,5 ms, ortalama 5,6 ms, p95 7,9 ms, p99 45,7 ms.</desc>
      <path class="l-axis" d="M70 230 H690" />
      <rect class="n-info" x="71.0" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="88.7" y="107.8" width="15.7" height="122.2" />
      <rect class="n-info" x="106.4" y="60.0" width="15.7" height="170.0" />
      <rect class="n-info" x="124.1" y="180.2" width="15.7" height="49.8" />
      <rect class="n-info" x="141.9" y="222.1" width="15.7" height="7.9" />
      <rect class="n-info" x="159.6" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="177.3" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="195.0" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="265.9" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="283.6" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="301.3" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="319.0" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="336.7" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="354.4" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="372.1" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="389.9" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="407.6" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="425.3" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="443.0" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="460.7" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="478.4" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="496.1" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="513.9" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="531.6" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="549.3" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="567.0" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="584.7" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="602.4" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="620.1" y="228.0" width="15.7" height="2.0" />
      <rect class="n-info" x="637.9" y="228.0" width="15.7" height="2.0" />
      <text class="t-xs t-muted" x="70" y="244">0</text>
      <text class="t-xs t-muted" x="159" y="244">10</text>
      <text class="t-xs t-muted" x="247" y="244">20</text>
      <text class="t-xs t-muted" x="336" y="244">30</text>
      <text class="t-xs t-muted" x="424" y="244">40</text>
      <text class="t-xs t-muted" x="513" y="244">50</text>
      <text class="t-xs t-muted" x="601" y="244">60</text>
      <text class="t-xs t-muted" x="690" y="244">70</text>
      <text class="t-xs t-muted" x="380" y="264">istek süresi (ms)</text>
      <text class="t-xs t-muted t-start" x="20" y="20">istek sayısı</text>
      <path class="l-tip l-dash" d="M110 34 V230" />
      <path class="l-tip l-thin" d="M110 44 H194" />
      <text class="t-xs t-b t-tip t-start" x="200" y="44">p50 4,5 ms</text>
      <path class="l l-dash" d="M119 34 V230" />
      <path class="l l-thin" d="M119 64 H194" />
      <text class="t-xs t-b t-muted t-start" x="200" y="64">ortalama 5,6 ms</text>
      <path class="l-warn l-dash" d="M140 34 V230" />
      <path class="l-warn l-thin" d="M140 84 H194" />
      <text class="t-xs t-b t-warn t-start" x="200" y="84">p95 7,9 ms</text>
      <path class="l-danger l-dash" d="M475 34 V230" />
      <text class="t-xs t-b t-danger t-start" x="481" y="44">p99 45,7 ms</text>
      <text class="t-xs t-start" x="283" y="202">kuyruk: isteklerin yaklaşık %2'si</text>
    </svg>
  </DiagramFrame>
</template>
