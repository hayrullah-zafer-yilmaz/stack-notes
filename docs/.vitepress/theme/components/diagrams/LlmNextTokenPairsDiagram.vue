<template>
  <DiagramFrame caption="Tek bir eğitim cümlesi, her konumda bir tahmin örneği verir. Model her satırda yalnızca soldaki token'ları (bağlam) görür ve sıradaki token'ı (hedef) tahmin etmeye çalışır. Sağdaki token'lar o an için gizlidir. Beş token'lık bir cümleden dört örnek çıkar.">
    <svg viewBox="0 0 720 324" role="img" aria-labelledby="lmf1-title lmf1-desc">
      <title id="lmf1-title">Bir cümleden sonraki token tahmini örnekleri</title>
      <desc id="lmf1-desc">Üstte 'küçük kedi süt içti .' cümlesi beş kutu halinde. Altında dört satır var. Satır 1'de bağlam 'küçük', hedef 'kedi'; satır 2'de bağlam 'küçük kedi', hedef 'süt'; satır 3'te bağlam 'küçük kedi süt', hedef 'içti'; satır 4'te bağlam 'küçük kedi süt içti', hedef nokta. Hedefin sağındaki kutular soru işaretiyle gizlenmiştir.</desc>

      <text class="t-sm t-b t-end" x="136" y="40">Eğitim cümlesi</text>
      <rect class="n-strong" x="150" y="22" width="96" height="36" rx="6" />
      <text class="t-mono t-b" x="198" y="40">küçük</text>
      <rect class="n-strong" x="260" y="22" width="96" height="36" rx="6" />
      <text class="t-mono t-b" x="308" y="40">kedi</text>
      <rect class="n-strong" x="370" y="22" width="96" height="36" rx="6" />
      <text class="t-mono t-b" x="418" y="40">süt</text>
      <rect class="n-strong" x="480" y="22" width="96" height="36" rx="6" />
      <text class="t-mono t-b" x="528" y="40">içti</text>
      <rect class="n-strong" x="590" y="22" width="96" height="36" rx="6" />
      <text class="t-mono t-b" x="638" y="40">.</text>

      <text class="t-sm t-muted t-end" x="136" y="100">Örnek 1</text>
      <rect class="n-info" x="150" y="82" width="96" height="36" rx="6" />
      <text class="t-mono t-on-info" x="198" y="100">küçük</text>
      <rect class="n-tip" x="260" y="82" width="96" height="36" rx="6" />
      <text class="t-mono t-b t-on-tip" x="308" y="100">kedi</text>
      <rect class="n-ghost" x="370" y="82" width="96" height="36" rx="6" />
      <text class="t-mono t-muted" x="418" y="100">?</text>
      <rect class="n-ghost" x="480" y="82" width="96" height="36" rx="6" />
      <text class="t-mono t-muted" x="528" y="100">?</text>
      <rect class="n-ghost" x="590" y="82" width="96" height="36" rx="6" />
      <text class="t-mono t-muted" x="638" y="100">?</text>

      <text class="t-sm t-muted t-end" x="136" y="150">Örnek 2</text>
      <rect class="n-info" x="150" y="132" width="96" height="36" rx="6" />
      <text class="t-mono t-on-info" x="198" y="150">küçük</text>
      <rect class="n-info" x="260" y="132" width="96" height="36" rx="6" />
      <text class="t-mono t-on-info" x="308" y="150">kedi</text>
      <rect class="n-tip" x="370" y="132" width="96" height="36" rx="6" />
      <text class="t-mono t-b t-on-tip" x="418" y="150">süt</text>
      <rect class="n-ghost" x="480" y="132" width="96" height="36" rx="6" />
      <text class="t-mono t-muted" x="528" y="150">?</text>
      <rect class="n-ghost" x="590" y="132" width="96" height="36" rx="6" />
      <text class="t-mono t-muted" x="638" y="150">?</text>

      <text class="t-sm t-muted t-end" x="136" y="200">Örnek 3</text>
      <rect class="n-info" x="150" y="182" width="96" height="36" rx="6" />
      <text class="t-mono t-on-info" x="198" y="200">küçük</text>
      <rect class="n-info" x="260" y="182" width="96" height="36" rx="6" />
      <text class="t-mono t-on-info" x="308" y="200">kedi</text>
      <rect class="n-info" x="370" y="182" width="96" height="36" rx="6" />
      <text class="t-mono t-on-info" x="418" y="200">süt</text>
      <rect class="n-tip" x="480" y="182" width="96" height="36" rx="6" />
      <text class="t-mono t-b t-on-tip" x="528" y="200">içti</text>
      <rect class="n-ghost" x="590" y="182" width="96" height="36" rx="6" />
      <text class="t-mono t-muted" x="638" y="200">?</text>

      <text class="t-sm t-muted t-end" x="136" y="250">Örnek 4</text>
      <rect class="n-info" x="150" y="232" width="96" height="36" rx="6" />
      <text class="t-mono t-on-info" x="198" y="250">küçük</text>
      <rect class="n-info" x="260" y="232" width="96" height="36" rx="6" />
      <text class="t-mono t-on-info" x="308" y="250">kedi</text>
      <rect class="n-info" x="370" y="232" width="96" height="36" rx="6" />
      <text class="t-mono t-on-info" x="418" y="250">süt</text>
      <rect class="n-info" x="480" y="232" width="96" height="36" rx="6" />
      <text class="t-mono t-on-info" x="528" y="250">içti</text>
      <rect class="n-tip" x="590" y="232" width="96" height="36" rx="6" />
      <text class="t-mono t-b t-on-tip" x="638" y="250">.</text>

      <rect class="n-info" x="60" y="292" width="16" height="16" rx="3" />
      <text class="t-xs t-start" x="84" y="300">bağlam: modelin gördüğü</text>
      <rect class="n-tip" x="258.74" y="292" width="16" height="16" rx="3" />
      <text class="t-xs t-start" x="282.74" y="300">hedef: tahmin edilecek token</text>
      <rect class="n-ghost" x="489.38" y="292" width="16" height="16" rx="3" />
      <text class="t-xs t-start" x="513.38" y="300">gelecek: model göremez</text>
    </svg>
  </DiagramFrame>
</template>
