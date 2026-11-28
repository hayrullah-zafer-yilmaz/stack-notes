<template>
  <DiagramFrame caption="2017'de yayımlanan Transformer'ın iki yarısı vardı: girdiyi okuyan kodlayıcı ve çıktıyı yazan kod çözücü. Sonraki modeller bu iki yarıdan birini ya da ikisini birden aldı. BERT yalnızca kodlayıcıyı, GPT yalnızca kod çözücüyü kullandı; T5 ve BART ikisini birlikte tuttu. Bugünkü sohbet LLM'lerinin büyük çoğunluğu sağdaki daldandır.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="lmj1-title lmj1-desc">
      <title id="lmj1-title">Transformer'dan çıkan üç mimari dal</title>
      <desc id="lmj1-desc">En üstte Attention Is All You Need, 2017 kutusu. Ondan üç ok çıkar: solda yalnızca kodlayıcı dalı (BERT, RoBERTa, Sentence-BERT, ModernBERT), ortada kodlayıcı-kod çözücü dalı (Transformer, T5, BART, mT5 ve Flan-T5), sağda yalnızca kod çözücü dalı (GPT-1, GPT-2, GPT-3, Llama, Mistral, Qwen).</desc>
      <defs>
        <marker id="lmj1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="190" y="18" width="340" height="58" rx="6" />
      <text class="t-b t-on-accent" x="360" y="38">Attention Is All You Need</text>
      <text class="t-xs t-on-accent" x="360" y="58">Vaswani vd., 2017 · kodlayıcı + kod çözücü</text>

      <path class="l" d="M360 76 V100 H125 V126" marker-end="url(#lmj1-ah)" />
      <path class="l" d="M360 100 V126" marker-end="url(#lmj1-ah)" />
      <path class="l" d="M360 100 H595 V126" marker-end="url(#lmj1-ah)" />

      <rect class="n-info" x="20" y="130" width="210" height="58" rx="6" />
      <text class="t-b t-on-info" x="125" y="150">Yalnızca kodlayıcı</text>
      <text class="t-xs t-on-info" x="125" y="170">çift yönlü dikkat · anlama</text>

      <rect class="n" x="255" y="130" width="210" height="58" rx="6" />
      <text class="t-b" x="360" y="150">Kodlayıcı-kod çözücü</text>
      <text class="t-xs t-muted" x="360" y="170">okur, sonra yazar · dönüştürme</text>

      <rect class="n-tip" x="490" y="130" width="210" height="58" rx="6" />
      <text class="t-b t-on-tip" x="595" y="150">Yalnızca kod çözücü</text>
      <text class="t-xs t-on-tip" x="595" y="170">nedensel dikkat · üretme</text>

      <path class="l l-thin" d="M125 188 V206" />
      <path class="l l-thin" d="M360 188 V206" />
      <path class="l l-thin" d="M595 188 V206" />

      <rect class="n-plain" x="20" y="206" width="210" height="106" rx="6" />
      <text class="t-sm" x="125" y="228">BERT (2018)</text>
      <text class="t-sm" x="125" y="250">RoBERTa (2019)</text>
      <text class="t-sm" x="125" y="272">Sentence-BERT (2019)</text>
      <text class="t-sm" x="125" y="294">ModernBERT (2024)</text>

      <rect class="n-plain" x="255" y="206" width="210" height="106" rx="6" />
      <text class="t-sm" x="360" y="228">Transformer (2017)</text>
      <text class="t-sm" x="360" y="250">T5 (2019) · BART (2019)</text>
      <text class="t-sm" x="360" y="272">mT5 (2020)</text>
      <text class="t-sm" x="360" y="294">Flan-T5 (2022)</text>

      <rect class="n-plain" x="490" y="206" width="210" height="106" rx="6" />
      <text class="t-sm" x="595" y="228">GPT-1 (2018) · GPT-2 (2019)</text>
      <text class="t-sm" x="595" y="250">GPT-3 (2020)</text>
      <text class="t-sm" x="595" y="272">Llama, Mistral, Qwen</text>
      <text class="t-sm" x="595" y="294">sohbet LLM'lerinin çoğu</text>
    </svg>
  </DiagramFrame>
</template>
