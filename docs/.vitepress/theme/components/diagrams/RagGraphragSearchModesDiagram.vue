<template>
  <DiagramFrame caption="GraphRAG'in iki temel sorgu biçimi. Küresel arama bütün koleksiyonu ilgilendiren sorular içindir: seçilen düzeydeki her topluluk özetinden ayrı bir kısmi cevap üretilir ve 0 ile 100 arasında puanlanır (map), puanı 0 olanlar atılır ve kalanlar puan sırasıyla tek cevapta birleştirilir (reduce). Yerel arama belirli varlıklar hakkındaki sorular içindir: sorudaki varlıklardan başlanır, komşu varlıklar, ilişkiler, ilgili metin birimleri ve topluluk raporları bağlama toplanır. Puanlar yalnızca örnektir.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="r10l-title r10l-desc">
      <title id="r10l-title">GraphRAG: küresel arama ve yerel arama</title>
      <desc id="r10l-desc">İki panel. Solda küresel arama: soru, dört topluluk özeti, her birinden puanlı bir kısmi cevap, puanı sıfır olanın elenmesi ve birleştirme kutusu. Sağda yerel arama: soru, sorudaki varlık, ondan çıkan komşular, ilişkiler, metin birimleri ve topluluk raporu, bunların bağlamda toplanması ve cevap.</desc>
      <defs>
        <marker id="r10l-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="8" y="12" width="346" height="258" rx="10" />
      <text class="t-sm t-b t-start" x="20" y="32">Küresel arama</text>
      <text class="t-xs t-muted t-start" x="20" y="50">"Koleksiyondaki ana temalar neler?"</text>

      <rect class="n-accent" x="20" y="70" width="70" height="30" rx="5" />
      <text class="t-xs t-on-accent" x="55" y="85">özet 1</text>
      <rect class="n-accent" x="20" y="110" width="70" height="30" rx="5" />
      <text class="t-xs t-on-accent" x="55" y="125">özet 2</text>
      <rect class="n-accent" x="20" y="150" width="70" height="30" rx="5" />
      <text class="t-xs t-on-accent" x="55" y="165">özet 3</text>
      <rect class="n-accent" x="20" y="190" width="70" height="30" rx="5" />
      <text class="t-xs t-on-accent" x="55" y="205">özet 4</text>

      <path class="l" d="M90 85 H118" marker-end="url(#r10l-ah)" />
      <path class="l" d="M90 125 H118" marker-end="url(#r10l-ah)" />
      <path class="l" d="M90 165 H118" marker-end="url(#r10l-ah)" />
      <path class="l" d="M90 205 H118" marker-end="url(#r10l-ah)" />
      <text class="t-xs t-b" x="104" y="236">map</text>

      <rect class="n" x="120" y="70" width="100" height="30" rx="5" />
      <text class="t-xs" x="170" y="85">kısmi cevap · 70</text>
      <rect class="n" x="120" y="110" width="100" height="30" rx="5" />
      <text class="t-xs" x="170" y="125">kısmi cevap · 50</text>
      <rect class="n-ghost" x="120" y="150" width="100" height="30" rx="5" />
      <text class="t-xs t-muted" x="170" y="165">puan 0: atıldı</text>
      <rect class="n" x="120" y="190" width="100" height="30" rx="5" />
      <text class="t-xs" x="170" y="205">kısmi cevap · 20</text>

      <path class="l" d="M220 85 L248 136" marker-end="url(#r10l-ah)" />
      <path class="l" d="M220 125 L248 142" marker-end="url(#r10l-ah)" />
      <path class="l" d="M220 205 L248 154" marker-end="url(#r10l-ah)" />
      <rect class="n-tip" x="250" y="120" width="94" height="50" rx="8" />
      <text class="t-xs t-b t-on-tip" x="297" y="138">birleştir</text>
      <text class="t-xs t-on-tip" x="297" y="154">(reduce)</text>
      <text class="t-xs t-muted" x="297" y="236">puan sırasıyla</text>

      <rect class="n-ghost" x="366" y="12" width="346" height="258" rx="10" />
      <text class="t-sm t-b t-start" x="378" y="32">Yerel arama</text>
      <text class="t-xs t-muted t-start" x="378" y="50">"Elif Kaya ne açıkladı?"</text>

      <rect class="n-info" x="378" y="120" width="86" height="50" rx="8" />
      <text class="t-xs t-b t-on-info" x="421" y="138">varlık:</text>
      <text class="t-xs t-on-info" x="421" y="154">Elif Kaya</text>

      <path class="l" d="M464 136 L490 85" marker-end="url(#r10l-ah)" />
      <path class="l" d="M464 142 L490 125" marker-end="url(#r10l-ah)" />
      <path class="l" d="M464 150 L490 165" marker-end="url(#r10l-ah)" />
      <path class="l" d="M464 156 L490 205" marker-end="url(#r10l-ah)" />

      <rect class="n" x="492" y="70" width="110" height="30" rx="5" />
      <text class="t-xs" x="547" y="85">komşu varlıklar</text>
      <rect class="n" x="492" y="110" width="110" height="30" rx="5" />
      <text class="t-xs" x="547" y="125">ilişkiler</text>
      <rect class="n" x="492" y="150" width="110" height="30" rx="5" />
      <text class="t-xs" x="547" y="165">metin birimleri</text>
      <rect class="n" x="492" y="190" width="110" height="30" rx="5" />
      <text class="t-xs" x="547" y="205">topluluk raporu</text>

      <path class="l" d="M602 85 L630 136" marker-end="url(#r10l-ah)" />
      <path class="l" d="M602 125 L630 142" marker-end="url(#r10l-ah)" />
      <path class="l" d="M602 165 L630 148" marker-end="url(#r10l-ah)" />
      <path class="l" d="M602 205 L630 154" marker-end="url(#r10l-ah)" />
      <rect class="n-tip" x="632" y="120" width="72" height="50" rx="8" />
      <text class="t-xs t-b t-on-tip" x="668" y="138">bağlam</text>
      <text class="t-xs t-on-tip" x="668" y="154">ve cevap</text>
    </svg>
  </DiagramFrame>
</template>
