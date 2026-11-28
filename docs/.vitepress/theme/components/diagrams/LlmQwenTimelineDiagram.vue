<template>
  <DiagramFrame caption="Alibaba'nın Qwen ailesi, Ağustos 2023'ten Ağustos 2026'ya. Aile neredeyse her kuşakta hem küçük hem büyük modeller yayımladı. 2024'ten itibaren yoğun modellerin yanına uzman karışımı (MoE) modeller eklendi; Qwen3.5 ile katmanların çoğu doğrusal dikkat kullanan hibrit bir düzene geçti.">
    <svg viewBox="0 0 720 434" role="img" aria-labelledby="lmk7-title lmk7-desc">
      <title id="lmk7-title">Qwen model ailesinin zaman çizelgesi</title>
      <desc id="lmk7-desc">Dokuz satır: Qwen (Ağustos 2023), Qwen1.5 (Şubat 2024), Qwen1.5-MoE (Mart 2024), Qwen2 (Haziran 2024), Qwen2.5 (Eylül 2024), Qwen3 (Nisan 2025), Qwen3-Next (Eylül 2025), Qwen3.5 (Şubat 2026) ve Qwen3.8 (Ağustos 2026). Sağdaki etiket mimari türünü gösterir: yoğun, MoE ya da hibrit dikkat.</desc>

      <text class="t-xs t-muted t-start" x="24" y="24">Tarih</text>
      <text class="t-xs t-muted t-start" x="136" y="24">Model</text>
      <text class="t-xs t-muted t-start" x="340" y="24">Boyut ve not</text>
      <text class="t-xs t-muted" x="629" y="24">Mimari</text>
      <path class="l-axis" d="M118 44 V376" />

      <text class="t-sm t-start" x="24" y="58">Ağu 2023</text>
      <circle class="dot-accent" cx="118" cy="58" r="5" />
      <text class="t-b t-start" x="136" y="58">Qwen</text>
      <text class="t-sm t-start t-muted" x="340" y="58">7B; sonra 1.8B, 14B, 72B</text>
      <rect class="n-info" x="556" y="46" width="146" height="24" rx="12" />
      <text class="t-xs t-on-info" x="629" y="58">yoğun</text>

      <text class="t-sm t-start" x="24" y="96">Şub 2024</text>
      <circle class="dot-accent" cx="118" cy="96" r="5" />
      <text class="t-b t-start" x="136" y="96">Qwen1.5</text>
      <text class="t-sm t-start t-muted" x="340" y="96">0.5B'den 72B'ye</text>
      <rect class="n-info" x="556" y="84" width="146" height="24" rx="12" />
      <text class="t-xs t-on-info" x="629" y="96">yoğun</text>

      <text class="t-sm t-start" x="24" y="134">Mar 2024</text>
      <circle class="dot-accent" cx="118" cy="134" r="5" />
      <text class="t-b t-start" x="136" y="134">Qwen1.5-MoE</text>
      <text class="t-sm t-start t-muted" x="340" y="134">toplam 14,3B, 2,7B aktif</text>
      <rect class="n-accent" x="556" y="122" width="146" height="24" rx="12" />
      <text class="t-xs t-on-accent" x="629" y="134">MoE</text>

      <text class="t-sm t-start" x="24" y="172">Haz 2024</text>
      <circle class="dot-accent" cx="118" cy="172" r="5" />
      <text class="t-b t-start" x="136" y="172">Qwen2</text>
      <text class="t-sm t-start t-muted" x="340" y="172">0.5B–72B ve 57B-A14B</text>
      <rect class="n-tip" x="556" y="160" width="146" height="24" rx="12" />
      <text class="t-xs t-on-tip" x="629" y="172">yoğun + MoE</text>

      <text class="t-sm t-start" x="24" y="210">Eyl 2024</text>
      <circle class="dot-accent" cx="118" cy="210" r="5" />
      <text class="t-b t-start" x="136" y="210">Qwen2.5</text>
      <text class="t-sm t-start t-muted" x="340" y="210">0.5B–72B; 18T token</text>
      <rect class="n-info" x="556" y="198" width="146" height="24" rx="12" />
      <text class="t-xs t-on-info" x="629" y="210">yoğun</text>

      <text class="t-sm t-start" x="24" y="248">Nis 2025</text>
      <circle class="dot-accent" cx="118" cy="248" r="5" />
      <text class="t-b t-start" x="136" y="248">Qwen3</text>
      <text class="t-sm t-start t-muted" x="340" y="248">0.6B–32B; 30B-A3B, 235B-A22B</text>
      <rect class="n-tip" x="556" y="236" width="146" height="24" rx="12" />
      <text class="t-xs t-on-tip" x="629" y="248">yoğun + MoE</text>

      <text class="t-sm t-start" x="24" y="286">Eyl 2025</text>
      <circle class="dot-accent" cx="118" cy="286" r="5" />
      <text class="t-b t-start" x="136" y="286">Qwen3-Next</text>
      <text class="t-sm t-start t-muted" x="340" y="286">80B-A3B</text>
      <rect class="n-warn" x="556" y="274" width="146" height="24" rx="12" />
      <text class="t-xs t-on-warn" x="629" y="286">hibrit + MoE</text>

      <text class="t-sm t-start" x="24" y="324">Şub 2026</text>
      <circle class="dot-accent" cx="118" cy="324" r="5" />
      <text class="t-b t-start" x="136" y="324">Qwen3.5</text>
      <text class="t-sm t-start t-muted" x="340" y="324">0.8B–27B; 397B-A17B dahil</text>
      <rect class="n-warn" x="556" y="312" width="146" height="24" rx="12" />
      <text class="t-xs t-on-warn" x="629" y="324">hibrit, yoğun + MoE</text>

      <text class="t-sm t-start" x="24" y="362">Ağu 2026</text>
      <circle class="dot-accent" cx="118" cy="362" r="5" />
      <text class="t-b t-start" x="136" y="362">Qwen3.8</text>
      <text class="t-sm t-start t-muted" x="340" y="362">27B; 2.4T-A95B</text>
      <rect class="n-warn" x="556" y="350" width="146" height="24" rx="12" />
      <text class="t-xs t-on-warn" x="629" y="362">hibrit, yoğun + MoE</text>

      <text class="t-xs t-muted t-start" x="24" y="396">A harfi aktif parametreyi gösterir: 30B-A3B, toplam 30 milyar parametrenin yaklaşık 3 milyarı her token'da çalışır.</text>
    </svg>
  </DiagramFrame>
</template>
