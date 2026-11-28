<template>
  <DiagramFrame caption="Uyarlanabilir RAG (Jeong ve arkadaşları, 2024). Küçük bir sınıflandırıcı sorunun karmaşıklığını üç etiketten biriyle tahmin eder ve soru o etiketin yoluna gider. A etiketli sorular hiç getirme yapılmadan, B etiketliler tek bir getirmeyle, C etiketliler getirme ile akıl yürütmenin dönüşümlü tekrarlandığı çok adımlı bir yöntemle cevaplanır. Yollar aşağı indikçe doğruluk şansı ve maliyet birlikte artar.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r10e-title r10e-desc">
      <title id="r10e-title">Uyarlanabilir RAG: sınıflandırıcı ve üç yol</title>
      <desc id="r10e-desc">Solda soru kutusu, ortada sınıflandırıcı. Sınıflandırıcıdan üç ok çıkar. Üstteki ok A yoluna gider: getirmesiz, yalnızca LLM, sıfır getirme. Ortadaki ok B yoluna gider: tek adım, bir getirme sonra LLM. Alttaki ok C yoluna gider: çok adım, getirme ve LLM döngüsü, birkaç getirme.</desc>
      <defs>
        <marker id="r10e-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="16" y="106" width="90" height="48" rx="8" />
      <text class="t-sm t-b" x="61" y="130">Soru</text>
      <path class="l" d="M106 130 H134" marker-end="url(#r10e-ah)" />

      <rect class="n-accent" x="136" y="92" width="144" height="76" rx="8" />
      <text class="t-sm t-b t-on-accent" x="208" y="114">Sınıflandırıcı</text>
      <text class="t-xs t-on-accent" x="208" y="134">küçük dil modeli</text>
      <text class="t-xs t-on-accent" x="208" y="152">etiket: A, B ya da C</text>

      <path class="l" d="M280 120 L318 52" marker-end="url(#r10e-ah)" />
      <path class="l" d="M280 130 H318" marker-end="url(#r10e-ah)" />
      <path class="l" d="M280 140 L318 208" marker-end="url(#r10e-ah)" />

      <rect class="n-tip" x="320" y="30" width="384" height="44" rx="8" />
      <text class="t-sm t-b t-on-tip t-start" x="334" y="52">A · getirmesiz: yalnızca LLM</text>
      <text class="t-xs t-on-tip t-end" x="692" y="52">0 getirme</text>

      <rect class="n-info" x="320" y="108" width="384" height="44" rx="8" />
      <text class="t-sm t-b t-on-info t-start" x="334" y="130">B · tek adım: getir, sonra LLM</text>
      <text class="t-xs t-on-info t-end" x="692" y="130">1 getirme</text>

      <rect class="n-warn" x="320" y="186" width="384" height="44" rx="8" />
      <text class="t-sm t-b t-on-warn t-start" x="334" y="208">C · çok adım: getir ve düşün, tekrarla</text>
      <text class="t-xs t-on-warn t-end" x="692" y="208">birkaç getirme</text>

      <text class="t-xs t-muted" x="512" y="248">aşağı indikçe: daha çok soru çözülür, daha çok süre ve maliyet</text>
    </svg>
  </DiagramFrame>
</template>
