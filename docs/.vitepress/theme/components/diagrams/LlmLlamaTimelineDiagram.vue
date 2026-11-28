<template>
  <DiagramFrame caption="Meta'nın LLaMA ailesi, Şubat 2023'ten Nisan 2025'e. Her kuşak bağlam uzunluğunu büyüttü; Llama 4 ile aile yoğun modellerden uzman karışımına (MoE) geçti. Llama 2'den itibaren ağırlıklar, ticari kullanıma izin veren ama koşullar koyan bir topluluk lisansıyla dağıtıldı.">
    <svg viewBox="0 0 720 358" role="img" aria-labelledby="lmk2-title lmk2-desc">
      <title id="lmk2-title">LLaMA model ailesinin zaman çizelgesi</title>
      <desc id="lmk2-desc">Yedi satırlık bir zaman çizelgesi: Şubat 2023 LLaMA 7B-65B, Temmuz 2023 Llama 2, Nisan 2024 Llama 3, Temmuz 2024 Llama 3.1 405B dahil, Eylül 2024 Llama 3.2, Aralık 2024 Llama 3.3 70B, Nisan 2025 Llama 4 Scout ve Maverick. İlk sürüm yalnızca araştırma lisanslı, sonrakiler topluluk lisanslıdır.</desc>

      <text class="t-xs t-muted t-start" x="24" y="24">Tarih</text>
      <text class="t-xs t-muted t-start" x="136" y="24">Model</text>
      <text class="t-xs t-muted t-start" x="340" y="24">Boyut ve not</text>
      <text class="t-xs t-muted" x="629" y="24">Lisans</text>
      <path class="l-axis" d="M118 44 V300" />

      <text class="t-sm t-start" x="24" y="58">Şub 2023</text>
      <circle class="dot-accent" cx="118" cy="58" r="5" />
      <text class="t-b t-start" x="136" y="58">LLaMA</text>
      <text class="t-sm t-start t-muted" x="340" y="58">7B–65B, 2K bağlam</text>
      <rect class="n-warn" x="556" y="46" width="146" height="24" rx="12" />
      <text class="t-xs t-on-warn" x="629" y="58">yalnızca araştırma</text>

      <text class="t-sm t-start" x="24" y="96">Tem 2023</text>
      <circle class="dot-accent" cx="118" cy="96" r="5" />
      <text class="t-b t-start" x="136" y="96">Llama 2</text>
      <text class="t-sm t-start t-muted" x="340" y="96">7B, 13B, 70B; 4K bağlam</text>
      <rect class="n-info" x="556" y="84" width="146" height="24" rx="12" />
      <text class="t-xs t-on-info" x="629" y="96">topluluk lisansı</text>

      <text class="t-sm t-start" x="24" y="134">Nis 2024</text>
      <circle class="dot-accent" cx="118" cy="134" r="5" />
      <text class="t-b t-start" x="136" y="134">Llama 3</text>
      <text class="t-sm t-start t-muted" x="340" y="134">8B, 70B; 8K bağlam</text>
      <rect class="n-info" x="556" y="122" width="146" height="24" rx="12" />
      <text class="t-xs t-on-info" x="629" y="134">topluluk lisansı</text>

      <text class="t-sm t-start" x="24" y="172">Tem 2024</text>
      <circle class="dot-accent" cx="118" cy="172" r="5" />
      <text class="t-b t-start" x="136" y="172">Llama 3.1</text>
      <text class="t-sm t-start t-muted" x="340" y="172">8B, 70B, 405B; 128K bağlam</text>
      <rect class="n-info" x="556" y="160" width="146" height="24" rx="12" />
      <text class="t-xs t-on-info" x="629" y="172">topluluk lisansı</text>

      <text class="t-sm t-start" x="24" y="210">Eyl 2024</text>
      <circle class="dot-accent" cx="118" cy="210" r="5" />
      <text class="t-b t-start" x="136" y="210">Llama 3.2</text>
      <text class="t-sm t-start t-muted" x="340" y="210">1B, 3B metin; 11B, 90B görsel</text>
      <rect class="n-info" x="556" y="198" width="146" height="24" rx="12" />
      <text class="t-xs t-on-info" x="629" y="210">topluluk lisansı</text>

      <text class="t-sm t-start" x="24" y="248">Ara 2024</text>
      <circle class="dot-accent" cx="118" cy="248" r="5" />
      <text class="t-b t-start" x="136" y="248">Llama 3.3</text>
      <text class="t-sm t-start t-muted" x="340" y="248">70B; 128K bağlam</text>
      <rect class="n-info" x="556" y="236" width="146" height="24" rx="12" />
      <text class="t-xs t-on-info" x="629" y="248">topluluk lisansı</text>

      <text class="t-sm t-start" x="24" y="286">Nis 2025</text>
      <circle class="dot-accent" cx="118" cy="286" r="5" />
      <text class="t-b t-start" x="136" y="286">Llama 4</text>
      <text class="t-sm t-start t-muted" x="340" y="286">MoE: 109B ve 400B toplam</text>
      <rect class="n-info" x="556" y="274" width="146" height="24" rx="12" />
      <text class="t-xs t-on-info" x="629" y="286">topluluk lisansı</text>

      <text class="t-xs t-muted t-start" x="24" y="320">Topluluk lisansı ticari kullanıma izin verir; aylık 700 milyon kullanıcı üstü ayrı izin gerekir.</text>
    </svg>
  </DiagramFrame>
</template>
