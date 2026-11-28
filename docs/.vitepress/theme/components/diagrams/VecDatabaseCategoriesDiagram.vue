<template>
  <DiagramFrame caption="Vektör araması yapan araçlar dört aileye ayrılabilir. Sınırlar keskin değildir: bazı kütüphaneler veritabanı gibi kalıcı saklama sunar, bazı veritabanları da uygulamanın içinde gömülü çalışabilir. Seçerken adlara değil, ihtiyacınız olan katmanlara bakın.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vce2-title vce2-desc">
      <title id="vce2-title">Vektör araması yapan araç aileleri</title>
      <desc id="vce2-desc">Dört sütun. Kütüphaneler: FAISS. Vektöre özel veritabanları: Chroma, Qdrant, Milvus, Weaviate, Pinecone, LanceDB. Var olan veritabanına eklenti: pgvector ve Redis. Vektör destekli arama motorları: Elasticsearch, OpenSearch, Vespa.</desc>

      <rect class="n" x="20" y="20" width="165" height="250" rx="8" />
      <rect class="n-accent" x="20" y="20" width="165" height="44" rx="8" />
      <text class="t-sm t-b t-on-accent" x="102" y="42">Kütüphaneler</text>
      <text class="t-xs t-muted" x="102" y="84">bellekte indeks ve arama</text>
      <text class="t-xs t-muted" x="102" y="100">kalıcılık sizde</text>
      <text class="t-sm t-mono" x="102" y="136">FAISS</text>

      <rect class="n" x="195" y="20" width="165" height="250" rx="8" />
      <rect class="n-info" x="195" y="20" width="165" height="44" rx="8" />
      <text class="t-sm t-b t-on-info" x="277" y="42">Vektör veritabanları</text>
      <text class="t-xs t-muted" x="277" y="84">vektör için tasarlanmış</text>
      <text class="t-xs t-muted" x="277" y="100">CRUD, filtre, ölçek</text>
      <text class="t-sm t-mono" x="277" y="136">Chroma</text>
      <text class="t-sm t-mono" x="277" y="158">Qdrant</text>
      <text class="t-sm t-mono" x="277" y="180">Milvus</text>
      <text class="t-sm t-mono" x="277" y="202">Weaviate</text>
      <text class="t-sm t-mono" x="277" y="224">Pinecone</text>
      <text class="t-sm t-mono" x="277" y="246">LanceDB</text>

      <rect class="n" x="370" y="20" width="165" height="250" rx="8" />
      <rect class="n-tip" x="370" y="20" width="165" height="44" rx="8" />
      <text class="t-sm t-b t-on-tip" x="452" y="42">Eklenti ve modüller</text>
      <text class="t-xs t-muted" x="452" y="84">var olan veritabanına</text>
      <text class="t-xs t-muted" x="452" y="100">vektör tipi ve indeks</text>
      <text class="t-sm t-mono" x="452" y="136">pgvector</text>
      <text class="t-xs t-muted" x="452" y="154">(PostgreSQL)</text>
      <text class="t-sm t-mono" x="452" y="180">Redis</text>

      <rect class="n" x="545" y="20" width="165" height="250" rx="8" />
      <rect class="n-warn" x="545" y="20" width="165" height="44" rx="8" />
      <text class="t-sm t-b t-on-warn" x="627" y="42">Arama motorları</text>
      <text class="t-xs t-muted" x="627" y="84">tam metin ve vektör</text>
      <text class="t-xs t-muted" x="627" y="100">aynı sorguda</text>
      <text class="t-sm t-mono" x="627" y="136">Elasticsearch</text>
      <text class="t-sm t-mono" x="627" y="158">OpenSearch</text>
      <text class="t-sm t-mono" x="627" y="180">Vespa</text>
    </svg>
  </DiagramFrame>
</template>
