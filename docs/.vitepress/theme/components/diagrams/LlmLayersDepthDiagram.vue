<template>
  <DiagramFrame caption="Bazı modellerin katman (blok) sayıları, yayımlanan makale ve yapılandırma dosyalarından. Llama 3 8B ile Mistral 7B aynı derinliktedir. En büyük modeller yüzden fazla blok kullanır.">
    <svg viewBox="0 0 720 306" role="img" aria-labelledby="lmc4-title lmc4-desc">
      <title id="lmc4-title">Modellerin katman sayıları</title>
      <desc id="lmc4-desc">Yatay çubuk grafik. GPT-2 küçük 12, Qwen2.5 7B 28, Mistral 7B 32, Llama 3 8B 32, Llama 3 70B 80, GPT-3 175B 96 ve Llama 3 405B 126 katmana sahiptir.</desc>

      <text class="t-sm t-end" x="170" y="37">GPT-2 (küçük, 2019)</text>
      <rect class="n-info" x="182" y="24" width="43" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="233" y="37">12</text>
      <text class="t-sm t-end" x="170" y="73">Qwen2.5 7B</text>
      <rect class="n-info" x="182" y="60" width="101" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="291" y="73">28</text>
      <text class="t-sm t-end" x="170" y="109">Mistral 7B</text>
      <rect class="n-info" x="182" y="96" width="115" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="305" y="109">32</text>
      <text class="t-sm t-end" x="170" y="145">Llama 3 8B</text>
      <rect class="n-accent" x="182" y="132" width="115" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="305" y="145">32</text>
      <text class="t-sm t-end" x="170" y="181">Llama 3 70B</text>
      <rect class="n-info" x="182" y="168" width="288" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="478" y="181">80</text>
      <text class="t-sm t-end" x="170" y="217">GPT-3 175B</text>
      <rect class="n-info" x="182" y="204" width="346" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="536" y="217">96</text>
      <text class="t-sm t-end" x="170" y="253">Llama 3 405B</text>
      <rect class="n-info" x="182" y="240" width="454" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="644" y="253">126</text>

      <path class="l-axis" d="M182 16 V274" />
      <text class="t-xs t-muted" x="400" y="292">katman sayısı: girdinin sırayla geçtiği blok sayısı</text>
    </svg>
  </DiagramFrame>
</template>
