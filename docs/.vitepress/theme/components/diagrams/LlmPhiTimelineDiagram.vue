<template>
  <DiagramFrame caption="Microsoft'un Phi ailesi, Haziran 2023'ten Mart 2026'ya. Modellerin çoğu 15 milyar parametrenin altında kaldı; aile büyümek yerine veri tarifini iyileştirdi. Sağdaki etiket her modelin odak noktasını gösterir. Bugün Hugging Face'teki bütün sürümler MIT lisanslıdır.">
    <svg viewBox="0 0 720 406" role="img" aria-labelledby="lmk12-title lmk12-desc">
      <title id="lmk12-title">Phi model ailesinin zaman çizelgesi</title>
      <desc id="lmk12-desc">Dokuz satır: phi-1 1.3B (Haziran 2023), phi-1.5 1.3B (Eylül 2023), phi-2 2.7B (Aralık 2023), Phi-3 mini, small, medium (Nisan 2024), Phi-3.5 (Ağustos 2024), Phi-4 14B (Aralık 2024), Phi-4-mini 3.8B (Şubat 2025), Phi-4-reasoning 14B (Nisan 2025), Phi-4-reasoning-vision 15B (Mart 2026).</desc>

      <text class="t-xs t-muted t-start" x="24" y="24">Tarih</text>
      <text class="t-xs t-muted t-start" x="136" y="24">Model</text>
      <text class="t-xs t-muted t-start" x="340" y="24">Boyut ve not</text>
      <text class="t-xs t-muted" x="629" y="24">Odak</text>
      <path class="l-axis" d="M118 44 V376" />

      <text class="t-sm t-start" x="24" y="58">Haz 2023</text>
      <circle class="dot-accent" cx="118" cy="58" r="5" />
      <text class="t-b t-start" x="136" y="58">phi-1</text>
      <text class="t-sm t-start t-muted" x="340" y="58">1,3B; Python kodu</text>
      <rect class="n-accent" x="556" y="46" width="146" height="24" rx="12" />
      <text class="t-xs t-on-accent" x="629" y="58">kod</text>

      <text class="t-sm t-start" x="24" y="96">Eyl 2023</text>
      <circle class="dot-accent" cx="118" cy="96" r="5" />
      <text class="t-b t-start" x="136" y="96">phi-1.5</text>
      <text class="t-sm t-start t-muted" x="340" y="96">1,3B; sağduyu ve dil</text>
      <rect class="n-info" x="556" y="84" width="146" height="24" rx="12" />
      <text class="t-xs t-on-info" x="629" y="96">genel</text>

      <text class="t-sm t-start" x="24" y="134">Ara 2023</text>
      <circle class="dot-accent" cx="118" cy="134" r="5" />
      <text class="t-b t-start" x="136" y="134">phi-2</text>
      <text class="t-sm t-start t-muted" x="340" y="134">2,7B; 1,4T token</text>
      <rect class="n-info" x="556" y="122" width="146" height="24" rx="12" />
      <text class="t-xs t-on-info" x="629" y="134">genel</text>

      <text class="t-sm t-start" x="24" y="172">Nis 2024</text>
      <circle class="dot-accent" cx="118" cy="172" r="5" />
      <text class="t-b t-start" x="136" y="172">Phi-3</text>
      <text class="t-sm t-start t-muted" x="340" y="172">mini, small, medium: 3,8B–14B</text>
      <rect class="n-info" x="556" y="160" width="146" height="24" rx="12" />
      <text class="t-xs t-on-info" x="629" y="172">genel</text>

      <text class="t-sm t-start" x="24" y="210">Ağu 2024</text>
      <circle class="dot-accent" cx="118" cy="210" r="5" />
      <text class="t-b t-start" x="136" y="210">Phi-3.5</text>
      <text class="t-sm t-start t-muted" x="340" y="210">mini, MoE ve vision</text>
      <rect class="n-tip" x="556" y="198" width="146" height="24" rx="12" />
      <text class="t-xs t-on-tip" x="629" y="210">genel + görsel</text>

      <text class="t-sm t-start" x="24" y="248">Ara 2024</text>
      <circle class="dot-accent" cx="118" cy="248" r="5" />
      <text class="t-b t-start" x="136" y="248">Phi-4</text>
      <text class="t-sm t-start t-muted" x="340" y="248">14B; bol sentetik veri</text>
      <rect class="n-info" x="556" y="236" width="146" height="24" rx="12" />
      <text class="t-xs t-on-info" x="629" y="248">genel</text>

      <text class="t-sm t-start" x="24" y="286">Şub 2025</text>
      <circle class="dot-accent" cx="118" cy="286" r="5" />
      <text class="t-b t-start" x="136" y="286">Phi-4-mini</text>
      <text class="t-sm t-start t-muted" x="340" y="286">3,8B; 200K sözlük</text>
      <rect class="n-info" x="556" y="274" width="146" height="24" rx="12" />
      <text class="t-xs t-on-info" x="629" y="286">genel</text>

      <text class="t-sm t-start" x="24" y="324">Nis 2025</text>
      <circle class="dot-accent" cx="118" cy="324" r="5" />
      <text class="t-b t-start" x="136" y="324">Phi-4-reasoning</text>
      <text class="t-sm t-start t-muted" x="340" y="324">14B; uzun düşünme</text>
      <rect class="n-warn" x="556" y="312" width="146" height="24" rx="12" />
      <text class="t-xs t-on-warn" x="629" y="324">akıl yürütme</text>

      <text class="t-sm t-start" x="24" y="362">Mar 2026</text>
      <circle class="dot-accent" cx="118" cy="362" r="5" />
      <text class="t-b t-start" x="136" y="362">Phi-4-reasoning-vision</text>
      <text class="t-sm t-start t-muted" x="340" y="362">15B; metin ve görsel</text>
      <rect class="n-warn" x="556" y="350" width="146" height="24" rx="12" />
      <text class="t-xs t-on-warn" x="629" y="362">akıl yürütme</text>
    </svg>
  </DiagramFrame>
</template>
