<template>
  <DiagramFrame caption="Sekiz sorgu başlıklı bir katmanda üç düzen; S kutuları sorgu başlıklarını gösterir. Çok başlıklı dikkatte (MHA) her sorgu başlığının kendi anahtar-değer (KV) başlığı vardır. Gruplanmış sorgu dikkatinde (GQA) birkaç sorgu başlığı bir KV başlığını paylaşır. Çoklu sorgu dikkatinde (MQA) bütün sorgular tek bir KV başlığını kullanır. Paylaşım arttıkça üretim sırasında saklanan KV önbelleği küçülür.">
    <svg viewBox="0 0 720 278" role="img" aria-labelledby="lmc8-title lmc8-desc">
      <title id="lmc8-title">MHA, GQA ve MQA karşılaştırması</title>
      <desc id="lmc8-desc">Üç panelin her birinde üstte sekiz sorgu başlığı vardır. MHA panelinde sekiz KV başlığı, GQA panelinde dörder sorgunun bağlandığı iki KV başlığı, MQA panelinde bütün sorguların bağlandığı tek bir KV başlığı bulunur.</desc>

      <rect class="n-ghost" x="15" y="14" width="220" height="250" rx="8" />
      <text class="t-b" x="125" y="36">MHA</text>
      <text class="t-xs t-muted" x="125" y="56">her sorgunun kendi KV'si</text>
      <rect class="n-info" x="32" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="41" y="89">S</text>
      <rect class="n-info" x="56" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="65" y="89">S</text>
      <rect class="n-info" x="80" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="89" y="89">S</text>
      <rect class="n-info" x="104" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="113" y="89">S</text>
      <rect class="n-info" x="128" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="137" y="89">S</text>
      <rect class="n-info" x="152" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="161" y="89">S</text>
      <rect class="n-info" x="176" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="185" y="89">S</text>
      <rect class="n-info" x="200" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="209" y="89">S</text>
      <path class="l l-thin" d="M41 102 L41 160" />
      <path class="l l-thin" d="M65 102 L65 160" />
      <path class="l l-thin" d="M89 102 L89 160" />
      <path class="l l-thin" d="M113 102 L113 160" />
      <path class="l l-thin" d="M137 102 L137 160" />
      <path class="l l-thin" d="M161 102 L161 160" />
      <path class="l l-thin" d="M185 102 L185 160" />
      <path class="l l-thin" d="M209 102 L209 160" />
      <rect class="n-warn" x="30" y="160" width="22" height="30" rx="3" />
      <text class="t-xs t-on-warn" x="41" y="175">KV</text>
      <rect class="n-warn" x="54" y="160" width="22" height="30" rx="3" />
      <text class="t-xs t-on-warn" x="65" y="175">KV</text>
      <rect class="n-warn" x="78" y="160" width="22" height="30" rx="3" />
      <text class="t-xs t-on-warn" x="89" y="175">KV</text>
      <rect class="n-warn" x="102" y="160" width="22" height="30" rx="3" />
      <text class="t-xs t-on-warn" x="113" y="175">KV</text>
      <rect class="n-warn" x="126" y="160" width="22" height="30" rx="3" />
      <text class="t-xs t-on-warn" x="137" y="175">KV</text>
      <rect class="n-warn" x="150" y="160" width="22" height="30" rx="3" />
      <text class="t-xs t-on-warn" x="161" y="175">KV</text>
      <rect class="n-warn" x="174" y="160" width="22" height="30" rx="3" />
      <text class="t-xs t-on-warn" x="185" y="175">KV</text>
      <rect class="n-warn" x="198" y="160" width="22" height="30" rx="3" />
      <text class="t-xs t-on-warn" x="209" y="175">KV</text>
      <text class="t-sm t-b" x="125" y="222">KV önbelleği: 8 birim</text>
      <text class="t-xs t-muted" x="125" y="244">en kaliteli, en çok bellek</text>
      <rect class="n-ghost" x="250" y="14" width="220" height="250" rx="8" />
      <text class="t-b" x="360" y="36">GQA</text>
      <text class="t-xs t-muted" x="360" y="56">4 sorgu bir KV'yi paylaşır</text>
      <rect class="n-info" x="267" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="276" y="89">S</text>
      <rect class="n-info" x="291" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="300" y="89">S</text>
      <rect class="n-info" x="315" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="324" y="89">S</text>
      <rect class="n-info" x="339" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="348" y="89">S</text>
      <rect class="n-info" x="363" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="372" y="89">S</text>
      <rect class="n-info" x="387" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="396" y="89">S</text>
      <rect class="n-info" x="411" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="420" y="89">S</text>
      <rect class="n-info" x="435" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="444" y="89">S</text>
      <path class="l l-thin" d="M276 102 L312 160" />
      <path class="l l-thin" d="M300 102 L312 160" />
      <path class="l l-thin" d="M324 102 L312 160" />
      <path class="l l-thin" d="M348 102 L312 160" />
      <path class="l l-thin" d="M372 102 L408 160" />
      <path class="l l-thin" d="M396 102 L408 160" />
      <path class="l l-thin" d="M420 102 L408 160" />
      <path class="l l-thin" d="M444 102 L408 160" />
      <rect class="n-warn" x="285" y="160" width="54" height="30" rx="3" />
      <text class="t-xs t-on-warn" x="312" y="175">K, V</text>
      <rect class="n-warn" x="381" y="160" width="54" height="30" rx="3" />
      <text class="t-xs t-on-warn" x="408" y="175">K, V</text>
      <text class="t-sm t-b" x="360" y="222">KV önbelleği: 2 birim</text>
      <text class="t-xs t-muted" x="360" y="244">Llama 3 8B: 32 sorgu, 8 KV</text>
      <rect class="n-ghost" x="485" y="14" width="220" height="250" rx="8" />
      <text class="t-b" x="595" y="36">MQA</text>
      <text class="t-xs t-muted" x="595" y="56">bütün sorgular tek KV</text>
      <rect class="n-info" x="502" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="511" y="89">S</text>
      <rect class="n-info" x="526" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="535" y="89">S</text>
      <rect class="n-info" x="550" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="559" y="89">S</text>
      <rect class="n-info" x="574" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="583" y="89">S</text>
      <rect class="n-info" x="598" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="607" y="89">S</text>
      <rect class="n-info" x="622" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="631" y="89">S</text>
      <rect class="n-info" x="646" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="655" y="89">S</text>
      <rect class="n-info" x="670" y="76" width="18" height="26" rx="3" />
      <text class="t-xs t-on-info" x="679" y="89">S</text>
      <path class="l l-thin" d="M511 102 L595 160" />
      <path class="l l-thin" d="M535 102 L595 160" />
      <path class="l l-thin" d="M559 102 L595 160" />
      <path class="l l-thin" d="M583 102 L595 160" />
      <path class="l l-thin" d="M607 102 L595 160" />
      <path class="l l-thin" d="M631 102 L595 160" />
      <path class="l l-thin" d="M655 102 L595 160" />
      <path class="l l-thin" d="M679 102 L595 160" />
      <rect class="n-warn" x="555" y="160" width="80" height="30" rx="3" />
      <text class="t-xs t-on-warn" x="595" y="175">K, V</text>
      <text class="t-sm t-b" x="595" y="222">KV önbelleği: 1 birim</text>
      <text class="t-xs t-muted" x="595" y="244">en az bellek, biraz kayıp</text>
    </svg>
  </DiagramFrame>
</template>
