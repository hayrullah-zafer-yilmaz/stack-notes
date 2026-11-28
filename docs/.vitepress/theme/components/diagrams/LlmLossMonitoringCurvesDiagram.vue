<template>
  <DiagramFrame caption="Kayıp eğrilerinin dört tipik görünümü. Düz çizgi eğitim kaybı, kesikli çizgi doğrulama kaybıdır. Sağlıklı bir eğitimde ikisi birlikte iner. Aşırı öğrenmede eğitim kaybı inmeye devam ederken doğrulama kaybı yükselir. Platoda ikisi de uzun süre yerinde sayar. Sıçramada eğitim kaybı birkaç adım içinde fırlar. Eğriler şematiktir.">
    <svg viewBox="0 0 720 456" role="img" aria-labelledby="lmq3-title lmq3-desc">
      <title id="lmq3-title">Kayıp eğrilerini okumak: dört tipik görünüm</title>
      <desc id="lmq3-desc">İkiye iki dört küçük grafik. Her grafikte yatay eksen adım, düz çizgi eğitim kaybı, kesikli çizgi doğrulama kaybıdır. Sol üstte iki eğri birlikte iner. Sağ üstte eğitim kaybı inerken doğrulama kaybı bir en düşük noktadan sonra yükselir; o nokta en iyi nokta olarak işaretlidir. Sol altta iki eğri de kısa bir düşüşten sonra yatay kalır. Sağ altta eğitim kaybında dar bir sıçrama vardır.</desc>

      <path class="l-accent" d="M200 18 H236" />
      <text class="t-xs t-start" x="244" y="18">eğitim kaybı</text>
      <path class="l-info l-dash" d="M380 18 H416" />
      <text class="t-xs t-start" x="424" y="18">doğrulama kaybı</text>

      <rect class="n-plain" x="20" y="36" width="330" height="195" rx="6" />
      <text class="t-sm t-b" x="185" y="56">Sağlıklı: ikisi birlikte iniyor</text>
      <path class="l-axis" d="M50 76 V206 H330" />
      <text class="t-xs t-muted t-end" x="330" y="219">adım</text>
      <path class="l-info l-dash" d="M60 100 C110 168, 180 182, 320 186" />
      <path class="l-accent" d="M60 96 C110 166, 180 186, 320 196" />

      <rect class="n-plain" x="370" y="36" width="330" height="195" rx="6" />
      <text class="t-sm t-b" x="535" y="56">Aşırı öğrenme: aralık açılıyor</text>
      <path class="l-axis" d="M400 76 V206 H680" />
      <text class="t-xs t-muted t-end" x="680" y="219">adım</text>
      <path class="l-info l-dash" d="M410 100 C470 166, 520 176, 560 174 C600 172, 630 156, 670 140" />
      <path class="l-accent" d="M410 96 C470 176, 550 194, 670 200" />
      <circle class="dot-accent" cx="560" cy="174" r="4" />
      <text class="t-xs t-accent" x="560" y="160">en iyi nokta</text>
      <text class="t-xs t-muted" x="645" y="176">aralık</text>
      <text class="t-xs t-muted" x="645" y="188">açılıyor</text>

      <rect class="n-plain" x="20" y="246" width="330" height="195" rx="6" />
      <text class="t-sm t-b" x="185" y="266">Plato: kayıp yerinde sayıyor</text>
      <path class="l-axis" d="M50 286 V416 H330" />
      <text class="t-xs t-muted t-end" x="330" y="429">adım</text>
      <path class="l-info l-dash" d="M60 310 C90 350, 120 362, 160 365 L320 366" />
      <path class="l-accent" d="M60 306 C90 356, 120 371, 160 374 L320 375" />
      <text class="t-xs t-muted" x="240" y="350">uzun süre yatay</text>

      <rect class="n-plain" x="370" y="246" width="330" height="195" rx="6" />
      <text class="t-sm t-b" x="535" y="266">Sıçrama: ani bir tepe</text>
      <path class="l-axis" d="M400 286 V416 H680" />
      <text class="t-xs t-muted t-end" x="680" y="429">adım</text>
      <path class="l-info l-dash" d="M410 310 C450 370, 510 386, 670 394" />
      <path class="l-accent" d="M410 306 C450 366, 510 391, 550 396" />
      <path class="l-danger" d="M550 396 L560 338 L570 388 L578 397" />
      <path class="l-accent" d="M578 397 C 610 400, 640 402, 670 404" />
      <text class="t-xs t-danger" x="560" y="326">sıçrama</text>
    </svg>
  </DiagramFrame>
</template>
