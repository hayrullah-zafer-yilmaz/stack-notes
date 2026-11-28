<template>
  <DiagramFrame caption="OpenSearch'te hibrit arama iki parçadan oluşur. hybrid sorgusu alt sorguları (örneğin BM25 ile puanlanan match ve knn) ayrı ayrı çalıştırır. Sonuçları bir arama işlem hattı birleştirir: normalleştirme işlemcisi puanları aynı aralığa çekip ortalamasını alır, puan sıralayıcı işlemcisi ise yalnızca sıralara bakarak RRF uygular. Her alt sorgu birleştirmeden önce varsayılan olarak size kadar sonuca kesilir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcj6-title vcj6-desc">
      <title id="vcj6-title">OpenSearch hibrit arama: hybrid sorgusu ve arama işlem hattı</title>
      <desc id="vcj6-desc">Solda hybrid sorgusu kutusu, içinde iki alt sorgu: match (BM25) ve knn. Ortada arama işlem hattı kutusu, içinde iki seçenek: normalization-processor (min_max, l2 ya da z_score, ardından ortalama; 2.10) ve score-ranker-processor (rrf, rank_constant 60; 2.19). Sağda birleşik sonuç kutusu. Altta, size değerinin her alt sorguyu kestiğini ve pagination_depth ile ayrılabileceğini söyleyen bir not.</desc>
      <defs>
        <marker id="vcj6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="30" width="190" height="200" rx="6" />
      <text class="t-b t-mono" x="115" y="54">hybrid</text>
      <text class="t-xs t-muted" x="115" y="74">queries dizisi (2.11)</text>
      <rect class="n-info" x="36" y="90" width="158" height="56" rx="5" />
      <text class="t-sm t-mono t-on-info" x="115" y="114">match</text>
      <text class="t-xs t-on-info" x="115" y="134">BM25 puanı: 0.82, 0.54</text>
      <rect class="n-accent" x="36" y="158" width="158" height="56" rx="5" />
      <text class="t-sm t-mono t-on-accent" x="115" y="182">knn</text>
      <text class="t-xs t-on-accent" x="115" y="202">vektör puanı: 1.0, 0.98</text>

      <path class="l" d="M210 130 H246" marker-end="url(#vcj6-ah)" />

      <rect class="n" x="250" y="30" width="260" height="200" rx="6" />
      <text class="t-b" x="380" y="54">arama işlem hattı</text>
      <rect class="n-plain" x="264" y="70" width="232" height="70" rx="5" />
      <text class="t-sm t-mono" x="380" y="92">normalization-processor</text>
      <text class="t-xs" x="380" y="112">min_max · l2 · z_score, sonra ortalama</text>
      <text class="t-xs t-muted" x="380" y="130">puanlara bakar · 2.10</text>
      <rect class="n-plain" x="264" y="150" width="232" height="66" rx="5" />
      <text class="t-sm t-mono" x="380" y="172">score-ranker-processor</text>
      <text class="t-xs" x="380" y="192">rrf · rank_constant: 60</text>
      <text class="t-xs t-muted" x="380" y="208">sıralara bakar · 2.19</text>

      <path class="l" d="M510 130 H546" marker-end="url(#vcj6-ah)" />

      <rect class="n-tip" x="550" y="80" width="150" height="100" rx="6" />
      <text class="t-b t-on-tip" x="625" y="108">birleşik sonuç</text>
      <text class="t-xs t-on-tip" x="625" y="132">tek sıralı liste</text>
      <text class="t-xs t-mono t-on-tip" x="625" y="154">?search_pipeline=</text>

      <text class="t-sm t-warn" x="360" y="264">dikkat: her alt sorgu birleştirmeden önce size kadar sonuca kesilir</text>
      <text class="t-xs t-muted" x="360" y="286">ayırmak için hybrid sorgusunda pagination_depth</text>
    </svg>
  </DiagramFrame>
</template>
