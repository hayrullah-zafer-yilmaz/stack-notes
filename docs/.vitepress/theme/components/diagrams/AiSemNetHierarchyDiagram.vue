<template>
  <DiagramFrame caption="Collins ve Quillian'ın 1969 deneyindeki türden bir hiyerarşi. Her özellik yalnızca bir kez, en genel geçerli olduğu düzeyde yazılır; alt kavramlar onu kalıtımla alır. Devekuşunun “uçamaz” bilgisi, kuştan gelen “uçar” bilgisini kendi düzeyinde ezen bir istisnadır.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="yzc5-title yzc5-desc">
      <title id="yzc5-title">Hayvan kavramlarının “bir türüdür” hiyerarşisi</title>
      <desc id="yzc5-desc">En üstte hayvan kavramı ve özellikleri vardır: derisi var, nefes alır, hareket eder. Altında kuş ve balık, onların altında kanarya, devekuşu, köpekbalığı ve somon bulunur. Her alt kavramdan üst kavramına "bir türüdür" oku gider. Devekuşu kutusundaki "uçamaz" bilgisi istisna olarak vurgulanmıştır.</desc>
      <defs>
        <marker id="yzc5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="230" y="20" width="260" height="56" rx="6" />
      <text class="t-b t-on-accent" x="360" y="38">hayvan</text>
      <text class="t-xs t-on-accent" x="360" y="60">derisi var · nefes alır · hareket eder</text>

      <rect class="n-info" x="80" y="130" width="240" height="56" rx="6" />
      <text class="t-b t-on-info" x="200" y="148">kuş</text>
      <text class="t-xs t-on-info" x="200" y="170">kanatları var · uçar · tüyleri var</text>

      <rect class="n-info" x="400" y="130" width="240" height="56" rx="6" />
      <text class="t-b t-on-info" x="520" y="148">balık</text>
      <text class="t-xs t-on-info" x="520" y="170">yüzgeçleri var · yüzer · solungaç</text>

      <path class="l" d="M200 130 L296 80" marker-end="url(#yzc5-ah)" />
      <path class="l" d="M520 130 L424 80" marker-end="url(#yzc5-ah)" />
      <text class="t-xs t-muted" x="190" y="100">bir türüdür</text>
      <text class="t-xs t-muted" x="530" y="100">bir türüdür</text>

      <rect class="n" x="20" y="250" width="150" height="62" rx="6" />
      <text class="t-b" x="95" y="268">kanarya</text>
      <text class="t-xs t-muted" x="95" y="286">şarkı söyler</text>
      <text class="t-xs t-muted" x="95" y="302">sarıdır</text>

      <rect class="n" x="190" y="250" width="150" height="62" rx="6" />
      <text class="t-b" x="265" y="268">devekuşu</text>
      <text class="t-xs t-muted" x="265" y="286">boyu uzun</text>
      <text class="t-xs t-danger t-b" x="265" y="302">uçamaz (istisna)</text>

      <rect class="n" x="380" y="250" width="150" height="62" rx="6" />
      <text class="t-b" x="455" y="268">köpekbalığı</text>
      <text class="t-xs t-muted" x="455" y="286">ısırır</text>
      <text class="t-xs t-muted" x="455" y="302">tehlikelidir</text>

      <rect class="n" x="550" y="250" width="150" height="62" rx="6" />
      <text class="t-b" x="625" y="268">somon</text>
      <text class="t-xs t-muted" x="625" y="286">pembedir</text>
      <text class="t-xs t-muted" x="625" y="302">yenir</text>

      <path class="l" d="M95 250 L158 190" marker-end="url(#yzc5-ah)" />
      <path class="l" d="M265 250 L240 190" marker-end="url(#yzc5-ah)" />
      <path class="l" d="M455 250 L480 190" marker-end="url(#yzc5-ah)" />
      <path class="l" d="M625 250 L562 190" marker-end="url(#yzc5-ah)" />
    </svg>
  </DiagramFrame>
</template>
