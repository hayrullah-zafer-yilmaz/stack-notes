<template>
  <DiagramFrame caption="Anaokulu örneğinde araç–amaç analizi. Her kutu bir fark ve o farkı kapatmak için seçilen aracı gösterir; girinti arttıkça alt hedefe inilir. Sağdaki numaralar işlemlerin uygulanma sırasıdır: en derindeki alt hedefler önce, asıl hedef en son sağlanır.">
    <svg viewBox="0 0 720 400" role="img" aria-labelledby="yzf9-title yzf9-desc">
      <title id="yzf9-title">Araç–amaç analizinde farklar, araçlar ve uygulama sırası</title>
      <desc id="yzf9-desc">Altı kutu basamaklı bir ağaç oluşturur. En üstte çocuğun okulda olması farkı ve çocuğu okula götürme aracı vardır. Altında arabanın çalışması ve tamircinin akü takması gelir. Onun altında iki alt hedef bulunur: tamircinin ödenmesi için para ödemek ve tamircinin sorunu bilmesi için sorunu anlatmak. Sorunu anlatmanın altında tamirciyi aramak, onun altında rehbere bakmak vardır. Sağdaki sütunda uygulama sırası yazar: para ödeme 1, rehbere bakma 2, tamirciyi arama 3, sorunu anlatma 4, akü takma 5, çocuğu okula götürme 6.</desc>
      <defs>
        <marker id="yzf9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="650" y="18">uygulama sırası</text>

      <path class="l" d="M40 80 V114 H86" marker-end="url(#yzf9-ah)" />
      <path class="l" d="M110 136 V170 H156" marker-end="url(#yzf9-ah)" />
      <path class="l" d="M110 170 V226 H156" marker-end="url(#yzf9-ah)" />
      <path class="l" d="M180 248 V282 H226" marker-end="url(#yzf9-ah)" />
      <path class="l" d="M250 304 V338 H296" marker-end="url(#yzf9-ah)" />

      <rect class="n-accent" x="20" y="36" width="260" height="44" rx="6" />
      <text class="t-sm t-b t-on-accent" x="150" y="51">Fark: çocuk okulda değil</text>
      <text class="t-xs t-mono t-on-accent" x="150" y="68">araç: cocugu_okula_gotur</text>

      <rect class="n" x="90" y="92" width="260" height="44" rx="6" />
      <text class="t-sm t-b" x="220" y="107">Fark: araba çalışmıyor</text>
      <text class="t-xs t-mono" x="220" y="124">araç: tamirci_aku_taksin</text>

      <rect class="n" x="160" y="148" width="260" height="44" rx="6" />
      <text class="t-sm t-b" x="290" y="163">Fark: tamirci ödenmedi</text>
      <text class="t-xs t-mono" x="290" y="180">araç: parayi_ode</text>

      <rect class="n" x="160" y="204" width="260" height="44" rx="6" />
      <text class="t-sm t-b" x="290" y="219">Fark: tamirci sorunu bilmiyor</text>
      <text class="t-xs t-mono" x="290" y="236">araç: sorunu_anlat</text>

      <rect class="n" x="230" y="260" width="260" height="44" rx="6" />
      <text class="t-sm t-b" x="360" y="275">Fark: tamirciyle konuşulmuyor</text>
      <text class="t-xs t-mono" x="360" y="292">araç: tamirciyi_ara</text>

      <rect class="n" x="300" y="316" width="260" height="44" rx="6" />
      <text class="t-sm t-b" x="430" y="331">Fark: numara bilinmiyor</text>
      <text class="t-xs t-mono" x="430" y="348">araç: rehbere_bak</text>

      <path class="l l-thin l-dash" d="M280 58 H634" />
      <path class="l l-thin l-dash" d="M350 114 H634" />
      <path class="l l-thin l-dash" d="M420 170 H634" />
      <path class="l l-thin l-dash" d="M420 226 H634" />
      <path class="l l-thin l-dash" d="M490 282 H634" />
      <path class="l l-thin l-dash" d="M560 338 H634" />

      <circle class="n-tip" cx="650" cy="58" r="14" />
      <text class="t-sm t-b t-on-tip" x="650" y="58">6</text>
      <circle class="n-tip" cx="650" cy="114" r="14" />
      <text class="t-sm t-b t-on-tip" x="650" y="114">5</text>
      <circle class="n-tip" cx="650" cy="170" r="14" />
      <text class="t-sm t-b t-on-tip" x="650" y="170">1</text>
      <circle class="n-tip" cx="650" cy="226" r="14" />
      <text class="t-sm t-b t-on-tip" x="650" y="226">4</text>
      <circle class="n-tip" cx="650" cy="282" r="14" />
      <text class="t-sm t-b t-on-tip" x="650" y="282">3</text>
      <circle class="n-tip" cx="650" cy="338" r="14" />
      <text class="t-sm t-b t-on-tip" x="650" y="338">2</text>

      <text class="t-xs t-muted" x="360" y="384">Hedeften geriye doğru düşünülür; plan, en derindeki işlemden başlayarak ileriye doğru kurulur.</text>
    </svg>
  </DiagramFrame>
</template>
