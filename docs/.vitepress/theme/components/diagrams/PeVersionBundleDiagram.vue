<template>
  <DiagramFrame caption="Bir prompt yayını yalnızca prompt metninden oluşmaz. Aynı metin başka bir modelle ya da başka parametrelerle farklı davranır. Bu yüzden bir sürüm dört şeyi birlikte kaydeder: prompt metni ve özeti, sabitlenmiş model kimliği, üretim parametreleri ve o birleşimle alınan eval sonucu. Dördünden biri değişirse yeni bir sürüm gerekir.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="peg10-title peg10-desc">
      <title id="peg10-title">Bir prompt sürümünün parçaları</title>
      <desc id="peg10-desc">Ortada bir yayın kutusu: destek-siniflandirici 1.1.0. Dört kutu ona bağlanır: prompt metni ve SHA-256 özeti, sabitlenmiş model kimliği, üretim parametreleri (temperature, en fazla token) ve eval sonucu. Altta bir uyarı: dördünden biri değişirse yeni sürüm.</desc>

      <rect class="n" x="20" y="20" width="220" height="64" rx="6" />
      <text class="t-sm t-b" x="130" y="42">Prompt metni</text>
      <text class="t-xs t-mono t-muted" x="130" y="64">sha256: 58619130aacd</text>

      <rect class="n" x="480" y="20" width="220" height="64" rx="6" />
      <text class="t-sm t-b" x="590" y="42">Model kimliği</text>
      <text class="t-xs t-mono t-muted" x="590" y="64">ornek-model-2026-01-15</text>

      <rect class="n" x="20" y="150" width="220" height="64" rx="6" />
      <text class="t-sm t-b" x="130" y="172">Parametreler</text>
      <text class="t-xs t-mono t-muted" x="130" y="194">temperature=0, max=50</text>

      <rect class="n" x="480" y="150" width="220" height="64" rx="6" />
      <text class="t-sm t-b" x="590" y="172">Eval sonucu</text>
      <text class="t-xs t-mono t-muted" x="590" y="194">geliştirme 0,86, test 1,00</text>

      <path class="l" d="M240 60 L262 92" />
      <path class="l" d="M480 60 L458 92" />
      <path class="l" d="M240 174 L262 148" />
      <path class="l" d="M480 174 L458 148" />

      <rect class="n-accent" x="250" y="92" width="220" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="360" y="112">Yayın</text>
      <text class="t-xs t-mono t-on-accent" x="360" y="132">destek-siniflandirici 1.1.0</text>

      <rect class="n-warn" x="200" y="232" width="320" height="36" rx="6" />
      <text class="t-xs t-b t-on-warn" x="360" y="250">dördünden biri değişirse: yeni sürüm</text>
    </svg>
  </DiagramFrame>
</template>
