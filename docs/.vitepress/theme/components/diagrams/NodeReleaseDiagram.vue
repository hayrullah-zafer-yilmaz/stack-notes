<template>
  <DiagramFrame caption="Node.js sürüm yaşam döngüsü (Node.js projesinin yayımladığı takvime göre; takvim değişebilir). Çift numaralı sürümler Current döneminden sonra Active LTS ve Maintenance LTS dönemlerine geçer. Node.js 27 ile yılda tek ana sürüm modeline geçilir: Ekim'de alfa, Nisan'da çıkış, Ekim'de LTS.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="nr-title nr-desc">
      <title id="nr-title">Node.js sürüm takvimi</title>
      <desc id="nr-desc">2024'ten 2030'a uzanan bir zaman ekseni. Node.js 22, 24 ve 26 için Current, Active LTS ve Maintenance çubukları; Node.js 27 için kesik çizgili alfa, Current ve LTS çubukları. Kasım 2026'da bugünü gösteren dikey bir çizgi.</desc>

      <path class="l-axis" d="M150 44 H690" />
      <text class="t-xs t-muted" x="150" y="30">2024</text>
      <text class="t-xs t-muted" x="236" y="30">2025</text>
      <text class="t-xs t-muted" x="322" y="30">2026</text>
      <text class="t-xs t-muted" x="408" y="30">2027</text>
      <text class="t-xs t-muted" x="494" y="30">2028</text>
      <text class="t-xs t-muted" x="580" y="30">2029</text>
      <text class="t-xs t-muted" x="666" y="30">2030</text>
      <path class="l l-thin l-dash" d="M236 44 V214" />
      <path class="l l-thin l-dash" d="M322 44 V214" />
      <path class="l l-thin l-dash" d="M408 44 V214" />
      <path class="l l-thin l-dash" d="M494 44 V214" />
      <path class="l l-thin l-dash" d="M580 44 V214" />
      <path class="l l-thin l-dash" d="M666 44 V214" />

      <text class="t-sm t-b t-start" x="20" y="77">Node.js 22</text>
      <rect class="n-info" x="171" y="64" width="43" height="26" rx="4" />
      <rect class="n-accent" x="214" y="64" width="86" height="26" rx="4" />
      <rect class="n-tip" x="300" y="64" width="129" height="26" rx="4" />
      <text class="t-xs t-muted t-start" x="436" y="77">Nisan 2027'de biter</text>

      <text class="t-sm t-b t-start" x="20" y="117">Node.js 24</text>
      <rect class="n-info" x="265" y="104" width="35" height="26" rx="4" />
      <rect class="n-accent" x="300" y="104" width="86" height="26" rx="4" />
      <rect class="n-tip" x="386" y="104" width="129" height="26" rx="4" />
      <text class="t-xs t-muted t-start" x="522" y="117">Nisan 2028'de biter</text>

      <text class="t-sm t-b t-start" x="20" y="157">Node.js 26</text>
      <rect class="n-info" x="351" y="144" width="35" height="26" rx="4" />
      <rect class="n-accent" x="386" y="144" width="86" height="26" rx="4" />
      <rect class="n-tip" x="472" y="144" width="129" height="26" rx="4" />
      <text class="t-xs t-muted t-start" x="608" y="157">Nisan 2029</text>

      <text class="t-sm t-b t-start" x="20" y="197">Node.js 27</text>
      <text class="t-xs t-muted t-start" x="20" y="212">yeni model</text>
      <rect class="n-ghost" x="386" y="184" width="43" height="26" rx="4" />
      <text class="t-xs t-muted" x="408" y="197">alfa</text>
      <rect class="n-ghost" x="429" y="184" width="43" height="26" rx="4" />
      <text class="t-xs t-muted" x="451" y="197">Current</text>
      <rect class="n-ghost" x="472" y="184" width="215" height="26" rx="4" />
      <text class="t-xs t-muted" x="580" y="197">LTS · Nisan 2030'a kadar</text>

      <path class="l-accent l-dash" d="M393 40 V218" />
      <text class="t-xs t-b t-accent" x="393" y="228">Kasım 2026</text>

      <rect class="n-info" x="150" y="250" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="170" y="257">Current</text>
      <rect class="n-accent" x="250" y="250" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="270" y="257">Active LTS</text>
      <rect class="n-tip" x="360" y="250" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="380" y="257">Maintenance LTS</text>
      <rect class="n-ghost" x="500" y="250" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="520" y="257">Yeni yıllık model</text>
    </svg>
  </DiagramFrame>
</template>
