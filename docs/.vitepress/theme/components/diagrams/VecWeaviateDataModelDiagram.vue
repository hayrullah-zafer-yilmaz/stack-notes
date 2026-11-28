<template>
  <DiagramFrame caption="Weaviate'ta her nesne bir koleksiyona (eski adıyla class) aittir; bir UUID'si, şemadaki özellikleri (properties) ve bir ya da daha çok adlandırılmış vektörü vardır. Çapraz başvuru (cross-reference) bir nesneyi başka bir koleksiyondaki nesneye bağlar ama vektörleri değiştirmez. Çok kiracılık açık bir koleksiyonda her kiracı kendi parçasında (shard) durur ve ACTIVE, INACTIVE ya da OFFLOADED durumunda olabilir.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="vci7-title vci7-desc">
      <title id="vci7-title">Weaviate veri modeli: koleksiyon, nesne, çapraz başvuru, kiracılar</title>
      <desc id="vci7-desc">Solda Makale koleksiyonu: şema satırları ve bir nesne kartı; nesnede uuid, baslik ve yil özellikleri, icerik ve baslik_v adlı iki vektör var. Sağ üstte Yazar koleksiyonu; Makale nesnesinden ona yazari adlı bir çapraz başvuru oku gider. Sağ altta çok kiracılık: üç kiracı ve durumları.</desc>
      <defs>
        <marker id="vci7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="20" width="350" height="282" rx="8" />
      <text class="t-sm t-b t-start" x="36" y="40">Koleksiyon: Makale</text>
      <text class="t-xs t-mono t-start t-muted" x="36" y="62">baslik: text · yil: int</text>
      <text class="t-xs t-mono t-start t-muted" x="36" y="80">vektörler: icerik, baslik_v</text>

      <rect class="n-strong" x="40" y="96" width="310" height="190" rx="6" />
      <text class="t-sm t-b t-start" x="56" y="116">Nesne</text>
      <text class="t-xs t-mono t-start" x="56" y="140">uuid: 3f2a…c91e</text>
      <text class="t-xs t-b t-start" x="56" y="166">properties</text>
      <text class="t-xs t-mono t-start" x="72" y="186">baslik: "Gömme vektörleri"</text>
      <text class="t-xs t-mono t-start" x="72" y="204">yil: 2026</text>
      <text class="t-xs t-b t-start" x="56" y="230">vectors</text>
      <text class="t-xs t-mono t-start" x="72" y="250">icerik:   [0.12, -0.40, …]</text>
      <text class="t-xs t-mono t-start" x="72" y="268">baslik_v: [0.88, 0.05, …]</text>

      <rect class="n-info" x="440" y="20" width="260" height="92" rx="8" />
      <text class="t-sm t-b t-on-info" x="570" y="40">Koleksiyon: Yazar</text>
      <rect class="n-plain" x="460" y="54" width="220" height="44" rx="4" />
      <text class="t-xs t-mono" x="570" y="76">ad: "Ayşe" · uuid: 9b1d…</text>
      <path class="l-info" d="M300 140 H396 V76 H456" marker-end="url(#vci7-ah)" />
      <text class="t-xs t-info t-start" x="402" y="108">yazari</text>

      <rect class="n-ghost" x="420" y="134" width="280" height="168" rx="8" />
      <text class="t-sm t-b" x="560" y="154">Çok kiracılık: kiracı başına parça</text>
      <rect class="n-tip" x="434" y="172" width="252" height="36" rx="4" />
      <text class="t-xs t-on-tip" x="560" y="190">kiraciA · ACTIVE · sorgulanabilir</text>
      <rect class="n-warn" x="434" y="216" width="252" height="36" rx="4" />
      <text class="t-xs t-on-warn" x="560" y="234">kiraciB · INACTIVE · diskte bekler</text>
      <rect class="n-plain" x="434" y="260" width="252" height="36" rx="4" />
      <text class="t-xs" x="560" y="278">kiraciC · OFFLOADED · bulut depoda</text>
    </svg>
  </DiagramFrame>
</template>
