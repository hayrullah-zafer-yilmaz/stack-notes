<template>
  <DiagramFrame caption="Bazı modellerin sözlük boyutları, yapılandırma dosyalarından ve teknik raporlardan. Gemma için değer, Gemma teknik raporundaki tablodan alındı; metin bu sayıyı kısaca “256k” diye anar. Yıllar ilerledikçe sözlükler büyüdü, çünkü çok dilli metinleri daha az token'la yazmak istendi.">
    <svg viewBox="0 0 720 234" role="img" aria-labelledby="lmc10-title lmc10-desc">
      <title id="lmc10-title">Modellerin sözlük boyutları</title>
      <desc id="lmc10-desc">Yatay çubuk grafik. Mistral 7B 32.000, GPT-2 50.257, Llama 3 128.256, Qwen2.5 7B 152.064 ve Gemma 256.128 girdilik sözlüğe sahiptir.</desc>

      <text class="t-sm t-end" x="170" y="37">Mistral 7B (2023)</text>
      <rect class="n-info" x="182" y="24" width="54" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="244" y="37">32.000</text>
      <text class="t-sm t-end" x="170" y="73">GPT-2 (2019)</text>
      <rect class="n-info" x="182" y="60" width="84" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="274" y="73">50.257</text>
      <text class="t-sm t-end" x="170" y="109">Llama 3 (2024)</text>
      <rect class="n-accent" x="182" y="96" width="215" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="405" y="109">128.256</text>
      <text class="t-sm t-end" x="170" y="145">Qwen2.5 7B (2024)</text>
      <rect class="n-info" x="182" y="132" width="255" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="445" y="145">152.064</text>
      <text class="t-sm t-end" x="170" y="181">Gemma (2024)</text>
      <rect class="n-info" x="182" y="168" width="430" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="620" y="181">256.128</text>

      <path class="l-axis" d="M182 16 V202" />
      <text class="t-xs t-muted" x="400" y="220">sözlük boyutu: modelin tanıdığı farklı token sayısı (gömme tablosunun satır sayısı)</text>
    </svg>
  </DiagramFrame>
</template>
