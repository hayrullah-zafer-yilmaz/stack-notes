<template>
  <DiagramFrame caption="Mistral AI'ın başlıca açık ağırlıklı modelleri, Eylül 2023'ten Ekim 2026'ya. Aile yoğun 7B modelle başladı, Aralık 2023'te seyrek uzman karışımına (MoE) geçti. 2026'ya kadar hemen her model Apache 2.0 ile çıktı; Medium 3.5 ve Large 4 ise kendi değiştirilmiş MIT lisanslarıyla geldi.">
    <svg viewBox="0 0 720 406" role="img" aria-labelledby="lmk4-title lmk4-desc">
      <title id="lmk4-title">Mistral model ailesinin zaman çizelgesi ve lisansları</title>
      <desc id="lmk4-desc">Dokuz satır: Mistral 7B, Mixtral 8x7B, Mixtral 8x22B, Mistral NeMo, Mistral Small 3, Mistral Large 3, Mistral Small 4, Mistral Medium 3.5 ve Mistral Large 4. İlk yedisi Apache 2.0, son ikisi değiştirilmiş MIT tabanlı Mistral lisanslarıdır.</desc>

      <text class="t-xs t-muted t-start" x="24" y="24">Tarih</text>
      <text class="t-xs t-muted t-start" x="136" y="24">Model</text>
      <text class="t-xs t-muted t-start" x="340" y="24">Boyut ve not</text>
      <text class="t-xs t-muted" x="629" y="24">Lisans</text>
      <path class="l-axis" d="M118 44 V376" />

      <text class="t-sm t-start" x="24" y="58">Eyl 2023</text>
      <circle class="dot-accent" cx="118" cy="58" r="5" />
      <text class="t-b t-start" x="136" y="58">Mistral 7B</text>
      <text class="t-sm t-start t-muted" x="340" y="58">7,3B yoğun; SWA ve GQA</text>
      <rect class="n-tip" x="556" y="46" width="146" height="24" rx="12" />
      <text class="t-xs t-on-tip" x="629" y="58">Apache 2.0</text>

      <text class="t-sm t-start" x="24" y="96">Ara 2023</text>
      <circle class="dot-accent" cx="118" cy="96" r="5" />
      <text class="t-b t-start" x="136" y="96">Mixtral 8x7B</text>
      <text class="t-sm t-start t-muted" x="340" y="96">46,7B toplam, 12,9B aktif</text>
      <rect class="n-tip" x="556" y="84" width="146" height="24" rx="12" />
      <text class="t-xs t-on-tip" x="629" y="96">Apache 2.0</text>

      <text class="t-sm t-start" x="24" y="134">Nis 2024</text>
      <circle class="dot-accent" cx="118" cy="134" r="5" />
      <text class="t-b t-start" x="136" y="134">Mixtral 8x22B</text>
      <text class="t-sm t-start t-muted" x="340" y="134">141B toplam, 39B aktif</text>
      <rect class="n-tip" x="556" y="122" width="146" height="24" rx="12" />
      <text class="t-xs t-on-tip" x="629" y="134">Apache 2.0</text>

      <text class="t-sm t-start" x="24" y="172">Tem 2024</text>
      <circle class="dot-accent" cx="118" cy="172" r="5" />
      <text class="t-b t-start" x="136" y="172">Mistral NeMo</text>
      <text class="t-sm t-start t-muted" x="340" y="172">12B yoğun; 128K bağlam</text>
      <rect class="n-tip" x="556" y="160" width="146" height="24" rx="12" />
      <text class="t-xs t-on-tip" x="629" y="172">Apache 2.0</text>

      <text class="t-sm t-start" x="24" y="210">Oca 2025</text>
      <circle class="dot-accent" cx="118" cy="210" r="5" />
      <text class="t-b t-start" x="136" y="210">Mistral Small 3</text>
      <text class="t-sm t-start t-muted" x="340" y="210">24B yoğun</text>
      <rect class="n-tip" x="556" y="198" width="146" height="24" rx="12" />
      <text class="t-xs t-on-tip" x="629" y="210">Apache 2.0</text>

      <text class="t-sm t-start" x="24" y="248">Ara 2025</text>
      <circle class="dot-accent" cx="118" cy="248" r="5" />
      <text class="t-b t-start" x="136" y="248">Mistral Large 3</text>
      <text class="t-sm t-start t-muted" x="340" y="248">675B toplam, 41B aktif</text>
      <rect class="n-tip" x="556" y="236" width="146" height="24" rx="12" />
      <text class="t-xs t-on-tip" x="629" y="248">Apache 2.0</text>

      <text class="t-sm t-start" x="24" y="286">Mar 2026</text>
      <circle class="dot-accent" cx="118" cy="286" r="5" />
      <text class="t-b t-start" x="136" y="286">Mistral Small 4</text>
      <text class="t-sm t-start t-muted" x="340" y="286">119B toplam, 6,5B aktif</text>
      <rect class="n-tip" x="556" y="274" width="146" height="24" rx="12" />
      <text class="t-xs t-on-tip" x="629" y="286">Apache 2.0</text>

      <text class="t-sm t-start" x="24" y="324">Nis 2026</text>
      <circle class="dot-accent" cx="118" cy="324" r="5" />
      <text class="t-b t-start" x="136" y="324">Mistral Medium 3.5</text>
      <text class="t-sm t-start t-muted" x="340" y="324">128B yoğun; 256K bağlam</text>
      <rect class="n-warn" x="556" y="312" width="146" height="24" rx="12" />
      <text class="t-xs t-on-warn" x="629" y="324">değiştirilmiş MIT</text>

      <text class="t-sm t-start" x="24" y="362">Eki 2026</text>
      <circle class="dot-accent" cx="118" cy="362" r="5" />
      <text class="t-b t-start" x="136" y="362">Mistral Large 4</text>
      <text class="t-sm t-start t-muted" x="340" y="362">~1T toplam, 52B aktif</text>
      <rect class="n-warn" x="556" y="350" width="146" height="24" rx="12" />
      <text class="t-xs t-on-warn" x="629" y="362">Ecosystem lisansı</text>
    </svg>
  </DiagramFrame>
</template>
