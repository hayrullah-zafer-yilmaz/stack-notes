<template>
  <DiagramFrame caption="Küçük bir oyun ağacında minimax. Yukarı bakan üçgen MAX düğümü, aşağı bakan üçgenler MIN düğümleridir. MIN düğümleri dallarındaki en küçük yaprağı (3, 2, 2), MAX bunların en büyüğünü (3) alır. Alfa-beta budama ikinci dalda 2'yi görünce 4 ve 6'ya hiç bakmaz.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="yzf6-title yzf6-desc">
      <title id="yzf6-title">Minimax değerleri ve alfa-beta budaması</title>
      <desc id="yzf6-desc">Kökte değeri 3 olan bir MAX düğümü vardır. Altında üç MIN düğümü bulunur: soldaki 3, 12 ve 8 yapraklarından 3'ü; ortadaki 2, 4 ve 6 yapraklarından 2'yi; sağdaki 14, 5 ve 2 yapraklarından 2'yi alır. MAX'tan sol MIN düğümüne giden kenar vurgulanmıştır. Ortadaki 4 ve 6 yaprakları kesikli çizilmiştir ve budandıklarını gösterir.</desc>

      <path class="l-accent" d="M360 68 L140 132" />
      <path class="l" d="M360 68 L360 132" />
      <path class="l" d="M360 68 L580 132" />

      <path class="l" d="M140 172 L80 235" />
      <path class="l" d="M140 172 L140 235" />
      <path class="l" d="M140 172 L200 235" />
      <path class="l" d="M360 172 L300 235" />
      <path class="l l-dash" d="M360 172 L360 235" />
      <path class="l l-dash" d="M360 172 L420 235" />
      <path class="l" d="M580 172 L520 235" />
      <path class="l" d="M580 172 L580 235" />
      <path class="l" d="M580 172 L640 235" />

      <path class="n-accent" d="M360 26 L386 68 L334 68 Z" />
      <text class="t-sm t-b t-on-accent" x="360" y="56">3</text>

      <path class="n-info" d="M114 132 L166 132 L140 174 Z" />
      <text class="t-sm t-b t-on-info" x="140" y="145">3</text>
      <path class="n-info" d="M334 132 L386 132 L360 174 Z" />
      <text class="t-sm t-b t-on-info" x="360" y="145">2</text>
      <path class="n-info" d="M554 132 L606 132 L580 174 Z" />
      <text class="t-sm t-b t-on-info" x="580" y="145">2</text>

      <text class="t-sm t-start" x="20" y="50">MAX (siz)</text>
      <text class="t-sm t-start" x="20" y="150">MIN (rakip)</text>
      <text class="t-xs t-danger t-start" x="398" y="150">α = 3 ≥ β = 2</text>

      <rect class="n-tip" x="60" y="235" width="40" height="30" rx="4" />
      <text class="t-sm t-b t-on-tip" x="80" y="250">3</text>
      <rect class="n" x="120" y="235" width="40" height="30" rx="4" />
      <text class="t-sm" x="140" y="250">12</text>
      <rect class="n" x="180" y="235" width="40" height="30" rx="4" />
      <text class="t-sm" x="200" y="250">8</text>

      <rect class="n" x="280" y="235" width="40" height="30" rx="4" />
      <text class="t-sm" x="300" y="250">2</text>
      <rect class="n-ghost" x="340" y="235" width="40" height="30" rx="4" />
      <text class="t-sm t-muted" x="360" y="250">4</text>
      <rect class="n-ghost" x="400" y="235" width="40" height="30" rx="4" />
      <text class="t-sm t-muted" x="420" y="250">6</text>
      <text class="t-xs t-danger" x="390" y="282">bakılmadı</text>

      <rect class="n" x="500" y="235" width="40" height="30" rx="4" />
      <text class="t-sm" x="520" y="250">14</text>
      <rect class="n" x="560" y="235" width="40" height="30" rx="4" />
      <text class="t-sm" x="580" y="250">5</text>
      <rect class="n" x="620" y="235" width="40" height="30" rx="4" />
      <text class="t-sm" x="640" y="250">2</text>

      <text class="t-xs t-muted" x="360" y="312">Yapraklardaki sayılar oyunun sonucunu MAX açısından gösterir. Dokuz yapraktan yedisine bakıldı.</text>
    </svg>
  </DiagramFrame>
</template>
