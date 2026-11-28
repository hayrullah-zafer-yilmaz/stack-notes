<template>
  <DiagramFrame caption="Tek bir JSON şeması üç yerde iş görür. Prompt'ta alan adları ve açıklamalar modele ne istendiğini anlatır. API'de katı modla verildiğinde çıktı üretim sırasında şemaya uydurulur. Kodda aynı şema, gelen cevabı denetleyen doğrulayıcının kural listesidir. Üçü aynı şemadan üretilirse birbirinden ayrışamaz.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="pee11-title pee11-desc">
      <title id="pee11-title">Bir şemanın üç rolü</title>
      <desc id="pee11-desc">Solda JSON şeması kutusu vardır. Ondan sağa üç ok çıkar. Birinci ok prompt kutusuna gider: alan adları ve açıklamalar modele anlatılır. İkinci ok API kutusuna gider: katı modla üretim sırasında kısıtlanır. Üçüncü ok kod kutusuna gider: doğrulayıcı sorun listesi üretir.</desc>
      <defs>
        <marker id="pee11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="70" width="200" height="120" rx="6" />
      <text class="t-sm t-b t-on-accent" x="120" y="92">JSON şeması</text>
      <text class="t-xs t-mono t-start t-on-accent" x="36" y="118">"type": "object"</text>
      <text class="t-xs t-mono t-start t-on-accent" x="36" y="136">"properties": {...}</text>
      <text class="t-xs t-mono t-start t-on-accent" x="36" y="154">"required": [...]</text>
      <text class="t-xs t-mono t-start t-on-accent" x="36" y="172">"description": "..."</text>

      <path class="l" d="M220 110 C270 110 270 50 316 50" marker-end="url(#pee11-ah)" />
      <path class="l" d="M220 130 H316" marker-end="url(#pee11-ah)" />
      <path class="l" d="M220 150 C270 150 270 210 316 210" marker-end="url(#pee11-ah)" />

      <rect class="n" x="320" y="18" width="380" height="64" rx="6" />
      <text class="t-sm t-b t-start" x="336" y="40">1. Prompt'ta: modele anlatır</text>
      <text class="t-xs t-start t-muted" x="336" y="62">alan adları, tipler, izinli değerler ve açıklamalar</text>

      <rect class="n-info" x="320" y="98" width="380" height="64" rx="6" />
      <text class="t-sm t-b t-start t-on-info" x="336" y="120">2. API'de: üretimi kısıtlar</text>
      <text class="t-xs t-start t-on-info" x="336" y="142">katı mod, desteklenen şema alt kümesi</text>

      <rect class="n-tip" x="320" y="178" width="380" height="64" rx="6" />
      <text class="t-sm t-b t-start t-on-tip" x="336" y="200">3. Kodda: cevabı denetler</text>
      <text class="t-xs t-start t-on-tip" x="336" y="222">doğrulayıcı, onarım için sorun listesi</text>
    </svg>
  </DiagramFrame>
</template>
