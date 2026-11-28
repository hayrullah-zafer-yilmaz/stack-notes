<template>
  <DiagramFrame caption="Milvus Distributed'ın dört katmanı (Milvus 2.6 ve 3.0 belgeleri). İstekler durumsuz proxy'lere gelir, tek bir etkin koordinatör şema, zaman damgası ve görev dağıtımını yönetir, işçi düğümleri işi yapar, kalıcı durum ise etcd, yazma öncesi günlük (WAL) ve nesne depolamada tutulur. Hesaplama ile depolama ayrı olduğu için katmanlar ayrı ayrı ölçeklenir. Milvus Lite ve Standalone bu rolleri tek bir süreçte ya da tek bir konteynerde toplar.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="vci5-title vci5-desc">
      <title id="vci5-title">Milvus mimarisi: erişim, koordinatör, işçi düğümleri, depolama</title>
      <desc id="vci5-desc">Dört yatay bant. Erişim katmanında üç proxy. Koordinatör bandında tek bir koordinatör. İşçi bandında streaming node, query node ve data node. Depolama bandında meta depolama etcd, WAL depolama ve nesne depolama. Oklar katmanlar arasında aşağı iner.</desc>
      <defs>
        <marker id="vci5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="44">Erişim</text>
      <text class="t-xs t-muted t-start" x="20" y="62">durumsuz</text>
      <rect class="n-info" x="170" y="24" width="160" height="50" rx="6" />
      <text class="t-sm t-on-info" x="250" y="49">Proxy</text>
      <rect class="n-info" x="350" y="24" width="160" height="50" rx="6" />
      <text class="t-sm t-on-info" x="430" y="49">Proxy</text>
      <rect class="n-info" x="530" y="24" width="160" height="50" rx="6" />
      <text class="t-sm t-on-info" x="610" y="49">Proxy</text>

      <path class="l" d="M430 74 V96" marker-end="url(#vci5-ah)" />

      <text class="t-sm t-b t-start" x="20" y="124">Koordinatör</text>
      <text class="t-xs t-muted t-start" x="20" y="142">tek etkin</text>
      <rect class="n-accent" x="170" y="100" width="520" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="430" y="118">Koordinatör</text>
      <text class="t-xs t-on-accent" x="430" y="140">şema (DDL) · zaman damgası · sorgu yönlendirme · sıkıştırma ve indeks görevleri</text>

      <path class="l" d="M250 156 V178" marker-end="url(#vci5-ah)" />
      <path class="l" d="M430 156 V178" marker-end="url(#vci5-ah)" />
      <path class="l" d="M610 156 V178" marker-end="url(#vci5-ah)" />

      <text class="t-sm t-b t-start" x="20" y="206">İşçi düğümleri</text>
      <text class="t-xs t-muted t-start" x="20" y="224">durumsuz</text>
      <rect class="n-tip" x="170" y="182" width="160" height="60" rx="6" />
      <text class="t-sm t-b t-on-tip" x="250" y="200">Streaming node</text>
      <text class="t-xs t-on-tip" x="250" y="222">yeni (büyüyen) veri</text>
      <rect class="n-tip" x="350" y="182" width="160" height="60" rx="6" />
      <text class="t-sm t-b t-on-tip" x="430" y="200">Query node</text>
      <text class="t-xs t-on-tip" x="430" y="222">mühürlü veriyi sorgular</text>
      <rect class="n-tip" x="530" y="182" width="160" height="60" rx="6" />
      <text class="t-sm t-b t-on-tip" x="610" y="200">Data node</text>
      <text class="t-xs t-on-tip" x="610" y="222">sıkıştırma, indeks kurma</text>

      <path class="l" d="M250 242 V264" marker-end="url(#vci5-ah)" />
      <path class="l" d="M430 242 V264" marker-end="url(#vci5-ah)" />
      <path class="l" d="M610 242 V264" marker-end="url(#vci5-ah)" />

      <text class="t-sm t-b t-start" x="20" y="292">Depolama</text>
      <text class="t-xs t-muted t-start" x="20" y="310">kalıcı durum</text>
      <rect class="n-strong" x="170" y="268" width="160" height="60" rx="6" />
      <text class="t-sm t-b" x="250" y="286">WAL depolama</text>
      <text class="t-xs" x="250" y="308">Woodpecker, Kafka, Pulsar</text>
      <rect class="n-strong" x="350" y="268" width="160" height="60" rx="6" />
      <text class="t-sm t-b" x="430" y="286">Meta: etcd</text>
      <text class="t-xs" x="430" y="308">şemalar, kontrol noktaları</text>
      <rect class="n-strong" x="530" y="268" width="160" height="60" rx="6" />
      <text class="t-sm t-b" x="610" y="286">Nesne depolama</text>
      <text class="t-xs" x="610" y="308">MinIO, S3, Azure Blob</text>
    </svg>
  </DiagramFrame>
</template>
