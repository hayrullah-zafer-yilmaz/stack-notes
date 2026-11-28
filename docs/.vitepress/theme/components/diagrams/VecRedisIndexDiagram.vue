<template>
  <DiagramFrame caption="Redis Search'te veri ve indeks ayrıdır. Belgeleri her zamanki gibi hash anahtarlarına yazarsınız; vektör, alanlardan biri olarak ham bayt dizisi halinde durur. FT.CREATE ile tanımlanan indeks, öneki uyan anahtarları (burada docs:) izler ve kendiliğinden indeksler; öneki uymayan anahtarlar indekse girmez. FT.SEARCH, => işaretinin solundaki filtreyi ve sağındaki KNN kısmını birlikte çalıştırır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcj7-title vcj7-desc">
      <title id="vcj7-title">Redis'te hash anahtarları, vektör indeksi ve KNN sorgusu</title>
      <desc id="vcj7-desc">Solda üç hash anahtarı: docs:01 ve docs:02 vurgulu, her birinde doc_embedding alanı (12 baytlık bayt dizisi) ve category etiketi var; user:7 soluk, öneki uymadığı için indekslenmez. Ortada FT.CREATE ile kurulmuş documents indeksi: önek docs:, HNSW vektör alanı FLOAT32, DIM 3, COSINE ve category TAG alanı. Sağda FT.SEARCH sorgusu: (@category:{spor})=>[KNN 2 @doc_embedding $BLOB] ve sonuç olarak uzaklığa göre sıralı anahtarlar.</desc>
      <defs>
        <marker id="vcj7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="110" y="24">hash anahtarları</text>
      <rect class="n-info" x="20" y="36" width="180" height="66" rx="5" />
      <text class="t-sm t-mono t-b t-start t-on-info" x="32" y="56">docs:01</text>
      <text class="t-xs t-mono t-start t-on-info" x="32" y="76">doc_embedding: 12 bayt</text>
      <text class="t-xs t-mono t-start t-on-info" x="32" y="94">category: spor</text>
      <rect class="n-info" x="20" y="112" width="180" height="66" rx="5" />
      <text class="t-sm t-mono t-b t-start t-on-info" x="32" y="132">docs:02</text>
      <text class="t-xs t-mono t-start t-on-info" x="32" y="152">doc_embedding: 12 bayt</text>
      <text class="t-xs t-mono t-start t-on-info" x="32" y="170">category: haber</text>
      <rect class="n-ghost" x="20" y="188" width="180" height="56" rx="5" />
      <text class="t-sm t-mono t-start t-muted" x="32" y="210">user:7</text>
      <text class="t-xs t-start t-muted" x="32" y="230">önek uymuyor, indekse girmez</text>

      <path class="l" d="M200 107 H246" marker-end="url(#vcj7-ah)" />

      <rect class="n-strong" x="250" y="36" width="210" height="190" rx="6" />
      <text class="t-b t-mono" x="355" y="60">FT.CREATE documents</text>
      <text class="t-xs t-mono" x="355" y="84">ON HASH PREFIX 1 docs:</text>
      <rect class="n-accent" x="264" y="98" width="182" height="64" rx="5" />
      <text class="t-xs t-mono t-on-accent" x="355" y="118">doc_embedding VECTOR HNSW</text>
      <text class="t-xs t-mono t-on-accent" x="355" y="136">FLOAT32 · DIM 3</text>
      <text class="t-xs t-mono t-on-accent" x="355" y="154">COSINE · M 16</text>
      <rect class="n" x="264" y="172" width="182" height="40" rx="5" />
      <text class="t-xs t-mono" x="355" y="196">category TAG</text>

      <path class="l" d="M460 131 H496" marker-end="url(#vcj7-ah)" />

      <rect class="n-tip" x="500" y="36" width="200" height="190" rx="6" />
      <text class="t-b t-on-tip" x="600" y="60">FT.SEARCH</text>
      <text class="t-xs t-mono t-on-tip" x="600" y="86">(@category:{spor})</text>
      <text class="t-xs t-mono t-on-tip" x="600" y="104">=&gt;[KNN 2 @doc_embedding</text>
      <text class="t-xs t-mono t-on-tip" x="600" y="122">$BLOB]</text>
      <text class="t-xs t-mono t-on-tip" x="600" y="146">PARAMS 2 BLOB ... DIALECT 2</text>
      <path class="l-tip l-thin" d="M516 160 H684" />
      <text class="t-xs t-on-tip" x="600" y="182">yalnızca spor belgeleri,</text>
      <text class="t-xs t-on-tip" x="600" y="200">uzaklığa göre sıralı</text>

      <text class="t-xs t-muted" x="360" y="276">veri hash ya da JSON anahtarlarında, indeks onların üzerinde ikincil bir yapı</text>
    </svg>
  </DiagramFrame>
</template>
