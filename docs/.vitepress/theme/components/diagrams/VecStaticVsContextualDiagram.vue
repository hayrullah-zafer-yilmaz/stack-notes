<template>
  <DiagramFrame caption="Aynı token, iki farklı anlam. Gömme tablosu bağlam bilmediği için “yüz” parçası iki cümlede de aynı vektörü alır. Transformer katmanlarında token'lar birbirine bakar: “yüz” bir cümlede “lira”dan, ötekinde “yıka”dan bilgi alır ve son katmandaki vektörleri ayrışır. Sayılar temsilidir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="vca14-title vca14-desc">
      <title id="vca14-title">Sabit token vektörü ve bağlama duyarlı vektör</title>
      <desc id="vca14-desc">Üst satırda yüz lira, alt satırda yüzünü yıka cümlesi. İki cümle de ortadaki gömme tablosu kutusundan geçer ve yüz parçası için aynı vektörü alır; iki vektörün arasında aynı yazar. Ardından iki vektör Transformer katmanları kutusundan geçer ve sağda farklı iki vektör çıkar; birinin altında sayı anlamı, diğerinin altında yüz organı anlamı yazar.</desc>
      <defs>
        <marker id="vca14-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="16" y="46" width="130" height="40" rx="6" />
      <text class="t-sm" x="81" y="66"><tspan class="t-b">yüz</tspan> lira</text>
      <rect class="n" x="16" y="160" width="130" height="40" rx="6" />
      <text class="t-sm" x="81" y="180"><tspan class="t-b">yüz</tspan>ünü yıka</text>

      <path class="l" d="M146 66 H176" marker-end="url(#vca14-ah)" />
      <path class="l" d="M146 180 H176" marker-end="url(#vca14-ah)" />

      <rect class="n-strong" x="180" y="40" width="96" height="166" rx="8" />
      <text class="t-sm t-b" x="228" y="114">Gömme</text>
      <text class="t-sm t-b" x="228" y="132">tablosu</text>

      <path class="l" d="M276 66 H300" marker-end="url(#vca14-ah)" />
      <path class="l" d="M276 180 H300" marker-end="url(#vca14-ah)" />

      <rect class="n-warn" x="304" y="48" width="140" height="36" rx="4" />
      <text class="t-xs t-mono t-on-warn" x="374" y="66">[0,27 0,74 0,05 …]</text>
      <rect class="n-warn" x="304" y="162" width="140" height="36" rx="4" />
      <text class="t-xs t-mono t-on-warn" x="374" y="180">[0,27 0,74 0,05 …]</text>
      <path class="l-warn l-dash" d="M374 84 V162" />
      <text class="t-sm t-b t-warn t-start" x="382" y="124">aynı</text>

      <path class="l" d="M444 66 H468" marker-end="url(#vca14-ah)" />
      <path class="l" d="M444 180 H468" marker-end="url(#vca14-ah)" />

      <rect class="n-accent" x="472" y="40" width="96" height="166" rx="8" />
      <text class="t-sm t-b t-on-accent" x="520" y="104">Transformer</text>
      <text class="t-sm t-b t-on-accent" x="520" y="122">katmanları</text>
      <text class="t-xs t-on-accent" x="520" y="142">bağlama bakar</text>

      <path class="l" d="M568 66 H584" marker-end="url(#vca14-ah)" />
      <path class="l" d="M568 180 H584" marker-end="url(#vca14-ah)" />

      <rect class="n-tip" x="588" y="48" width="120" height="36" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="648" y="66">[0,61 −0,12 …]</text>
      <text class="t-xs t-tip" x="648" y="100">"yüz" = sayı</text>
      <rect class="n-tip" x="588" y="162" width="120" height="36" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="648" y="180">[−0,33 0,58 …]</text>
      <text class="t-xs t-tip" x="648" y="214">"yüz" = organ</text>

      <text class="t-xs t-muted" x="228" y="232">sabit: bağlam yok</text>
      <text class="t-xs t-muted" x="648" y="236">bağlama duyarlı</text>
    </svg>
  </DiagramFrame>
</template>
