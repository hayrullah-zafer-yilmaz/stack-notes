<template>
  <DiagramFrame caption="Ebeveyn belge getirmenin sorgu anındaki adımları. Çocuk indeksinden gelen dört sonuç, ebeveyn kimliklerine çevrilince üç ebeveyne iner, çünkü c3 ile c4 aynı ebeveyne (P1) aittir. Ebeveyn metinleri belge deposundan okunur ve puan sırasıyla token bütçesine eklenir; sığmayan bir ebeveynin yerine onun bulunan çocuğu konur.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r08e-title r08e-desc">
      <title id="r08e-title">Çocuklardan ebeveynlere, ebeveynlerden bağlama</title>
      <desc id="r08e-desc">Üç sütun. Soldaki sütunda çocuk araması sonuçları: c3 ve c4 P1'e, c7 P2'ye, c9 P3'e aittir ve puanları 0,82, 0,78, 0,80 ve 0,74'tür. Ortadaki sütunda tekilleştirilmiş üç ebeveyn: P1 iki çocukla 0,82, P2 bir çocukla 0,80, P3 bir çocukla 0,74. Sağdaki sütunda bağlam: P1 ve P2 tam metin olarak girer, P3 sığmazsa yerine c9 girer.</desc>
      <defs>
        <marker id="r08e-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="100" y="22">1. Çocuk araması</text>
      <text class="t-sm t-b" x="360" y="22">2-3. Ebeveynler</text>
      <text class="t-sm t-b" x="600" y="22">4-5. Bağlam</text>

      <rect class="n-info" x="30" y="45" width="140" height="30" rx="5" />
      <text class="t-sm t-mono t-on-info" x="100" y="60">c3 → P1  0,82</text>
      <rect class="n-tip" x="30" y="90" width="140" height="30" rx="5" />
      <text class="t-sm t-mono t-on-tip" x="100" y="105">c7 → P2  0,80</text>
      <rect class="n-info" x="30" y="135" width="140" height="30" rx="5" />
      <text class="t-sm t-mono t-on-info" x="100" y="150">c4 → P1  0,78</text>
      <rect class="n-warn" x="30" y="180" width="140" height="30" rx="5" />
      <text class="t-sm t-mono t-on-warn" x="100" y="195">c9 → P3  0,74</text>

      <path class="l" d="M170 60 L286 70" marker-end="url(#r08e-ah)" />
      <path class="l" d="M170 150 L286 80" marker-end="url(#r08e-ah)" />
      <path class="l" d="M170 105 L286 135" marker-end="url(#r08e-ah)" />
      <path class="l" d="M170 195 L286 200" marker-end="url(#r08e-ah)" />

      <rect class="n-info" x="290" y="45" width="140" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="360" y="62">P1</text>
      <text class="t-xs t-on-info" x="360" y="80">2 çocuk, puan 0,82</text>
      <rect class="n-tip" x="290" y="110" width="140" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="360" y="127">P2</text>
      <text class="t-xs t-on-tip" x="360" y="145">1 çocuk, puan 0,80</text>
      <rect class="n-warn" x="290" y="175" width="140" height="50" rx="8" />
      <text class="t-sm t-b t-on-warn" x="360" y="192">P3</text>
      <text class="t-xs t-on-warn" x="360" y="210">1 çocuk, puan 0,74</text>

      <rect class="n" x="500" y="40" width="200" height="190" rx="10" />
      <text class="t-xs t-muted" x="600" y="56">bütçe: puan sırasıyla</text>
      <rect class="n-info" x="514" y="70" width="172" height="44" rx="6" />
      <text class="t-sm t-b t-on-info" x="600" y="92">P1 (tam metin)</text>
      <rect class="n-tip" x="514" y="124" width="172" height="34" rx="6" />
      <text class="t-sm t-b t-on-tip" x="600" y="141">P2 (tam metin)</text>
      <rect class="n-warn" x="514" y="168" width="172" height="44" rx="6" />
      <text class="t-sm t-b t-on-warn" x="600" y="183">P3 sığmazsa:</text>
      <text class="t-xs t-on-warn" x="600" y="200">yalnızca c9</text>

      <path class="l" d="M430 70 H510" marker-end="url(#r08e-ah)" />
      <path class="l" d="M430 135 L510 141" marker-end="url(#r08e-ah)" />
      <path class="l" d="M430 200 L510 190" marker-end="url(#r08e-ah)" />

      <text class="t-sm t-b t-accent" x="230" y="252">4 çocuk → 3 ebeveyn</text>
      <text class="t-xs t-muted" x="600" y="252">metinler belge deposundan okunur</text>
    </svg>
  </DiagramFrame>
</template>
