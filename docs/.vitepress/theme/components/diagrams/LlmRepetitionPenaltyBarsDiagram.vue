<template>
  <DiagramFrame caption="Altı token'lık oyuncak sözlükte tekrar cezasından (θ = 1,2) önce ve sonra olasılıklar. Daha önce geçen token'ların (çok, güzel, sıcak, kahve) logitleri cezalandırılır. En büyük kayıp çok'tadır; ilk sıra yeni token de'ye geçer. Softmax yeniden normalleştirdiği için güzel ve sıcak gibi cezalı token'ların olasılığı bile biraz artabilir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="lmh1-title lmh1-desc">
      <title id="lmh1-title">Tekrar cezasından önce ve sonra token olasılıkları</title>
      <desc id="lmh1-desc">Altı token için yan yana iki çubuk vardır. çok 0,509'dan 0,391'e düşer, de 0,309'dan 0,405'e çıkar. güzel 0,084'ten 0,087'ye, sıcak 0,056'dan 0,063'e, ama 0,031'den 0,041'e, kahve 0,011'den 0,013'e değişir.</desc>

      <rect class="n" x="430" y="14" width="14" height="14" rx="2" />
      <text class="t-sm t-start" x="450" y="21">cezadan önce</text>
      <rect class="n-accent" x="560" y="14" width="14" height="14" rx="2" />
      <text class="t-sm t-start" x="580" y="21">cezadan sonra</text>

      <rect class="n" x="99" y="77.3" width="34" height="152.7" />
      <rect class="n-accent" x="139" y="112.7" width="34" height="117.3" />
      <text class="t-xs" x="116" y="68">0,509</text>
      <text class="t-xs t-accent t-b" x="156" y="103">0,391</text>

      <rect class="n" x="202" y="137.3" width="34" height="92.7" />
      <rect class="n-accent" x="242" y="108.5" width="34" height="121.5" />
      <text class="t-xs" x="219" y="128">0,309</text>
      <text class="t-xs t-accent t-b" x="259" y="99">0,405</text>

      <rect class="n" x="305" y="204.8" width="34" height="25.2" />
      <rect class="n-accent" x="345" y="203.9" width="34" height="26.1" />
      <text class="t-xs" x="322" y="194">0,084</text>
      <text class="t-xs t-accent t-b" x="362" y="194">0,087</text>

      <rect class="n" x="408" y="213.2" width="34" height="16.8" />
      <rect class="n-accent" x="448" y="211.1" width="34" height="18.9" />
      <text class="t-xs" x="425" y="203">0,056</text>
      <text class="t-xs t-accent t-b" x="465" y="201">0,063</text>

      <rect class="n" x="511" y="220.7" width="34" height="9.3" />
      <rect class="n-accent" x="551" y="217.7" width="34" height="12.3" />
      <text class="t-xs" x="528" y="210">0,031</text>
      <text class="t-xs t-accent t-b" x="568" y="207">0,041</text>

      <rect class="n" x="614" y="226.7" width="34" height="3.3" />
      <rect class="n-accent" x="654" y="226.1" width="34" height="3.9" />
      <text class="t-xs" x="631" y="216">0,011</text>
      <text class="t-xs t-accent t-b" x="671" y="216">0,013</text>

      <path class="l-axis" d="M88 230 H700" />

      <text class="t-b" x="136" y="248">çok</text>
      <text class="t-xs t-warn" x="136" y="267">2 kez geçti</text>
      <text class="t-b" x="239" y="248">de</text>
      <text class="t-xs t-tip" x="239" y="267">yeni</text>
      <text class="t-b" x="342" y="248">güzel</text>
      <text class="t-xs t-warn" x="342" y="267">1 kez geçti</text>
      <text class="t-b" x="445" y="248">sıcak</text>
      <text class="t-xs t-warn" x="445" y="267">1 kez geçti</text>
      <text class="t-b" x="548" y="248">ama</text>
      <text class="t-xs t-tip" x="548" y="267">yeni</text>
      <text class="t-b" x="651" y="248">kahve</text>
      <text class="t-xs t-warn" x="651" y="267">3 kez geçti</text>

      <text class="t-sm t-muted t-start" x="20" y="21">olasılık</text>
    </svg>
  </DiagramFrame>
</template>
