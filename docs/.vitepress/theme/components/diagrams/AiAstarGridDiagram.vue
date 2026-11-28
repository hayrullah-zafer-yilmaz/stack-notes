<template>
  <DiagramFrame caption="Aynı ızgarada iki arama. Gri kareler duvar, S başlangıç, G hedeftir. Açık mavi kareler genişletilen hücreler, koyu mavi kareler bulunan yoldur. Tahmin kullanmayan arama (h = 0) 53 hücre genişletir; Manhattan uzaklığını kullanan A* aynı uzunlukta (13 adım) bir yolu 35 hücre genişleterek bulur.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yze8-title yze8-desc">
      <title id="yze8-title">Izgarada h = 0 ile Manhattan sezgiselinin karşılaştırması</title>
      <desc id="yze8-desc">Altı satır on sütunluk iki ızgara. Ortada dört hücrelik dikey bir duvar vardır. Soldaki ızgarada h = 0 ile arama neredeyse bütün hücreleri genişletir. Sağdaki ızgarada Manhattan sezgiseli ile arama daha çok hedef yönündeki hücreleri genişletir. İki yol da 13 adımdır.</desc>

      <text class="t-sm t-b" x="180" y="28">h = 0: 53 hücre genişletildi</text>
      <rect class="n-accent" x="30" y="50" width="30" height="30" />
      <rect class="n-accent" x="60" y="50" width="30" height="30" />
      <rect class="n-accent" x="90" y="50" width="30" height="30" />
      <rect class="n-accent" x="120" y="50" width="30" height="30" />
      <rect class="n-accent" x="150" y="50" width="30" height="30" />
      <rect class="n-accent" x="180" y="50" width="30" height="30" />
      <rect class="n-info" x="210" y="50" width="30" height="30" />
      <rect class="n-info" x="240" y="50" width="30" height="30" />
      <rect class="n-info" x="270" y="50" width="30" height="30" />
      <rect class="n-info" x="300" y="50" width="30" height="30" />
      <rect class="n-accent" x="30" y="80" width="30" height="30" />
      <rect class="n-info" x="60" y="80" width="30" height="30" />
      <rect class="n-info" x="90" y="80" width="30" height="30" />
      <rect class="n-info" x="120" y="80" width="30" height="30" />
      <rect class="n-strong" x="150" y="80" width="30" height="30" />
      <rect class="n-accent" x="180" y="80" width="30" height="30" />
      <rect class="n-info" x="210" y="80" width="30" height="30" />
      <rect class="n-info" x="240" y="80" width="30" height="30" />
      <rect class="n-info" x="270" y="80" width="30" height="30" />
      <rect class="n-info" x="300" y="80" width="30" height="30" />
      <rect class="n-tip" x="30" y="110" width="30" height="30" />
      <rect class="n-info" x="60" y="110" width="30" height="30" />
      <rect class="n-info" x="90" y="110" width="30" height="30" />
      <rect class="n-info" x="120" y="110" width="30" height="30" />
      <rect class="n-strong" x="150" y="110" width="30" height="30" />
      <rect class="n-accent" x="180" y="110" width="30" height="30" />
      <rect class="n-accent" x="210" y="110" width="30" height="30" />
      <rect class="n-accent" x="240" y="110" width="30" height="30" />
      <rect class="n-accent" x="270" y="110" width="30" height="30" />
      <rect class="n-tip" x="300" y="110" width="30" height="30" />
      <rect class="n-info" x="30" y="140" width="30" height="30" />
      <rect class="n-info" x="60" y="140" width="30" height="30" />
      <rect class="n-info" x="90" y="140" width="30" height="30" />
      <rect class="n-info" x="120" y="140" width="30" height="30" />
      <rect class="n-strong" x="150" y="140" width="30" height="30" />
      <rect class="n-info" x="180" y="140" width="30" height="30" />
      <rect class="n-info" x="210" y="140" width="30" height="30" />
      <rect class="n-info" x="240" y="140" width="30" height="30" />
      <rect class="n-info" x="270" y="140" width="30" height="30" />
      <rect class="n-plain" x="300" y="140" width="30" height="30" />
      <rect class="n-info" x="30" y="170" width="30" height="30" />
      <rect class="n-info" x="60" y="170" width="30" height="30" />
      <rect class="n-info" x="90" y="170" width="30" height="30" />
      <rect class="n-info" x="120" y="170" width="30" height="30" />
      <rect class="n-strong" x="150" y="170" width="30" height="30" />
      <rect class="n-info" x="180" y="170" width="30" height="30" />
      <rect class="n-info" x="210" y="170" width="30" height="30" />
      <rect class="n-info" x="240" y="170" width="30" height="30" />
      <rect class="n-info" x="270" y="170" width="30" height="30" />
      <rect class="n-plain" x="300" y="170" width="30" height="30" />
      <rect class="n-info" x="30" y="200" width="30" height="30" />
      <rect class="n-info" x="60" y="200" width="30" height="30" />
      <rect class="n-info" x="90" y="200" width="30" height="30" />
      <rect class="n-info" x="120" y="200" width="30" height="30" />
      <rect class="n-info" x="150" y="200" width="30" height="30" />
      <rect class="n-info" x="180" y="200" width="30" height="30" />
      <rect class="n-info" x="210" y="200" width="30" height="30" />
      <rect class="n-info" x="240" y="200" width="30" height="30" />
      <rect class="n-info" x="270" y="200" width="30" height="30" />
      <rect class="n-info" x="300" y="200" width="30" height="30" />
      <text class="t-sm t-b t-on-tip" x="45" y="125">S</text>
      <text class="t-sm t-b t-on-tip" x="315" y="125">G</text>

      <text class="t-sm t-b" x="540" y="28">Manhattan: 35 hücre genişletildi</text>
      <rect class="n-info" x="390" y="50" width="30" height="30" />
      <rect class="n-info" x="420" y="50" width="30" height="30" />
      <rect class="n-info" x="450" y="50" width="30" height="30" />
      <rect class="n-accent" x="480" y="50" width="30" height="30" />
      <rect class="n-accent" x="510" y="50" width="30" height="30" />
      <rect class="n-accent" x="540" y="50" width="30" height="30" />
      <rect class="n-info" x="570" y="50" width="30" height="30" />
      <rect class="n-info" x="600" y="50" width="30" height="30" />
      <rect class="n-info" x="630" y="50" width="30" height="30" />
      <rect class="n-info" x="660" y="50" width="30" height="30" />
      <rect class="n-info" x="390" y="80" width="30" height="30" />
      <rect class="n-info" x="420" y="80" width="30" height="30" />
      <rect class="n-info" x="450" y="80" width="30" height="30" />
      <rect class="n-accent" x="480" y="80" width="30" height="30" />
      <rect class="n-strong" x="510" y="80" width="30" height="30" />
      <rect class="n-accent" x="540" y="80" width="30" height="30" />
      <rect class="n-info" x="570" y="80" width="30" height="30" />
      <rect class="n-info" x="600" y="80" width="30" height="30" />
      <rect class="n-info" x="630" y="80" width="30" height="30" />
      <rect class="n-info" x="660" y="80" width="30" height="30" />
      <rect class="n-tip" x="390" y="110" width="30" height="30" />
      <rect class="n-accent" x="420" y="110" width="30" height="30" />
      <rect class="n-accent" x="450" y="110" width="30" height="30" />
      <rect class="n-accent" x="480" y="110" width="30" height="30" />
      <rect class="n-strong" x="510" y="110" width="30" height="30" />
      <rect class="n-accent" x="540" y="110" width="30" height="30" />
      <rect class="n-accent" x="570" y="110" width="30" height="30" />
      <rect class="n-accent" x="600" y="110" width="30" height="30" />
      <rect class="n-accent" x="630" y="110" width="30" height="30" />
      <rect class="n-tip" x="660" y="110" width="30" height="30" />
      <rect class="n-info" x="390" y="140" width="30" height="30" />
      <rect class="n-info" x="420" y="140" width="30" height="30" />
      <rect class="n-info" x="450" y="140" width="30" height="30" />
      <rect class="n-info" x="480" y="140" width="30" height="30" />
      <rect class="n-strong" x="510" y="140" width="30" height="30" />
      <rect class="n-plain" x="540" y="140" width="30" height="30" />
      <rect class="n-plain" x="570" y="140" width="30" height="30" />
      <rect class="n-plain" x="600" y="140" width="30" height="30" />
      <rect class="n-plain" x="630" y="140" width="30" height="30" />
      <rect class="n-plain" x="660" y="140" width="30" height="30" />
      <rect class="n-info" x="390" y="170" width="30" height="30" />
      <rect class="n-info" x="420" y="170" width="30" height="30" />
      <rect class="n-info" x="450" y="170" width="30" height="30" />
      <rect class="n-info" x="480" y="170" width="30" height="30" />
      <rect class="n-strong" x="510" y="170" width="30" height="30" />
      <rect class="n-plain" x="540" y="170" width="30" height="30" />
      <rect class="n-plain" x="570" y="170" width="30" height="30" />
      <rect class="n-plain" x="600" y="170" width="30" height="30" />
      <rect class="n-plain" x="630" y="170" width="30" height="30" />
      <rect class="n-plain" x="660" y="170" width="30" height="30" />
      <rect class="n-plain" x="390" y="200" width="30" height="30" />
      <rect class="n-plain" x="420" y="200" width="30" height="30" />
      <rect class="n-plain" x="450" y="200" width="30" height="30" />
      <rect class="n-plain" x="480" y="200" width="30" height="30" />
      <rect class="n-plain" x="510" y="200" width="30" height="30" />
      <rect class="n-plain" x="540" y="200" width="30" height="30" />
      <rect class="n-plain" x="570" y="200" width="30" height="30" />
      <rect class="n-plain" x="600" y="200" width="30" height="30" />
      <rect class="n-plain" x="630" y="200" width="30" height="30" />
      <rect class="n-plain" x="660" y="200" width="30" height="30" />
      <text class="t-sm t-b t-on-tip" x="405" y="125">S</text>
      <text class="t-sm t-b t-on-tip" x="675" y="125">G</text>

      <rect class="n-info" x="130" y="255" width="16" height="16" />
      <text class="t-xs t-start" x="154" y="263">genişletildi</text>
      <rect class="n-accent" x="260" y="255" width="16" height="16" />
      <text class="t-xs t-start" x="284" y="263">bulunan yol</text>
      <rect class="n-strong" x="390" y="255" width="16" height="16" />
      <text class="t-xs t-start" x="414" y="263">duvar</text>
      <rect class="n-plain" x="520" y="255" width="16" height="16" />
      <text class="t-xs t-start" x="544" y="263">hiç açılmadı</text>
    </svg>
  </DiagramFrame>
</template>
