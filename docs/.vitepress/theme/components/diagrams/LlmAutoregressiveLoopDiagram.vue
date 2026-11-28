<template>
  <DiagramFrame caption="Özbağlanımlı üretim bir döngüdür. Model bağlama bakıp her token için bir olasılık verir, bir token seçilir, seçilen token bağlamın sonuna eklenir ve döngü yeni bağlamla tekrar başlar. Sağda, oyuncak modelin 'küçük kedi' istemini en olası token'ı seçerek nasıl tamamladığı görülüyor.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="lmf3-title lmf3-desc">
      <title id="lmf3-title">Özbağlanımlı üretim döngüsü</title>
      <desc id="lmf3-desc">Solda dört kutulu bir döngü: 1. Bağlam, 2. Model, 3. Olasılıklar, 4. Token seç; seçilen token bağlama eklenir. Altta durma koşulu: bitiş token'ı ya da token sınırı. Sağda üç adım: 'küçük kedi' bağlamından süt (p = 0,5), 'küçük kedi süt' bağlamından içti (p = 0,667), 'küçük kedi süt içti' bağlamından nokta (p = 1,0) seçilir ve döngü durur.</desc>
      <defs>
        <marker id="lmf3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmf3-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="40" width="140" height="56" rx="6" />
      <text class="t-b t-on-info" x="90" y="60">1. Bağlam</text>
      <text class="t-xs t-on-info" x="90" y="79">şimdiye kadarki token'lar</text>
      <rect class="n-accent" x="190" y="40" width="140" height="56" rx="6" />
      <text class="t-b t-on-accent" x="260" y="60">2. Model</text>
      <text class="t-xs t-on-accent" x="260" y="79">logitleri hesaplar</text>
      <rect class="n" x="190" y="160" width="140" height="56" rx="6" />
      <text class="t-b" x="260" y="180">3. Olasılıklar</text>
      <text class="t-xs t-muted" x="260" y="199">softmax ile</text>
      <rect class="n-tip" x="20" y="160" width="140" height="56" rx="6" />
      <text class="t-b t-on-tip" x="90" y="180">4. Token seç</text>
      <text class="t-xs t-on-tip" x="90" y="199">açgözlü ya da örnekle</text>
      <path class="l" d="M160 68 H186" marker-end="url(#lmf3-ah)" />
      <path class="l" d="M260 96 V156" marker-end="url(#lmf3-ah)" />
      <path class="l" d="M190 188 H164" marker-end="url(#lmf3-ah)" />
      <path class="l-accent" d="M90 160 V100" marker-end="url(#lmf3-ah-accent)" />
      <text class="t-xs t-accent t-end" x="84" y="130">sona ekle</text>
      <rect class="n-warn" x="20" y="246" width="310" height="50" rx="6" />
      <text class="t-sm t-b t-on-warn" x="175" y="263">Dur: bitiş token'ı geldi</text>
      <text class="t-xs t-on-warn" x="175" y="281">ya da token sınırına ulaşıldı</text>
      <path class="l l-dash" d="M90 216 V242" marker-end="url(#lmf3-ah)" />

      <text class="t-sm t-b t-start" x="370" y="24">Oyuncak modelde açgözlü üretim</text>
      <text class="t-xs t-muted t-start" x="370" y="52">Adım 1</text>
      <rect class="n-info" x="370" y="62" width="190" height="36" rx="6" />
      <text class="t-sm t-mono t-on-info" x="465" y="80">küçük kedi</text>
      <path class="l" d="M560 80 H590" marker-end="url(#lmf3-ah)" />
      <rect class="n-tip" x="594" y="62" width="106" height="36" rx="6" />
      <text class="t-sm t-mono t-b t-on-tip" x="647" y="74">süt</text>
      <text class="t-xs t-on-tip" x="647" y="89">p = 0,5</text>
      <text class="t-xs t-muted t-start" x="370" y="130">Adım 2</text>
      <rect class="n-info" x="370" y="140" width="190" height="36" rx="6" />
      <text class="t-sm t-mono t-on-info" x="465" y="158">küçük kedi süt</text>
      <path class="l" d="M560 158 H590" marker-end="url(#lmf3-ah)" />
      <rect class="n-tip" x="594" y="140" width="106" height="36" rx="6" />
      <text class="t-sm t-mono t-b t-on-tip" x="647" y="152">içti</text>
      <text class="t-xs t-on-tip" x="647" y="167">p = 0,667</text>
      <text class="t-xs t-muted t-start" x="370" y="208">Adım 3</text>
      <rect class="n-info" x="370" y="218" width="190" height="36" rx="6" />
      <text class="t-sm t-mono t-on-info" x="465" y="236">küçük kedi süt içti</text>
      <path class="l" d="M560 236 H590" marker-end="url(#lmf3-ah)" />
      <rect class="n-tip" x="594" y="218" width="106" height="36" rx="6" />
      <text class="t-sm t-mono t-b t-on-tip" x="647" y="230">.</text>
      <text class="t-xs t-on-tip" x="647" y="245">p = 1,0</text>
      <text class="t-xs t-danger t-start" x="370" y="290">"." bitiş token'ı: döngü durur</text>
    </svg>
  </DiagramFrame>
</template>
