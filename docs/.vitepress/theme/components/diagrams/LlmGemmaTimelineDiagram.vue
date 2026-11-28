<template>
  <DiagramFrame caption="Google DeepMind'ın Gemma ailesi, Şubat 2024'ten Haziran 2026'ya (tarihler Google'ın resmi sürüm listesinden). Gemma 1, 2, 3 ve 3n, Gemma Kullanım Şartları ile dağıtıldı; Gemma 4 ile aile Apache 2.0 lisansına geçti.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="lmk10-title lmk10-desc">
      <title id="lmk10-title">Gemma model ailesinin zaman çizelgesi ve lisansları</title>
      <desc id="lmk10-desc">Yedi satır: Gemma 2B ve 7B (Şubat 2024), Gemma 2 9B ve 27B (Haziran 2024), Gemma 2 2B (Temmuz 2024), Gemma 3 1B-27B (Mart 2025), Gemma 3n E2B ve E4B (Haziran 2025), Gemma 4 E2B, E4B, 26B A4B ve 31B (Mart 2026), Gemma 4 12B Unified (Haziran 2026). İlk beşi Gemma Kullanım Şartları, son ikisi Apache 2.0 lisanslıdır.</desc>

      <text class="t-xs t-muted t-start" x="24" y="24">Tarih</text>
      <text class="t-xs t-muted t-start" x="136" y="24">Model</text>
      <text class="t-xs t-muted t-start" x="340" y="24">Boyut ve not</text>
      <text class="t-xs t-muted" x="629" y="24">Lisans</text>
      <path class="l-axis" d="M118 44 V300" />

      <text class="t-sm t-start" x="24" y="58">Şub 2024</text>
      <circle class="dot-accent" cx="118" cy="58" r="5" />
      <text class="t-b t-start" x="136" y="58">Gemma</text>
      <text class="t-sm t-start t-muted" x="340" y="58">2B, 7B; 8K bağlam</text>
      <rect class="n-warn" x="556" y="46" width="146" height="24" rx="12" />
      <text class="t-xs t-on-warn" x="629" y="58">Gemma şartları</text>

      <text class="t-sm t-start" x="24" y="96">Haz 2024</text>
      <circle class="dot-accent" cx="118" cy="96" r="5" />
      <text class="t-b t-start" x="136" y="96">Gemma 2</text>
      <text class="t-sm t-start t-muted" x="340" y="96">9B, 27B; 8K bağlam</text>
      <rect class="n-warn" x="556" y="84" width="146" height="24" rx="12" />
      <text class="t-xs t-on-warn" x="629" y="96">Gemma şartları</text>

      <text class="t-sm t-start" x="24" y="134">Tem 2024</text>
      <circle class="dot-accent" cx="118" cy="134" r="5" />
      <text class="t-b t-start" x="136" y="134">Gemma 2 2B</text>
      <text class="t-sm t-start t-muted" x="340" y="134">küçük, damıtılmış</text>
      <rect class="n-warn" x="556" y="122" width="146" height="24" rx="12" />
      <text class="t-xs t-on-warn" x="629" y="134">Gemma şartları</text>

      <text class="t-sm t-start" x="24" y="172">Mar 2025</text>
      <circle class="dot-accent" cx="118" cy="172" r="5" />
      <text class="t-b t-start" x="136" y="172">Gemma 3</text>
      <text class="t-sm t-start t-muted" x="340" y="172">1B, 4B, 12B, 27B; 128K</text>
      <rect class="n-warn" x="556" y="160" width="146" height="24" rx="12" />
      <text class="t-xs t-on-warn" x="629" y="172">Gemma şartları</text>

      <text class="t-sm t-start" x="24" y="210">Haz 2025</text>
      <circle class="dot-accent" cx="118" cy="210" r="5" />
      <text class="t-b t-start" x="136" y="210">Gemma 3n</text>
      <text class="t-sm t-start t-muted" x="340" y="210">E2B, E4B; cihaz üstü</text>
      <rect class="n-warn" x="556" y="198" width="146" height="24" rx="12" />
      <text class="t-xs t-on-warn" x="629" y="210">Gemma şartları</text>

      <text class="t-sm t-start" x="24" y="248">Mar 2026</text>
      <circle class="dot-accent" cx="118" cy="248" r="5" />
      <text class="t-b t-start" x="136" y="248">Gemma 4</text>
      <text class="t-sm t-start t-muted" x="340" y="248">E2B, E4B, 26B A4B, 31B</text>
      <rect class="n-tip" x="556" y="236" width="146" height="24" rx="12" />
      <text class="t-xs t-on-tip" x="629" y="248">Apache 2.0</text>

      <text class="t-sm t-start" x="24" y="286">Haz 2026</text>
      <circle class="dot-accent" cx="118" cy="286" r="5" />
      <text class="t-b t-start" x="136" y="286">Gemma 4 12B</text>
      <text class="t-sm t-start t-muted" x="340" y="286">kodlayıcısız çok modlu</text>
      <rect class="n-tip" x="556" y="274" width="146" height="24" rx="12" />
      <text class="t-xs t-on-tip" x="629" y="286">Apache 2.0</text>
    </svg>
  </DiagramFrame>
</template>
