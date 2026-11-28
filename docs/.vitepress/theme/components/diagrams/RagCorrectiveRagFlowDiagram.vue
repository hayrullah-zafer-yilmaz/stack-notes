<template>
  <DiagramFrame caption="Düzeltici RAG (CRAG, Yan ve arkadaşları, 2024). Hafif bir değerlendirici getirilen her belgeye -1 ile 1 arasında bir ilgi puanı verir. En az bir belge üst eşiği geçerse eylem DOĞRU'dur ve belgeler ayıklanarak kullanılır. Bütün belgeler alt eşiğin altındaysa eylem YANLIŞ'tır; belgeler atılır ve web aramasına gidilir. Arada kalan her durum BELİRSİZ'dir ve iki bilgi kaynağı birlikte kullanılır. Üretici, hangi yoldan gelirse gelsin ayıklanmış bilgiyle cevap verir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r10g-title r10g-desc">
      <title id="r10g-title">CRAG: değerlendirici ve üç düzeltici eylem</title>
      <desc id="r10g-desc">Solda soru ve getirilen belgeler, ardından değerlendirici kutusu. Değerlendiriciden üç ok çıkar: üstte DOĞRU, ortada BELİRSİZ, altta YANLIŞ. DOĞRU yolu belgeleri ayıklamaya, YANLIŞ yolu web'de aramaya ve sonucu ayıklamaya, BELİRSİZ yolu ikisini birleştirmeye gider. Üç yol sağdaki üretici kutusunda birleşir.</desc>
      <defs>
        <marker id="r10g-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="116" width="104" height="58" rx="8" />
      <text class="t-sm t-b" x="62" y="136">Soru ve</text>
      <text class="t-sm t-b" x="62" y="154">belgeler</text>
      <path class="l" d="M114 145 H134" marker-end="url(#r10g-ah)" />

      <rect class="n-accent" x="136" y="104" width="124" height="82" rx="8" />
      <text class="t-sm t-b t-on-accent" x="198" y="126">Değerlendirici</text>
      <text class="t-xs t-on-accent" x="198" y="148">her belgeye bir</text>
      <text class="t-xs t-on-accent" x="198" y="166">puan: -1 ile 1</text>

      <path class="l" d="M260 130 L288 54" marker-end="url(#r10g-ah)" />
      <path class="l" d="M260 145 H288" marker-end="url(#r10g-ah)" />
      <path class="l" d="M260 160 L288 236" marker-end="url(#r10g-ah)" />

      <rect class="n-tip" x="290" y="28" width="120" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="350" y="46">DOĞRU</text>
      <text class="t-xs t-on-tip" x="350" y="64">biri eşiği geçer</text>

      <rect class="n-warn" x="290" y="120" width="120" height="50" rx="8" />
      <text class="t-sm t-b t-on-warn" x="350" y="138">BELİRSİZ</text>
      <text class="t-xs t-on-warn" x="350" y="156">arada kalan durum</text>

      <rect class="n-danger" x="290" y="212" width="120" height="50" rx="8" />
      <text class="t-sm t-b t-on-danger" x="350" y="230">YANLIŞ</text>
      <text class="t-xs t-on-danger" x="350" y="248">hepsi eşik altında</text>

      <path class="l" d="M410 53 H430" marker-end="url(#r10g-ah)" />
      <path class="l" d="M410 145 H430" marker-end="url(#r10g-ah)" />
      <path class="l" d="M410 237 H430" marker-end="url(#r10g-ah)" />

      <rect class="n" x="432" y="28" width="148" height="50" rx="8" />
      <text class="t-xs t-b" x="506" y="46">belgeleri ayıkla</text>
      <text class="t-xs t-muted" x="506" y="64">iç bilgi</text>

      <rect class="n" x="432" y="120" width="148" height="50" rx="8" />
      <text class="t-xs t-b" x="506" y="138">ikisini birleştir</text>
      <text class="t-xs t-muted" x="506" y="156">iç ve dış bilgi</text>

      <rect class="n" x="432" y="212" width="148" height="50" rx="8" />
      <text class="t-xs t-b" x="506" y="230">sorguyu yeniden yaz,</text>
      <text class="t-xs t-b" x="506" y="248">web'de ara, ayıkla</text>

      <path class="l" d="M580 53 L608 130" marker-end="url(#r10g-ah)" />
      <path class="l" d="M580 145 H608" marker-end="url(#r10g-ah)" />
      <path class="l" d="M580 237 L608 160" marker-end="url(#r10g-ah)" />

      <rect class="n-info" x="610" y="112" width="98" height="66" rx="8" />
      <text class="t-sm t-b t-on-info" x="659" y="136">Üretici</text>
      <text class="t-xs t-on-info" x="659" y="156">cevap</text>
    </svg>
  </DiagramFrame>
</template>
