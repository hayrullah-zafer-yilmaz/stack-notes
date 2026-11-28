<template>
  <DiagramFrame caption="Dolu noktalar çıktısı 1, boş noktalar çıktısı 0 olan girdilerdir. VE işleminde tek bir doğru dolu noktayı diğerlerinden ayırır, bu yüzden tek bir algılayıcı onu öğrenebilir. YA DA HARİÇ işleminde dolu noktalar çaprazdadır. Hiçbir tek doğru onları ayıramaz; en az iki doğruya, yani gizli katmanlı bir ağa ihtiyaç vardır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yzb7-title yzb7-desc">
      <title id="yzb7-title">Doğrusal ayrılabilirlik: VE ve YA DA HARİÇ</title>
      <desc id="yzb7-desc">İki grafik yan yana. Solda VE işlemi: yalnızca (1,1) noktası dolu; kesikli tek bir doğru onu diğer üç noktadan ayırır. Sağda YA DA HARİÇ işlemi: (0,1) ve (1,0) dolu, (0,0) ve (1,1) boş. Dolu noktaları ayırmak için iki kesikli doğru gerekir.</desc>

      <text class="t-b" x="165" y="24">VE (AND)</text>
      <path class="l-axis" d="M60 250 H300" />
      <path class="l-axis" d="M60 250 V60" />
      <text class="t-xs t-muted" x="312" y="250">x₁</text>
      <text class="t-xs t-muted" x="60" y="48">x₂</text>
      <circle class="dot" cx="90" cy="230" r="9" />
      <text class="t-xs t-muted" x="90" y="208">(0,0)</text>
      <circle class="dot" cx="90" cy="90" r="9" />
      <text class="t-xs t-muted" x="90" y="68">(0,1)</text>
      <circle class="dot" cx="250" cy="230" r="9" />
      <text class="t-xs t-muted" x="250" y="208">(1,0)</text>
      <circle class="dot-accent" cx="250" cy="90" r="9" />
      <text class="t-xs t-muted" x="250" y="68">(1,1)</text>
      <path class="l-tip l-dash" d="M138.0 62.0 L282.0 188.0" />
      <text class="t-sm t-tip" x="165" y="282">Tek doğru yeter ✓</text>

      <text class="t-b" x="525" y="24">YA DA HARİÇ (XOR)</text>
      <path class="l-axis" d="M420 250 H660" />
      <path class="l-axis" d="M420 250 V60" />
      <text class="t-xs t-muted" x="672" y="250">x₁</text>
      <text class="t-xs t-muted" x="420" y="48">x₂</text>
      <circle class="dot" cx="450" cy="230" r="9" />
      <text class="t-xs t-muted" x="450" y="208">(0,0)</text>
      <circle class="dot-accent" cx="450" cy="90" r="9" />
      <text class="t-xs t-muted" x="450" y="68">(0,1)</text>
      <circle class="dot-accent" cx="610" cy="230" r="9" />
      <text class="t-xs t-muted" x="610" y="208">(1,0)</text>
      <circle class="dot" cx="610" cy="90" r="9" />
      <text class="t-xs t-muted" x="610" y="68">(1,1)</text>
      <path class="l-danger l-dash" d="M426.0 139.0 L551.0 248.0" />
      <path class="l-danger l-dash" d="M506.0 69.0 L634.0 181.0" />
      <text class="t-sm t-danger" x="525" y="282">Tek doğru yetmez; iki doğru gerekir ✗</text>
    </svg>
  </DiagramFrame>
</template>
