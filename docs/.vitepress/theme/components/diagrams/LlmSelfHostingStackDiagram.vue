<template>
  <DiagramFrame caption="Açık ağırlıklı bir modeli kendi sunucunuzda çalıştırmak. Ağırlık dosyası bir kez indirilir; sonra bir çıkarım motoru onu belleğe yükler ve uygulamanıza bir uç nokta sunar. İstemler ve cevaplar kurumunuzun sınırları içinde kalır, ama donanım, bakım ve güncelleme de sizin işiniz olur.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="lmb4-title lmb4-desc">
      <title id="lmb4-title">Açık ağırlıklı bir modelin kendi sunucuda çalıştırılması</title>
      <desc id="lmb4-desc">Solda model deposu. Ondan sağa, kesikli bir sınırın içine bir ok gider. Sınırın içinde ağırlık dosyası, çıkarım motoru ve uygulama soldan sağa oklarla bağlıdır. Altta istemlerin ve cevapların sınırın dışına çıkmadığı yazar.</desc>
      <defs>
        <marker id="lmb4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="85" y="80">bir kez indirilir</text>
      <rect class="n" x="20" y="95" width="130" height="60" rx="6" />
      <text class="t-b" x="85" y="117">Model deposu</text>
      <text class="t-xs t-muted" x="85" y="137">ör. Hugging Face</text>

      <rect class="n-ghost" x="185" y="30" width="515" height="190" rx="10" />
      <text class="t-sm t-b t-start" x="200" y="50">Sizin sunucunuz ya da kurum ağınız</text>

      <rect class="n" x="200" y="95" width="140" height="60" rx="6" />
      <text class="t-b" x="270" y="117">Ağırlık dosyası</text>
      <text class="t-xs t-muted" x="270" y="137">.safetensors, .gguf</text>

      <rect class="n-accent" x="365" y="95" width="170" height="60" rx="6" />
      <text class="t-b t-on-accent" x="450" y="117">Çıkarım motoru</text>
      <text class="t-xs t-on-accent" x="450" y="137">llama.cpp, vLLM, Ollama</text>

      <rect class="n-tip" x="560" y="95" width="125" height="60" rx="6" />
      <text class="t-b t-on-tip" x="622" y="117">Uygulamanız</text>
      <text class="t-xs t-on-tip" x="622" y="137">sohbet, arama</text>

      <path class="l" d="M150 125 H196" marker-end="url(#lmb4-ah)" />
      <path class="l" d="M340 125 H361" marker-end="url(#lmb4-ah)" />
      <path class="l" d="M535 125 H556" marker-end="url(#lmb4-ah)" />

      <text class="t-xs t-muted" x="442" y="182">İstemler ve cevaplar bu sınırın dışına çıkmaz.</text>
      <text class="t-xs t-muted" x="442" y="200">GPU, bakım ve güncelleme de sizin sorumluluğunuzdadır.</text>
    </svg>
  </DiagramFrame>
</template>
