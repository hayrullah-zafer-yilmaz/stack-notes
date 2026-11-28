<template>
  <DiagramFrame caption="Bir özelliğe kimin, ne zaman değer yazabileceği erişimcilerine bağlıdır. Tablo her özellik biçimi için dört yeri gösterir: yapıcı, nesne başlatıcı, sınıfın kendi metotları ve sınıfın dışındaki kod. required sözcüğü nesne başlatıcıda değer vermeyi zorunlu kılar. Hesaplanan özelliğe hiçbir yerden yazılamaz.">
    <svg viewBox="0 0 720 316" role="img" aria-labelledby="opd11-title opd11-desc">
      <title id="opd11-title">Özellik biçimlerine göre yazma izinleri</title>
      <desc id="opd11-desc">Altı satırlık bir tablo. Satırlar özellik biçimleridir: get set, get private set, get init, required get init, yalnızca get ve hesaplanan özellik. Sütunlar yazma yerleridir: yapıcıda, nesne başlatıcıda, sınıfın metotlarında ve dışarıdaki kodda. get set her yerde yazılabilir. private set yapıcıda ve sınıfın metotlarında yazılabilir. init yapıcıda ve nesne başlatıcıda yazılabilir; required ile nesne başlatıcıda zorunludur. Yalnızca get yalnızca yapıcıda yazılabilir. Hesaplanan özelliğe hiçbir yerde yazılamaz.</desc>

      <rect class="n-strong" x="20" y="16" width="680" height="48" rx="6" />
      <text class="t-xs t-b t-start" x="36" y="40">özellik biçimi</text>
      <text class="t-xs t-b" x="280" y="40">yapıcıda</text>
      <text class="t-xs t-b" x="400" y="32">nesne</text>
      <text class="t-xs t-b" x="400" y="48">başlatıcıda</text>
      <text class="t-xs t-b" x="520" y="32">sınıfın</text>
      <text class="t-xs t-b" x="520" y="48">metotlarında</text>
      <text class="t-xs t-b" x="640" y="32">dışarıdaki</text>
      <text class="t-xs t-b" x="640" y="48">kodda</text>
      <rect class="n" x="20" y="72" width="680" height="34" rx="4" />
      <text class="t-xs t-mono t-start" x="36" y="89">{ get; set; }</text>
      <text class="t-sm t-b t-tip" x="280" y="89">✓</text>
      <text class="t-sm t-b t-tip" x="400" y="89">✓</text>
      <text class="t-sm t-b t-tip" x="520" y="89">✓</text>
      <text class="t-sm t-b t-tip" x="640" y="89">✓</text>
      <rect class="n" x="20" y="112" width="680" height="34" rx="4" />
      <text class="t-xs t-mono t-start" x="36" y="129">{ get; private set; }</text>
      <text class="t-sm t-b t-tip" x="280" y="129">✓</text>
      <text class="t-sm t-danger" x="400" y="129">✗</text>
      <text class="t-sm t-b t-tip" x="520" y="129">✓</text>
      <text class="t-sm t-danger" x="640" y="129">✗</text>
      <rect class="n" x="20" y="152" width="680" height="34" rx="4" />
      <text class="t-xs t-mono t-start" x="36" y="169">{ get; init; }</text>
      <text class="t-sm t-b t-tip" x="280" y="169">✓</text>
      <text class="t-sm t-b t-tip" x="400" y="169">✓</text>
      <text class="t-sm t-danger" x="520" y="169">✗</text>
      <text class="t-sm t-danger" x="640" y="169">✗</text>
      <rect class="n" x="20" y="192" width="680" height="34" rx="4" />
      <text class="t-xs t-mono t-start" x="36" y="209">required { get; init; }</text>
      <text class="t-sm t-b t-tip" x="280" y="209">✓</text>
      <text class="t-xs t-b t-accent" x="400" y="209">✓ zorunlu</text>
      <text class="t-sm t-danger" x="520" y="209">✗</text>
      <text class="t-sm t-danger" x="640" y="209">✗</text>
      <rect class="n" x="20" y="232" width="680" height="34" rx="4" />
      <text class="t-xs t-mono t-start" x="36" y="249">{ get; }</text>
      <text class="t-sm t-b t-tip" x="280" y="249">✓</text>
      <text class="t-sm t-danger" x="400" y="249">✗</text>
      <text class="t-sm t-danger" x="520" y="249">✗</text>
      <text class="t-sm t-danger" x="640" y="249">✗</text>
      <rect class="n" x="20" y="272" width="680" height="34" rx="4" />
      <text class="t-xs t-mono t-start" x="36" y="289">=&gt; hesaplanan</text>
      <text class="t-sm t-danger" x="280" y="289">✗</text>
      <text class="t-sm t-danger" x="400" y="289">✗</text>
      <text class="t-sm t-danger" x="520" y="289">✗</text>
      <text class="t-sm t-danger" x="640" y="289">✗</text>
    </svg>
  </DiagramFrame>
</template>
