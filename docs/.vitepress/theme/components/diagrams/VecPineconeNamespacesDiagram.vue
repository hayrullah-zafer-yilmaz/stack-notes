<template>
  <DiagramFrame caption="Pinecone'un çok kiracılık önerisi: her kiracıya bir namespace. Her yazma, sorgu ve okuma tek bir namespace'i hedefler, namespace'ler ayrı saklanır ve bir kiracıyı silmek o namespace'i silmekten ibarettir. Sayılar sayfadaki standart kütüphane örneğinden alınmıştır.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="vci10-title vci10-desc">
      <title id="vci10-title">Pinecone indeksi ve kiracı başına namespace</title>
      <desc id="vci10-desc">Solda destek indeksi, içinde acme, bilge ve cinar adlı üç namespace ve kayıt sayıları. Sağda iki işlem: namespace acme ile yapılan sorgu yalnızca acme'ye gider ve 50 kayıt tarar; delete namespace acme işlemi bu kiracının bütün verisini tek adımda kaldırır.</desc>
      <defs>
        <marker id="vci10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vci10-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="20" width="400" height="242" rx="8" />
      <text class="t-sm t-b t-start" x="36" y="40">İndeks: destek</text>
      <text class="t-xs t-mono t-start t-muted" x="36" y="60">şema: embedding dense_vector(3, cosine)</text>

      <rect class="n-accent" x="40" y="78" width="360" height="50" rx="6" />
      <text class="t-sm t-b t-start t-on-accent" x="56" y="103">namespace: acme</text>
      <text class="t-xs t-end t-on-accent" x="384" y="103">50 kayıt</text>
      <rect class="n" x="40" y="140" width="360" height="50" rx="6" />
      <text class="t-sm t-b t-start" x="56" y="165">namespace: bilge</text>
      <text class="t-xs t-end" x="384" y="165">3000 kayıt</text>
      <rect class="n" x="40" y="202" width="360" height="50" rx="6" />
      <text class="t-sm t-b t-start" x="56" y="227">namespace: cinar</text>
      <text class="t-xs t-end" x="384" y="227">950 kayıt</text>

      <rect class="n-accent" x="480" y="58" width="220" height="64" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="590" y="80">search(namespace="acme")</text>
      <text class="t-xs t-on-accent" x="590" y="102">yalnızca 50 kayıt taranır</text>
      <path class="l-accent" d="M480 96 H404" marker-end="url(#vci10-ah)" />

      <rect class="n-danger" x="480" y="160" width="220" height="64" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="590" y="182">delete namespace "acme"</text>
      <text class="t-xs t-on-danger" x="590" y="204">kiracının bütün verisi gider</text>
      <path class="l-danger l-dash" d="M480 192 H440 V112 H404" marker-end="url(#vci10-ahd)" />
    </svg>
  </DiagramFrame>
</template>
