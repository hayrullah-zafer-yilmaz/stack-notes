<template>
  <DiagramFrame caption="Oyuncak modelin 'kedi' bağlamı için verdiği olasılık dağılımı. Eğitim metninde 'kedi'den sonra 3 kez 'süt', 2 kez 'uyudu', 1 kez 'mama' geldiği için olasılıklar 3/6, 2/6 ve 1/6'dır. Sözlükteki öteki 10 token hiç görülmediği için 0 alır. Bütün olasılıkların toplamı her zaman 1'dir.">
    <svg viewBox="0 0 720 383" role="img" aria-labelledby="lmf5-title lmf5-desc">
      <title id="lmf5-title">'kedi' sonrası için token olasılıkları</title>
      <desc id="lmf5-desc">Yatay çubuk grafik, 13 satır. süt 0,500; uyudu 0,333; mama 0,167. Nokta, istedi, içti, kedi, kemik, köpek, küçük, su, yaşlı ve yedi token'larının her biri 0. Altta toplamın 1 olduğu yazılı.</desc>

      <text class="t-b t-start" x="20" y="22">"kedi" token'ından sonra gelecek token'ın olasılığı</text>
      <text class="t-xs t-muted t-start" x="20" y="42">sözlükteki 13 token'ın hepsi bir olasılık alır</text>
      <path class="l-axis" d="M150 58 V335" />
      <text class="t-sm t-mono t-end" x="140" y="71">süt</text>
      <rect class="n-accent" x="150" y="63" width="380" height="16" rx="2" />
      <text class="t-xs t-b t-start" x="538" y="71">0,500</text>
      <text class="t-sm t-mono t-end" x="140" y="92">uyudu</text>
      <rect class="n-accent" x="150" y="84" width="253.3" height="16" rx="2" />
      <text class="t-xs t-b t-start" x="411.3" y="92">0,333</text>
      <text class="t-sm t-mono t-end" x="140" y="113">mama</text>
      <rect class="n-accent" x="150" y="105" width="126.7" height="16" rx="2" />
      <text class="t-xs t-b t-start" x="284.7" y="113">0,167</text>
      <text class="t-sm t-mono t-end" x="140" y="134">.</text>
      <text class="t-xs t-muted t-start" x="158" y="134">0</text>
      <text class="t-sm t-mono t-end" x="140" y="155">istedi</text>
      <text class="t-xs t-muted t-start" x="158" y="155">0</text>
      <text class="t-sm t-mono t-end" x="140" y="176">içti</text>
      <text class="t-xs t-muted t-start" x="158" y="176">0</text>
      <text class="t-sm t-mono t-end" x="140" y="197">kedi</text>
      <text class="t-xs t-muted t-start" x="158" y="197">0</text>
      <text class="t-sm t-mono t-end" x="140" y="218">kemik</text>
      <text class="t-xs t-muted t-start" x="158" y="218">0</text>
      <text class="t-sm t-mono t-end" x="140" y="239">köpek</text>
      <text class="t-xs t-muted t-start" x="158" y="239">0</text>
      <text class="t-sm t-mono t-end" x="140" y="260">küçük</text>
      <text class="t-xs t-muted t-start" x="158" y="260">0</text>
      <text class="t-sm t-mono t-end" x="140" y="281">su</text>
      <text class="t-xs t-muted t-start" x="158" y="281">0</text>
      <text class="t-sm t-mono t-end" x="140" y="302">yaşlı</text>
      <text class="t-xs t-muted t-start" x="158" y="302">0</text>
      <text class="t-sm t-mono t-end" x="140" y="323">yedi</text>
      <text class="t-xs t-muted t-start" x="158" y="323">0</text>
      <rect class="n-tip" x="150" y="343" width="420" height="28" rx="6" />
      <text class="t-sm t-b t-on-tip" x="360" y="357">toplam: 0,5 + 0,333 + 0,167 + 10 × 0 = 1</text>
    </svg>
  </DiagramFrame>
</template>
