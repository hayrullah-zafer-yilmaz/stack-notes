<template>
  <DiagramFrame caption="1.024 boyutlu tek bir vektörün değerlerinin Elasticsearch'ün HNSW türlerinde kapladığı yer. int8 dört kat, int4 sekiz kat, bbq otuz iki kat küçültür. Nicemleme bilgi kaybettirdiği için Elasticsearch ham float değerleri diskte tutar: nicemlenmiş indeksle k'dan fazla aday alınır, adaylar ham vektörlerle yeniden puanlanır ve en iyi k sonuç döner.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcj3-title vcj3-desc">
      <title id="vcj3-title">Elasticsearch'te nicemleme ve yeniden puanlama</title>
      <desc id="vcj3-desc">Üstte dört yatay çubuk: hnsw float 4.096 bayt, int8_hnsw 1.024 bayt, int4_hnsw 512 bayt, bbq_hnsw 128 bayt. Altta üç kutulu bir akış: nicemlenmiş indeksten k çarpı oversample aday, diskteki ham float vektörlerle yeniden puanlama, en iyi k sonuç.</desc>
      <defs>
        <marker id="vcj3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="360" y="30">1.024 boyutlu bir vektörün değerleri</text>
      <text class="t-sm t-mono t-start" x="24" y="71">hnsw (float)</text>
      <text class="t-xs t-muted t-start" x="130" y="71">4 bayt/boyut</text>
      <rect class="n-strong" x="214" y="56" width="380" height="22" rx="3" />
      <text class="t-sm t-start" x="602" y="71">4.096 bayt</text>
      <text class="t-sm t-mono t-start" x="24" y="105">int8_hnsw</text>
      <text class="t-xs t-muted t-start" x="130" y="105">1 bayt</text>
      <rect class="n-info" x="214" y="90" width="95" height="22" rx="3" />
      <text class="t-sm t-start" x="317" y="105">1.024 bayt</text>
      <text class="t-sm t-mono t-start" x="24" y="139">int4_hnsw</text>
      <text class="t-xs t-muted t-start" x="130" y="139">yarım bayt</text>
      <rect class="n-info" x="214" y="124" width="48" height="22" rx="3" />
      <text class="t-sm t-start" x="270" y="139">512 bayt</text>
      <text class="t-sm t-mono t-start" x="24" y="173">bbq_hnsw</text>
      <text class="t-xs t-muted t-start" x="130" y="173">1 bit</text>
      <rect class="n-accent" x="214" y="158" width="12" height="22" rx="3" />
      <text class="t-sm t-start" x="234" y="173">128 bayt</text>

      <rect class="n-accent" x="20" y="208" width="200" height="66" rx="6" />
      <text class="t-sm t-b t-on-accent" x="120" y="232">1. Nicemlenmiş indeks</text>
      <text class="t-xs t-on-accent" x="120" y="254">k × oversample aday</text>

      <path class="l" d="M220 241 H256" marker-end="url(#vcj3-ah)" />

      <rect class="n-info" x="260" y="208" width="220" height="66" rx="6" />
      <text class="t-sm t-b t-on-info" x="370" y="232">2. Yeniden puanlama</text>
      <text class="t-xs t-on-info" x="370" y="254">diskteki ham float vektörlerle</text>

      <path class="l" d="M480 241 H516" marker-end="url(#vcj3-ah)" />

      <rect class="n-tip" x="520" y="208" width="180" height="66" rx="6" />
      <text class="t-sm t-b t-on-tip" x="610" y="232">3. Sonuç</text>
      <text class="t-xs t-on-tip" x="610" y="254">en iyi k belge</text>
    </svg>
  </DiagramFrame>
</template>
