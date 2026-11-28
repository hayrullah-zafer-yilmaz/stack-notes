<template>
  <DiagramFrame caption="OpenSearch'te bir knn_vector alanı, method nesnesiyle bir yöntem ve bir motor seçer. Faiss varsayılan motordur: HNSW ve eğitim isteyen IVF yöntemlerini, flat, sq ve pq kodlayıcılarıyla sunar. Lucene yalnızca HNSW sunar. NMSLIB hala çalışır ama OpenSearch 3.0'dan beri kullanımdan kaldırılmıştır. Her motor her uzayı desteklemez.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcj5-title vcj5-desc">
      <title id="vcj5-title">OpenSearch k-NN motorları ve yöntemleri</title>
      <desc id="vcj5-desc">Üstte knn_vector alanı kutusu: dimension, space_type, mode ve method. Üç ok üç motor kutusuna iner. Faiss, varsayılan: hnsw ve ivf yöntemleri, flat, sq ve pq kodlayıcıları. Lucene: hnsw; l2, cosinesimil ve innerproduct uzayları. NMSLIB, uyarı renginde: hnsw, 3.0'dan beri kullanımdan kaldırıldı. Altta JVector'ün ayrı bir eklentiyle disk_ann sunduğunu söyleyen not.</desc>
      <defs>
        <marker id="vcj5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="200" y="16" width="320" height="70" rx="6" />
      <text class="t-b t-mono" x="360" y="40">knn_vector alanı</text>
      <text class="t-xs t-mono" x="360" y="62">dimension · space_type · mode · method</text>

      <path class="l" d="M300 86 V104 H125 V124" marker-end="url(#vcj5-ah)" />
      <path class="l" d="M360 86 V124" marker-end="url(#vcj5-ah)" />
      <path class="l" d="M420 86 V104 H595 V124" marker-end="url(#vcj5-ah)" />

      <rect class="n-accent" x="20" y="128" width="210" height="122" rx="6" />
      <text class="t-b t-on-accent" x="125" y="152">Faiss (varsayılan)</text>
      <text class="t-sm t-mono t-on-accent" x="125" y="178">hnsw · ivf</text>
      <text class="t-xs t-on-accent" x="125" y="200">ivf: önce Train API ile eğitim</text>
      <text class="t-xs t-mono t-on-accent" x="125" y="222">kodlayıcı: flat · sq · pq</text>
      <text class="t-xs t-on-accent" x="125" y="240">disk tabanlı aramanın varsayılanı</text>

      <rect class="n-info" x="255" y="128" width="210" height="122" rx="6" />
      <text class="t-b t-on-info" x="360" y="152">Lucene</text>
      <text class="t-sm t-mono t-on-info" x="360" y="178">hnsw</text>
      <text class="t-xs t-mono t-on-info" x="360" y="204">l2 · cosinesimil</text>
      <text class="t-xs t-mono t-on-info" x="360" y="222">innerproduct (2.13+)</text>
      <text class="t-xs t-on-info" x="360" y="240">ef_search yerine sorgudaki k</text>

      <rect class="n-warn" x="490" y="128" width="210" height="122" rx="6" />
      <text class="t-b t-on-warn" x="595" y="152">NMSLIB</text>
      <text class="t-sm t-mono t-on-warn" x="595" y="178">hnsw</text>
      <text class="t-xs t-on-warn" x="595" y="204">3.0'dan beri kullanımdan</text>
      <text class="t-xs t-on-warn" x="595" y="222">kaldırıldı (deprecated)</text>
      <text class="t-xs t-on-warn" x="595" y="240">yeni indekste kullanmayın</text>

      <text class="t-xs t-muted" x="360" y="282">JVector motoru ayrı bir eklentiyle (opensearch-jvector) disk_ann yöntemini sunar</text>
    </svg>
  </DiagramFrame>
</template>
