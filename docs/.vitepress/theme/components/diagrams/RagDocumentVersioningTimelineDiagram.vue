<template>
  <DiagramFrame caption="İzin yönetmeliğinin üç sürümünün geçerlilik aralıkları. Her aralık başlangıç gününü içerir, bitiş gününü içermez; böylece her gün tam olarak bir sürüm geçerlidir. Dikey çizgiler üç sorunun tarihini gösterir: 2025 ortası için sürüm 2, bugün için sürüm 3, Şubat 2027 için henüz yürürlüğe girmemiş sürüm 4 geçerlidir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r04m-title r04m-desc">
      <title id="r04m-title">Sürümlerin geçerlilik aralıkları ve soru tarihi</title>
      <desc id="r04m-desc">2024'ten 2028'e bir zaman ekseni. Sürüm 2 2024 başından 2026 başına, sürüm 3 2026 başından 2027 başına, sürüm 4 2027 başından itibaren geçerli. Üç dikey çizgi: 1 Haziran 2025 sürüm 2'yi, bugün olan 4 Aralık 2026 sürüm 3'ü, 1 Şubat 2027 sürüm 4'ü keser.</desc>

      <text class="t-xs t-muted t-start" x="60" y="22">geçerlilik aralığı: başlangıç ≤ t &lt; bitiş</text>

      <rect class="n-plain" x="60" y="40" width="310" height="30" rx="4" />
      <text class="t-xs" x="215" y="55">sürüm 2 · iki hafta önce</text>
      <rect class="n-tip" x="370" y="80" width="155" height="30" rx="4" />
      <text class="t-xs t-on-tip" x="447" y="95">sürüm 3 · on iş günü</text>
      <rect class="n-info" x="525" y="120" width="155" height="30" rx="4" />
      <text class="t-xs t-on-info" x="602" y="135">sürüm 4 · beş iş günü</text>
      <text class="t-xs t-muted t-start" x="684" y="135">→</text>

      <path class="l-axis" d="M60 180 H680" />
      <path class="l l-thin" d="M60 174 V186 M215 174 V186 M370 174 V186 M525 174 V186 M680 174 V186" />
      <text class="t-xs t-muted" x="60" y="198">2024</text>
      <text class="t-xs t-muted" x="215" y="198">2025</text>
      <text class="t-xs t-muted" x="370" y="198">2026</text>
      <text class="t-xs t-muted" x="525" y="198">2027</text>
      <text class="t-xs t-muted" x="680" y="198">2028</text>

      <path class="l l-dash" d="M280 34 V180" />
      <path class="l-accent l-dash" d="M513 34 V180" />
      <path class="l l-dash" d="M538 34 V180" />

      <text class="t-xs" x="280" y="222">1 Haziran 2025 → sürüm 2</text>
      <text class="t-xs t-b t-accent t-end" x="506" y="246">bugün, 4 Aralık 2026 → sürüm 3</text>
      <text class="t-xs t-start" x="546" y="222">1 Şubat 2027 → sürüm 4</text>
    </svg>
  </DiagramFrame>
</template>
