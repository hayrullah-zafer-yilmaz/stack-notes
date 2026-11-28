<template>
  <DiagramFrame caption="Bir eğitim derleminin tipik kaynak türleri. Her kaynak farklı bir şey öğretir: web genişlik, kod programlama, kitaplar uzun ve tutarlı anlatım, makaleler bilimsel dil, ansiklopedi yoğun bilgi, forumlar soru-cevap ve sohbet. Kaynaklar, karışım ağırlıklarıyla tek bir derlemde birleşir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lmn9-title lmn9-desc">
      <title id="lmn9-title">Eğitim derleminin kaynakları</title>
      <desc id="lmn9-desc">Ortada eğitim derlemi kutusu, çevresinde altı kaynak kutusu: web sayfaları, kod, kitaplar, bilimsel makaleler, ansiklopedi ve forum ile sosyal medya. Her kaynaktan ortadaki kutuya bir ok gider.</desc>
      <defs>
        <marker id="lmn9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="20" width="200" height="58" rx="6" />
      <text class="t-b" x="120" y="40">Web sayfaları</text>
      <text class="t-xs t-muted" x="120" y="60">Common Crawl taramaları</text>

      <rect class="n" x="260" y="20" width="200" height="58" rx="6" />
      <text class="t-b" x="360" y="40">Kod</text>
      <text class="t-xs t-muted" x="360" y="60">açık kaynak depolar</text>

      <rect class="n" x="500" y="20" width="200" height="58" rx="6" />
      <text class="t-b" x="600" y="40">Kitaplar</text>
      <text class="t-xs t-muted" x="600" y="60">telif süresi dolmuş eserler</text>

      <rect class="n-accent" x="210" y="121" width="300" height="58" rx="6" />
      <text class="t-b t-on-accent" x="360" y="141">Eğitim derlemi</text>
      <text class="t-xs t-on-accent" x="360" y="161">karışım ağırlıklarıyla birleşir</text>

      <rect class="n" x="20" y="222" width="200" height="58" rx="6" />
      <text class="t-b" x="120" y="242">Bilimsel makaleler</text>
      <text class="t-xs t-muted" x="120" y="262">arXiv, PubMed Central</text>

      <rect class="n" x="260" y="222" width="200" height="58" rx="6" />
      <text class="t-b" x="360" y="242">Ansiklopedi</text>
      <text class="t-xs t-muted" x="360" y="262">Wikipedia</text>

      <rect class="n" x="500" y="222" width="200" height="58" rx="6" />
      <text class="t-b" x="600" y="242">Forum, sosyal medya</text>
      <text class="t-xs t-muted" x="600" y="262">Stack Exchange, Reddit</text>

      <path class="l" d="M120 78 L276 118" marker-end="url(#lmn9-ah)" />
      <path class="l" d="M360 78 V117" marker-end="url(#lmn9-ah)" />
      <path class="l" d="M600 78 L444 118" marker-end="url(#lmn9-ah)" />
      <path class="l" d="M120 222 L276 182" marker-end="url(#lmn9-ah)" />
      <path class="l" d="M360 222 V183" marker-end="url(#lmn9-ah)" />
      <path class="l" d="M600 222 L444 182" marker-end="url(#lmn9-ah)" />
    </svg>
  </DiagramFrame>
</template>
