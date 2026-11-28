<template>
  <DiagramFrame caption="Geri zincirlemede hedef ağacı. “Çita mı?” hedefi, onu sonuç olarak veren K5 kuralının üç koşuluna bölünür; bilinmeyen koşul yine kendi kuralıyla alt hedeflere bölünür. Yeşil kutular bilinen olgulardır. Bir kuralın bütün koşulları kanıtlanınca, sonuç bir üst düzeye “kanıtlandı” olarak döner.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="yzc10-title yzc10-desc">
      <title id="yzc10-title">Geri zincirleme hedef ağacı</title>
      <desc id="yzc10-desc">Kökte "Hedef: çita" kutusu vardır. Altında üç alt hedef: etçil, sarı-kahverengi ve koyu benekli; son ikisi bilinen olgudur. Etçil, K4 ile memeli ve et yer alt hedeflerine bölünür; et yer bilinen olgudur. Memeli, K3 ile kılı var alt hedefine bölünür; kılı var bilinen olgudur. Sağ altta ağacın nasıl okunacağını anlatan bir not vardır.</desc>
      <defs>
        <marker id="yzc10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="270" y="18" width="180" height="44" rx="6" />
      <text class="t-b t-on-accent" x="360" y="33">Hedef: çita</text>
      <text class="t-xs t-on-accent" x="360" y="51">K5 ile</text>
      <text class="t-xs t-muted t-start" x="466" y="40">üç koşul da gerekli (VE)</text>

      <rect class="n" x="105" y="108" width="150" height="44" rx="6" />
      <text class="t-b" x="180" y="123">etçil</text>
      <text class="t-xs t-muted" x="180" y="141">K4 ile</text>

      <rect class="n-tip" x="325" y="108" width="150" height="44" rx="6" />
      <text class="t-b t-on-tip" x="400" y="123">sarı-kahverengi</text>
      <text class="t-xs t-on-tip" x="400" y="141">✓ bilinen olgu</text>

      <rect class="n-tip" x="530" y="108" width="140" height="44" rx="6" />
      <text class="t-b t-on-tip" x="600" y="123">koyu benekli</text>
      <text class="t-xs t-on-tip" x="600" y="141">✓ bilinen olgu</text>

      <path class="l" d="M330 62 L196 104" marker-end="url(#yzc10-ah)" />
      <path class="l" d="M372 62 L394 104" marker-end="url(#yzc10-ah)" />
      <path class="l" d="M420 62 L578 104" marker-end="url(#yzc10-ah)" />

      <rect class="n" x="30" y="198" width="140" height="44" rx="6" />
      <text class="t-b" x="100" y="213">memeli</text>
      <text class="t-xs t-muted" x="100" y="231">K3 ile</text>

      <rect class="n-tip" x="210" y="198" width="120" height="44" rx="6" />
      <text class="t-b t-on-tip" x="270" y="213">et yer</text>
      <text class="t-xs t-on-tip" x="270" y="231">✓ bilinen olgu</text>

      <path class="l" d="M160 152 L112 194" marker-end="url(#yzc10-ah)" />
      <path class="l" d="M200 152 L254 194" marker-end="url(#yzc10-ah)" />

      <rect class="n-tip" x="30" y="288" width="140" height="44" rx="6" />
      <text class="t-b t-on-tip" x="100" y="303">kılı var</text>
      <text class="t-xs t-on-tip" x="100" y="321">✓ bilinen olgu</text>

      <path class="l" d="M100 242 V284" marker-end="url(#yzc10-ah)" />

      <rect class="n-plain" x="400" y="198" width="300" height="120" rx="6" />
      <text class="t-b t-start" x="416" y="220">Nasıl okunur?</text>
      <text class="t-xs t-muted t-start" x="416" y="246">Aşağı: hedef, koşullara bölünür.</text>
      <text class="t-xs t-muted t-start" x="416" y="268">Yeşil kutu: bilinen olgu, dal biter.</text>
      <text class="t-xs t-muted t-start" x="416" y="290">Yukarı: koşullar kanıtlanınca</text>
      <text class="t-xs t-muted t-start" x="416" y="306">sonuç üst hedefe döner.</text>
    </svg>
  </DiagramFrame>
</template>
