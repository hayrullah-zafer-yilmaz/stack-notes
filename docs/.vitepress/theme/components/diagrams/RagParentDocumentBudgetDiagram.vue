<template>
  <DiagramFrame caption="Sayfadaki bütçe örneğinin sonucu (token sayıları elle yazıldı). P1 ve P2 tam metin olarak 1350 token kullanır. P3 (600 token) ve P4 (1200 token) bütçeye sığmaz; ikisinin yerine bulunan çocukları (c9; c11 ve c12) girer. Bağlam 1600 token'lık bütçenin 1585'ini kullanır ve dört ebeveynin hiçbiri tamamen dışarıda kalmaz.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="r08f-title r08f-desc">
      <title id="r08f-title">Ebeveynleri 1600 token'lık bütçeye sığdırmak</title>
      <desc id="r08f-desc">Üstte bağlamı gösteren yığılmış bir çubuk: P1 900 token, P2 450 token, c9 80 token, c11 ve c12 birlikte 155 token; toplam 1585. 1600 token'da kesikli bir bütçe çizgisi var. Altta sığmayan iki ebeveyn kesikli kutular olarak gösterilir: P3 600 token, yerine c9; P4 1200 token, yerine c11 ve c12. Kesikli çizgiler bu kutuları üstteki çocuk parçalarına bağlar.</desc>

      <text class="t-sm t-b t-end" x="72" y="62">Bağlam</text>
      <rect class="n-info" x="80" y="45" width="297" height="34" rx="3" />
      <text class="t-sm t-b t-on-info" x="228.5" y="62">P1 · 900</text>
      <rect class="n-tip" x="377" y="45" width="148.5" height="34" rx="3" />
      <text class="t-sm t-b t-on-tip" x="451.25" y="62">P2 · 450</text>
      <rect class="n-warn" x="525.5" y="45" width="26.4" height="34" rx="3" />
      <text class="t-xs t-b t-on-warn" x="538.7" y="62">c9</text>
      <rect class="n-accent" x="551.9" y="45" width="51.15" height="34" rx="3" />
      <text class="t-xs t-b t-on-accent" x="577.5" y="62">c11+c12</text>

      <path class="l-warn l-dash" d="M608 30 V95" />
      <text class="t-xs t-warn" x="608" y="20">bütçe: 1600</text>
      <text class="t-xs t-muted t-start" x="80" y="98">kullanılan: 1585 token</text>

      <text class="t-sm t-b t-end" x="72" y="166">Sığmayan</text>
      <rect class="n-ghost" x="80" y="150" width="198" height="34" rx="3" />
      <text class="t-xs t-b" x="179" y="167">P3 · 600 → yerine c9</text>
      <rect class="n-ghost" x="286" y="150" width="396" height="34" rx="3" />
      <text class="t-xs t-b" x="484" y="167">P4 · 1200 → yerine c11 ve c12</text>

      <path class="l l-thin l-dash" d="M179 150 L538 79" />
      <path class="l l-thin l-dash" d="M484 150 L577 79" />

      <path class="l-axis" d="M80 205 H608" />
      <text class="t-xs t-muted" x="80" y="218">0</text>
      <text class="t-xs t-muted" x="344" y="218">800</text>
      <text class="t-xs t-muted" x="608" y="218">1600 token</text>
    </svg>
  </DiagramFrame>
</template>
