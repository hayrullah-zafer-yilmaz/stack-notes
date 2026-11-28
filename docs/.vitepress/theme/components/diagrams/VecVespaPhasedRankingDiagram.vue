<template>
  <DiagramFrame caption="Vespa'da aşamalı sıralama bir huni gibi çalışır. Getirme operatörleri her içerik düğümünde adayları bulur; first-phase getirilen her belgeyi ucuz bir ifadeyle puanlar; second-phase her düğümde yalnızca en iyi belgeleri (varsayılan 100) daha pahalı bir ifadeyle yeniden puanlar. Kapsayıcı düğümlerin sonuçlarını birleştirir ve global-phase birleşik listenin en iyilerinde (varsayılan 100) örneğin bir çapraz kodlayıcı çalıştırır. Aşağı indikçe belge sayısı azalır, belge başına hesap pahalılaşır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcj10-title vcj10-desc">
      <title id="vcj10-title">Vespa'da aşamalı sıralama</title>
      <desc id="vcj10-desc">Yukarıdan aşağı daralan dört çubuk. Getirme: nearestNeighbor ve weakAnd, düğüm başına targetHits aday. first-phase: getirilen her belge, ucuz ifade. second-phase: her düğümde en iyi 100, total-rerank-count. Birleştirme çizgisinin altında global-phase: en iyi 100, ONNX ya da çapraz kodlayıcı. Sağda ilk üç çubuğu kapsayan "içerik düğümlerinde" ve sonuncuyu kapsayan "kapsayıcıda" etiketleri.</desc>
      <defs>
        <marker id="vcj10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="16" width="520" height="46" rx="6" />
      <text class="t-sm t-b" x="280" y="35">getirme</text>
      <text class="t-xs" x="280" y="53">nearestNeighbor, weakAnd · düğüm başına targetHits aday</text>

      <rect class="n-info" x="60" y="72" width="440" height="46" rx="6" />
      <text class="t-sm t-b t-mono t-on-info" x="280" y="91">first-phase</text>
      <text class="t-xs t-on-info" x="280" y="109">getirilen her belge · ucuz ifade, örneğin closeness</text>

      <rect class="n-accent" x="100" y="128" width="360" height="46" rx="6" />
      <text class="t-sm t-b t-mono t-on-accent" x="280" y="147">second-phase</text>
      <text class="t-xs t-on-accent" x="280" y="165">her düğümde en iyi 100 · total-rerank-count</text>

      <path class="l-dash l" d="M40 198 H520" />
      <text class="t-xs t-muted" x="280" y="187">düğümlerin sonuçları kapsayıcıda birleştirilir</text>

      <rect class="n-tip" x="140" y="206" width="280" height="46" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="280" y="225">global-phase</text>
      <text class="t-xs t-on-tip" x="280" y="243">en iyi 100 · ONNX, çapraz kodlayıcı</text>

      <path class="l-thin l" d="M560 16 H568 V174 H560" />
      <text class="t-sm t-b t-start" x="578" y="90">içerik</text>
      <text class="t-sm t-b t-start" x="578" y="108">düğümlerinde</text>
      <text class="t-xs t-muted t-start" x="578" y="126">her düğümde ayrı</text>
      <path class="l-thin l" d="M560 206 H568 V252 H560" />
      <text class="t-sm t-b t-start" x="578" y="234">kapsayıcıda</text>

      <path class="l" d="M280 258 V272" marker-end="url(#vcj10-ah)" />
      <text class="t-xs t-muted" x="280" y="290">aşağı indikçe: daha az belge, belge başına daha pahalı hesap</text>
    </svg>
  </DiagramFrame>
</template>
