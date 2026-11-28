<template>
  <DiagramFrame caption="RAPTOR ağacı aşağıdan yukarı kurulur. En altta belgenin parçaları (yapraklar) durur. Parçalar gömme vektörlerine göre kümelenir ve her küme bir LLM ile özetlenir; özetler bir üst düzeyin düğümleri olur. Aynı işlem özetlere uygulanır ve tek bir kök kalana kadar sürer. Yapraklar ağaçta kalır: özetler genel bakışı, yapraklar ayrıntıyı taşır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r11a-title r11a-desc">
      <title id="r11a-title">RAPTOR ağacının kurulması</title>
      <desc id="r11a-desc">Üç düzeyli bir ağaç. Altta y1'den y8'e sekiz parça var. Ortada üç özet düğümü var: o1.1 izin parçalarını (y1, y2, y3), o1.2 masraf parçalarını (y4, y5, y6), o1.3 uzaktan çalışma parçalarını (y7, y8) özetliyor. En üstte o2.1 kök düğümü üç özeti özetliyor. Düzeyler arasındaki oklar çocuklardan ebeveyne doğru gidiyor ve yanlarında kümele ve özetle yazıyor.</desc>
      <defs>
        <marker id="r11a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-start" x="16" y="52">Düzey 2</text>
      <text class="t-xs t-muted t-start" x="16" y="68">kök</text>
      <text class="t-xs t-b t-start" x="16" y="142">Düzey 1</text>
      <text class="t-xs t-muted t-start" x="16" y="158">özetler</text>
      <text class="t-xs t-b t-start" x="16" y="238">Düzey 0</text>
      <text class="t-xs t-muted t-start" x="16" y="254">parçalar</text>

      <rect class="n-accent" x="320" y="30" width="170" height="46" rx="8" />
      <text class="t-sm t-b t-on-accent" x="405" y="50">o2.1 kök özeti</text>
      <text class="t-xs t-on-accent" x="405" y="67">bütün belgenin özeti</text>

      <rect class="n-info" x="148" y="120" width="150" height="46" rx="8" />
      <text class="t-sm t-b t-on-info" x="223" y="140">o1.1 özet</text>
      <text class="t-xs t-on-info" x="223" y="157">izin kuralları</text>

      <rect class="n-info" x="364" y="120" width="150" height="46" rx="8" />
      <text class="t-sm t-b t-on-info" x="439" y="140">o1.2 özet</text>
      <text class="t-xs t-on-info" x="439" y="157">masraf kuralları</text>

      <rect class="n-info" x="556" y="120" width="126" height="46" rx="8" />
      <text class="t-sm t-b t-on-info" x="619" y="140">o1.3 özet</text>
      <text class="t-xs t-on-info" x="619" y="157">uzaktan çalışma</text>

      <path class="l l-thin" d="M223 120 L380 78" marker-end="url(#r11a-ah)" />
      <path class="l l-thin" d="M439 120 L410 78" marker-end="url(#r11a-ah)" />
      <path class="l l-thin" d="M619 120 L470 78" marker-end="url(#r11a-ah)" />

      <rect class="n" x="120" y="220" width="62" height="36" rx="6" />
      <text class="t-sm" x="151" y="243">y1</text>
      <rect class="n" x="192" y="220" width="62" height="36" rx="6" />
      <text class="t-sm" x="223" y="243">y2</text>
      <rect class="n" x="264" y="220" width="62" height="36" rx="6" />
      <text class="t-sm" x="295" y="243">y3</text>
      <rect class="n" x="336" y="220" width="62" height="36" rx="6" />
      <text class="t-sm" x="367" y="243">y4</text>
      <rect class="n" x="408" y="220" width="62" height="36" rx="6" />
      <text class="t-sm" x="439" y="243">y5</text>
      <rect class="n" x="480" y="220" width="62" height="36" rx="6" />
      <text class="t-sm" x="511" y="243">y6</text>
      <rect class="n" x="552" y="220" width="62" height="36" rx="6" />
      <text class="t-sm" x="583" y="243">y7</text>
      <rect class="n" x="624" y="220" width="62" height="36" rx="6" />
      <text class="t-sm" x="655" y="243">y8</text>

      <path class="l l-thin" d="M151 220 L200 168" marker-end="url(#r11a-ah)" />
      <path class="l l-thin" d="M223 220 L223 168" marker-end="url(#r11a-ah)" />
      <path class="l l-thin" d="M295 220 L246 168" marker-end="url(#r11a-ah)" />
      <path class="l l-thin" d="M367 220 L416 168" marker-end="url(#r11a-ah)" />
      <path class="l l-thin" d="M439 220 L439 168" marker-end="url(#r11a-ah)" />
      <path class="l l-thin" d="M511 220 L462 168" marker-end="url(#r11a-ah)" />
      <path class="l l-thin" d="M583 220 L605 168" marker-end="url(#r11a-ah)" />
      <path class="l l-thin" d="M655 220 L633 168" marker-end="url(#r11a-ah)" />

      <text class="t-xs t-accent t-start" x="16" y="192">kümele + özetle</text>
      <text class="t-xs t-accent t-start" x="16" y="100">kümele + özetle</text>
      <text class="t-xs t-muted" x="400" y="286">gömme → kümeleme → LLM ile özet → özeti yeniden gömme; tek düğüm kalana kadar tekrar</text>
    </svg>
  </DiagramFrame>
</template>
