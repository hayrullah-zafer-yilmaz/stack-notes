<template>
  <DiagramFrame caption="Bir RAG hattında hibrit getirme. Soru iki getiriciye paralel gider ve her biri N aday döndürür. Kapı, birleştirmeden önce iki getiricinin ham sinyallerine bakar: hiçbiri yeterince iyi değilse bağlam boş kalır. Kapı açıksa iki liste birleştirilir, isteğe bağlı bir yeniden sıralamadan geçer ve ilk k parça bağlama girer.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r07e-title r07e-desc">
      <title id="r07e-title">Hibrit getirmenin RAG hattındaki akışı</title>
      <desc id="r07e-desc">Soldaki soru kutusundan iki ok çıkıyor: üstte yoğun getirici, altta BM25; ikisi de 5 aday döndürüyor. İkisinden gelen oklar ortadaki kapı kutusunda birleşiyor. Kapıdan aşağı inen kesikli ok, boş bağlam ve YOK cevabına gidiyor. Kapıdan sağa giden ok birleştirme kutusuna, oradan kesikli çizgili yeniden sıralama kutusuna ve en sağda ilk k eşittir 3 kutusuna gidiyor.</desc>
      <defs>
        <marker id="r07e-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="r07e-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="200" y="22">aday derinliği: her getiriciden N</text>
      <text class="t-xs t-muted" x="480" y="70">birleşik liste ≤ 2N</text>
      <text class="t-xs t-muted" x="675" y="70">bağlama: k</text>

      <rect class="n" x="10" y="100" width="90" height="50" rx="8" />
      <text class="t-sm t-b" x="55" y="125">Soru</text>

      <path class="l" d="M100 115 L126 78" marker-end="url(#r07e-ah)" />
      <path class="l" d="M100 135 L126 172" marker-end="url(#r07e-ah)" />

      <rect class="n-info" x="130" y="40" width="140" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="200" y="60">Yoğun getirici</text>
      <text class="t-xs t-on-info" x="200" y="80">5 aday, benzerlik</text>

      <rect class="n-info" x="130" y="154" width="140" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="200" y="174">BM25</text>
      <text class="t-xs t-on-info" x="200" y="194">5 aday, BM25 puanı</text>

      <path class="l" d="M270 68 L296 112" marker-end="url(#r07e-ah)" />
      <path class="l" d="M270 182 L296 138" marker-end="url(#r07e-ah)" />

      <rect class="n-warn" x="300" y="98" width="110" height="54" rx="8" />
      <text class="t-sm t-b t-on-warn" x="355" y="117">Kapı</text>
      <text class="t-xs t-on-warn" x="355" y="136">ham sinyaller</text>

      <path class="l-warn l-dash" d="M355 152 V196" marker-end="url(#r07e-ahw)" />
      <rect class="n-plain" x="295" y="200" width="120" height="44" rx="8" />
      <text class="t-xs t-b" x="355" y="215">boş bağlam</text>
      <text class="t-xs t-muted" x="355" y="231">model "YOK" der</text>

      <path class="l" d="M410 125 H426" marker-end="url(#r07e-ah)" />

      <rect class="n-accent" x="430" y="98" width="100" height="54" rx="8" />
      <text class="t-sm t-b t-on-accent" x="480" y="117">Birleştirme</text>
      <text class="t-xs t-on-accent" x="480" y="136">RRF ya da alfa</text>

      <path class="l" d="M530 125 H546" marker-end="url(#r07e-ah)" />

      <rect class="n-ghost" x="550" y="98" width="80" height="54" rx="8" />
      <text class="t-xs" x="590" y="117">yeniden</text>
      <text class="t-xs" x="590" y="134">sıralama</text>

      <path class="l" d="M630 125 H646" marker-end="url(#r07e-ah)" />

      <rect class="n-tip" x="650" y="98" width="60" height="54" rx="8" />
      <text class="t-xs t-b t-on-tip" x="680" y="117">ilk k</text>
      <text class="t-xs t-on-tip" x="680" y="134">k = 3</text>
    </svg>
  </DiagramFrame>
</template>
