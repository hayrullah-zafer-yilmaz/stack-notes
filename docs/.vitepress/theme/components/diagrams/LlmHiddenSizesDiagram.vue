<template>
  <DiagramFrame caption="Bazı modellerin gizli boyutları, yayımlanan makale ve yapılandırma dosyalarından. Gizli boyut büyüdükçe her bloktaki parametre sayısı bu sayının karesiyle artar: 8.192'lik bir model, 4.096'lık bir modele göre blok başına yaklaşık dört kat parametre taşır.">
    <svg viewBox="0 0 720 306" role="img" aria-labelledby="lmc6-title lmc6-desc">
      <title id="lmc6-title">Modellerin gizli boyutları</title>
      <desc id="lmc6-desc">Yatay çubuk grafik. GPT-2 küçük 768, Qwen2.5 7B 3.584, Mistral 7B 4.096, Llama 3 8B 4.096, Llama 3 70B 8.192, GPT-3 175B 12.288 ve Llama 3 405B 16.384 gizli boyuta sahiptir.</desc>

      <text class="t-sm t-end" x="170" y="37">GPT-2 (küçük)</text>
      <rect class="n-info" x="182" y="24" width="21" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="211" y="37">768</text>
      <text class="t-sm t-end" x="170" y="73">Qwen2.5 7B</text>
      <rect class="n-info" x="182" y="60" width="96" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="286" y="73">3.584</text>
      <text class="t-sm t-end" x="170" y="109">Mistral 7B</text>
      <rect class="n-info" x="182" y="96" width="110" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="300" y="109">4.096</text>
      <text class="t-sm t-end" x="170" y="145">Llama 3 8B</text>
      <rect class="n-accent" x="182" y="132" width="110" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="300" y="145">4.096</text>
      <text class="t-sm t-end" x="170" y="181">Llama 3 70B</text>
      <rect class="n-info" x="182" y="168" width="220" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="410" y="181">8.192</text>
      <text class="t-sm t-end" x="170" y="217">GPT-3 175B</text>
      <rect class="n-info" x="182" y="204" width="330" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="520" y="217">12.288</text>
      <text class="t-sm t-end" x="170" y="253">Llama 3 405B</text>
      <rect class="n-info" x="182" y="240" width="440" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="630" y="253">16.384</text>

      <path class="l-axis" d="M182 16 V274" />
      <text class="t-xs t-muted" x="400" y="292">gizli boyut: her token vektöründeki sayı adedi</text>
    </svg>
  </DiagramFrame>
</template>
