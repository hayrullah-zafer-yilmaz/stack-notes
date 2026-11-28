<template>
  <DiagramFrame caption="Vespa'da vektör araması üç yerde tanımlanan adların eşleşmesine dayanır. Şemadaki belge alanının adı nearestNeighbor'ın ilk argümanıdır; rank profilindeki sorgu girdisinin adı ikinci argümandır ve sorguda input.query ile doldurulur; profil adı ranking parametresiyle seçilir. Sağdaki eğri, closeness = 1 / (1 + uzaklık) özelliğini gösterir: uzaklık 0 iken 1'dir ve uzaklık büyüdükçe 0'a yaklaşır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcj9-title vcj9-desc">
      <title id="vcj9-title">Vespa'da şema, rank profili ve nearestNeighbor sorgusu</title>
      <desc id="vcj9-desc">Solda alt alta üç kutu. Şema: field d_vector tensor float d[3], distance-metric angular, index hnsw. Rank profili rank_docs: inputs query(q_vector), first-phase closeness(field, d_vector). Sorgu: targetHits 3 nearestNeighbor(d_vector, q_vector), ranking=rank_docs, input.query(q_vector). Aynı adlar aynı renkte. Sağda closeness eğrisi: yatay eksen uzaklık 0'dan 5'e, dikey eksen closeness 0'dan 1'e; eğri 1'den başlayıp azalıyor, uzaklık 0.5'te değer yaklaşık 0.667.</desc>

      <rect class="n" x="20" y="20" width="410" height="74" rx="6" />
      <text class="t-sm t-b t-start" x="34" y="40">şema: belge alanı</text>
      <text class="t-xs t-mono t-start" x="34" y="62">field <tspan class="t-accent">d_vector</tspan> type tensor&lt;float&gt;(d[3])</text>
      <text class="t-xs t-mono t-start" x="34" y="82">distance-metric: angular · indexing: attribute | index</text>

      <rect class="n" x="20" y="110" width="410" height="74" rx="6" />
      <text class="t-sm t-b t-start" x="34" y="130">rank profili <tspan class="t-mono t-tip">rank_docs</tspan></text>
      <text class="t-xs t-mono t-start" x="34" y="152">inputs: query(<tspan class="t-info">q_vector</tspan>) tensor&lt;float&gt;(d[3])</text>
      <text class="t-xs t-mono t-start" x="34" y="172">first-phase: closeness(field, <tspan class="t-accent">d_vector</tspan>)</text>

      <rect class="n" x="20" y="200" width="410" height="74" rx="6" />
      <text class="t-sm t-b t-start" x="34" y="220">sorgu (YQL)</text>
      <text class="t-xs t-mono t-start" x="34" y="242">{targetHits: 3}nearestNeighbor(<tspan class="t-accent">d_vector</tspan>, <tspan class="t-info">q_vector</tspan>)</text>
      <text class="t-xs t-mono t-start" x="34" y="262">ranking=<tspan class="t-tip">rank_docs</tspan> · input.query(<tspan class="t-info">q_vector</tspan>)=[1,2,3]</text>

      <text class="t-sm t-b" x="585" y="24">closeness = 1 / (1 + uzaklık)</text>
      <path class="l-axis" d="M470 240 H700" />
      <path class="l-axis" d="M470 240 V48" />
      <path class="l-accent" d="M470.0 60.0 L474.4 76.4 L478.8 90.0 L483.2 101.5 L487.6 111.4 L492.0 120.0 L496.4 127.5 L500.8 134.1 L505.2 140.0 L509.6 145.3 L514.0 150.0 L518.4 154.3 L522.8 158.2 L527.2 161.7 L531.6 165.0 L536.0 168.0 L540.4 170.8 L544.8 173.3 L549.2 175.7 L553.6 177.9 L558.0 180.0 L562.4 181.9 L566.8 183.8 L571.2 185.5 L575.6 187.1 L580.0 188.6 L584.4 190.0 L588.8 191.4 L593.2 192.6 L597.6 193.8 L602.0 195.0 L606.4 196.1 L610.8 197.1 L615.2 198.1 L619.6 199.1 L624.0 200.0 L628.4 200.9 L632.8 201.7 L637.2 202.5 L641.6 203.3 L646.0 204.0 L650.4 204.7 L654.8 205.4 L659.2 206.0 L663.6 206.7 L668.0 207.3 L672.4 207.9 L676.8 208.4 L681.2 209.0 L685.6 209.5 L690.0 210.0" />
      <path class="l-dash l" d="M492 240 V120 H470" />
      <circle class="dot-accent" cx="492" cy="120" r="5" />
      <text class="t-xs t-start" x="500" y="114">uzaklık 0.5 → 0.667</text>
      <text class="t-xs t-end" x="464" y="64">1</text>
      <text class="t-xs t-end" x="464" y="244">0</text>
      <text class="t-xs" x="470" y="258">0</text>
      <text class="t-xs" x="690" y="258">5</text>
      <text class="t-xs t-muted" x="585" y="282">uzaklık</text>
    </svg>
  </DiagramFrame>
</template>
