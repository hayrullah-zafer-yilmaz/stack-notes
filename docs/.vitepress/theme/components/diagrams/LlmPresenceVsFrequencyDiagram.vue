<template>
  <DiagramFrame caption="Aynı katsayıyla (α = 0,5) iki cezanın bir token'ın logitinden çıkardığı miktar. Sıklık cezası token her geçtiğinde biraz daha büyür: 0,5, 1,0, 1,5, 2,0. Varlık cezası ilk geçişte bir kez devreye girer ve sonra sabit kalır. Hiç geçmemiş token'a (c = 0) ikisi de dokunmaz.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="lmh5-title lmh5-desc">
      <title id="lmh5-title">Sıklık ve varlık cezasının geçiş sayısına göre büyüklüğü</title>
      <desc id="lmh5-desc">Beş grup çubuk, bir token'ın 0, 1, 2, 3 ve 4 kez geçtiği durumları gösterir. Sıklık cezası çubukları 0, 0,5, 1,0, 1,5 ve 2,0 yüksekliğindedir; merdiven gibi yükselir. Varlık cezası çubukları 0, 0,5, 0,5, 0,5 ve 0,5'tir; düz kalır.</desc>

      <rect class="n-warn" x="380" y="14" width="14" height="14" rx="2" />
      <text class="t-sm t-start" x="400" y="21">sıklık cezası: c × α</text>
      <rect class="n-info" x="555" y="14" width="14" height="14" rx="2" />
      <text class="t-sm t-start" x="575" y="21">varlık cezası: α</text>
      <text class="t-sm t-muted t-start" x="20" y="21">çıkarılan miktar</text>

      <text class="t-xs" x="129" y="210">0</text>
      <text class="t-xs" x="173" y="210">0</text>

      <rect class="n-warn" x="233" y="185" width="36" height="35" />
      <rect class="n-info" x="277" y="185" width="36" height="35" />
      <text class="t-xs t-warn t-b" x="251" y="176">0,5</text>
      <text class="t-xs t-info t-b" x="295" y="176">0,5</text>

      <rect class="n-warn" x="355" y="150" width="36" height="70" />
      <rect class="n-info" x="399" y="185" width="36" height="35" />
      <text class="t-xs t-warn t-b" x="373" y="141">1,0</text>
      <text class="t-xs t-info t-b" x="417" y="176">0,5</text>

      <rect class="n-warn" x="477" y="115" width="36" height="105" />
      <rect class="n-info" x="521" y="185" width="36" height="35" />
      <text class="t-xs t-warn t-b" x="495" y="106">1,5</text>
      <text class="t-xs t-info t-b" x="539" y="176">0,5</text>

      <rect class="n-warn" x="599" y="80" width="36" height="140" />
      <rect class="n-info" x="643" y="185" width="36" height="35" />
      <text class="t-xs t-warn t-b" x="617" y="71">2,0</text>
      <text class="t-xs t-info t-b" x="661" y="176">0,5</text>

      <path class="l-axis" d="M96 220 H700" />

      <text class="t-b" x="151" y="240">c = 0</text>
      <text class="t-b" x="273" y="240">c = 1</text>
      <text class="t-b" x="395" y="240">c = 2</text>
      <text class="t-b" x="517" y="240">c = 3</text>
      <text class="t-b" x="639" y="240">c = 4</text>
      <text class="t-xs t-muted" x="395" y="264">c: token'ın şimdiye kadar kaç kez geçtiği</text>
    </svg>
  </DiagramFrame>
</template>
