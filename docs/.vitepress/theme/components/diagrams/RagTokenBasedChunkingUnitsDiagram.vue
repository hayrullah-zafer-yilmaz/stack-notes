<template>
  <DiagramFrame caption="Aynı izin politikası Türkçe ve İngilizce olarak dört birimle ölçüldü (tiktoken 0.14.0). İngilizce çeviri karakter ve sözcük olarak daha uzun, ama token olarak daha kısa. Türkçe metin cl100k ile 295, o200k ile 223 token tutuyor; o200k ile bir token Türkçede ortalama 3,2, İngilizcede 4,2 karaktere karşılık geliyor. Sayılar sayfadaki koddan gelir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r05m-title r05m-desc">
      <title id="r05m-title">Aynı içerik, dört birim</title>
      <desc id="r05m-desc">Yatay çubuk grafiği, her birim için Türkçe ve İngilizce iki çubuk. Karakter: Türkçe 712, İngilizce 806. Sözcük: Türkçe 110, İngilizce 146. cl100k token: Türkçe 295, İngilizce 192. o200k token: Türkçe 223, İngilizce 190.</desc>

      <rect class="n-info" x="170" y="14" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="190" y="20">Türkçe</text>
      <rect class="n-accent" x="250" y="14" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="270" y="20">İngilizce</text>

      <text class="t-sm t-b t-start" x="20" y="68">karakter</text>
      <rect class="n-info" x="170" y="50" width="406" height="16" rx="2" />
      <text class="t-xs t-start" x="582" y="58">712</text>
      <rect class="n-accent" x="170" y="70" width="459" height="16" rx="2" />
      <text class="t-xs t-start" x="635" y="78">806</text>

      <text class="t-sm t-b t-start" x="20" y="124">sözcük</text>
      <rect class="n-info" x="170" y="106" width="63" height="16" rx="2" />
      <text class="t-xs t-start" x="239" y="114">110</text>
      <rect class="n-accent" x="170" y="126" width="83" height="16" rx="2" />
      <text class="t-xs t-start" x="259" y="134">146</text>

      <text class="t-sm t-b t-start" x="20" y="180">token (cl100k)</text>
      <rect class="n-info" x="170" y="162" width="168" height="16" rx="2" />
      <text class="t-xs t-start" x="344" y="170">295</text>
      <rect class="n-accent" x="170" y="182" width="109" height="16" rx="2" />
      <text class="t-xs t-start" x="285" y="190">192</text>

      <text class="t-sm t-b t-start" x="20" y="236">token (o200k)</text>
      <rect class="n-info" x="170" y="218" width="127" height="16" rx="2" />
      <text class="t-xs t-start" x="303" y="226">223</text>
      <rect class="n-accent" x="170" y="238" width="108" height="16" rx="2" />
      <text class="t-xs t-start" x="284" y="246">190</text>

      <path class="l-axis" d="M170 44 V262" />
      <text class="t-xs t-muted" x="360" y="284">o200k ile token başına karakter: Türkçe 3,2, İngilizce 4,2</text>
    </svg>
  </DiagramFrame>
</template>
