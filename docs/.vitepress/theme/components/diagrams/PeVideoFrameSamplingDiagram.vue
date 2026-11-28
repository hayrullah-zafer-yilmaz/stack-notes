<template>
  <DiagramFrame caption="Bir dakikalık videodan iki farklı hızda kare almak. Saniyede bir kare (fps = 1) alındığında 00:31 ile 00:33 arasındaki iki saniyelik olay üç karede görünür. Beş saniyede bir kare (fps = 0,2) alındığında aynı olay iki karenin arasında kalır ve model onu hiç görmez. Daha az kare daha az token demektir, ama hızlı olaylar kaçabilir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="pef6-title pef6-desc">
      <title id="pef6-title">Video karelerini farklı hızlarda örneklemek</title>
      <desc id="pef6-desc">İki zaman çizelgesi 00:00'dan 01:00'a uzanır. Üstteki çizelgede saniyede bir çentik, yani 60 kare vardır. Alttakinde beş saniyede bir çentik, yani 12 kare vardır. 00:31 ile 00:33 arasındaki kısa bir olay vurgulu bir şeritle işaretlidir: üst çizelgede bu şeridin içine üç kare düşer, alt çizelgede hiç kare düşmez.</desc>

      <text class="t-sm t-b t-start" x="60" y="40">fps = 1 (Gemini varsayılanı): saniyede bir kare, 60 kare</text>
      <text class="t-sm t-b t-start" x="60" y="118">fps = 0,2: beş saniyede bir kare, 12 kare</text>

      <rect class="n-warn" x="366" y="54" width="28" height="114" rx="3" />

      <path class="l-axis" d="M60 70 H660" />
      <path class="l l-thin" d="M60 64 V76 M70 64 V76 M80 64 V76 M90 64 V76 M100 64 V76 M110 64 V76 M120 64 V76 M130 64 V76 M140 64 V76 M150 64 V76 M160 64 V76 M170 64 V76 M180 64 V76 M190 64 V76 M200 64 V76 M210 64 V76 M220 64 V76 M230 64 V76 M240 64 V76 M250 64 V76 M260 64 V76 M270 64 V76 M280 64 V76 M290 64 V76 M300 64 V76 M310 64 V76 M320 64 V76 M330 64 V76 M340 64 V76 M350 64 V76 M360 64 V76 M370 64 V76 M380 64 V76 M390 64 V76 M400 64 V76 M410 64 V76 M420 64 V76 M430 64 V76 M440 64 V76 M450 64 V76 M460 64 V76 M470 64 V76 M480 64 V76 M490 64 V76 M500 64 V76 M510 64 V76 M520 64 V76 M530 64 V76 M540 64 V76 M550 64 V76 M560 64 V76 M570 64 V76 M580 64 V76 M590 64 V76 M600 64 V76 M610 64 V76 M620 64 V76 M630 64 V76 M640 64 V76 M650 64 V76 M660 64 V76" />
      <circle class="dot-accent" cx="370" cy="70" r="3.5" />
      <circle class="dot-accent" cx="380" cy="70" r="3.5" />
      <circle class="dot-accent" cx="390" cy="70" r="3.5" />

      <path class="l-axis" d="M60 150 H660" />
      <path class="l" d="M60 142 V158 M110 142 V158 M160 142 V158 M210 142 V158 M260 142 V158 M310 142 V158 M360 142 V158 M410 142 V158 M460 142 V158 M510 142 V158 M560 142 V158 M610 142 V158 M660 142 V158" />

      <text class="t-xs t-muted" x="60" y="178">00:00</text>
      <text class="t-xs t-muted" x="210" y="178">00:15</text>
      <text class="t-xs t-muted" x="510" y="178">00:45</text>
      <text class="t-xs t-muted" x="660" y="178">01:00</text>

      <text class="t-xs t-warn" x="380" y="194">2 saniyelik olay (00:31–00:33)</text>
      <text class="t-xs t-tip t-start" x="402" y="92">3 kare olayı görür</text>
      <text class="t-xs t-danger t-start" x="402" y="132">hiçbir kare olaya düşmez</text>

      <text class="t-xs t-muted" x="360" y="228">Kareler arasında kalan olayı model görmez: hızlı sahnelerde fps'i artırın ya da o bölümü kırpın.</text>
    </svg>
  </DiagramFrame>
</template>
