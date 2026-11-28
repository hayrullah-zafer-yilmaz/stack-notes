<template>
  <DiagramFrame caption="Solda kayan pencere maskesi: her satır bir token'ın hangi önceki token'lara bakabildiğini gösterir. Pencere W = 3 olduğu için her token yalnızca kendisini ve önceki iki token'ı görür. Sağda aynı kuralın katmanlar boyunca etkisi: ikinci katmandaki 8. token doğrudan yalnızca üç token görür, ama o token'lar da kendi pencerelerini gördüğü için bilgi beş token geriden gelir.">
    <svg viewBox="0 0 720 350" role="img" aria-labelledby="lmk3-title lmk3-desc">
      <title id="lmk3-title">Kayan pencere dikkati: maske ve katmanlar boyunca yayılma</title>
      <desc id="lmk3-desc">Solda 8 satır 8 sütunluk bir ızgara; her satırda en fazla üç dolu kare köşegen boyunca ilerler. Sağda üç sıra nokta: girdi, katman 1 ve katman 2. Katman 2'deki son token'dan katman 1'deki son üç token'a, onlardan da girdideki son beş token'a çizgiler iner.</desc>

      <text class="t-sm t-b" x="166" y="16">Maske, W = 3</text>
      <text class="t-xs t-muted" x="82" y="58">1</text>
      <text class="t-xs t-muted" x="106" y="58">2</text>
      <text class="t-xs t-muted" x="130" y="58">3</text>
      <text class="t-xs t-muted" x="154" y="58">4</text>
      <text class="t-xs t-muted" x="178" y="58">5</text>
      <text class="t-xs t-muted" x="202" y="58">6</text>
      <text class="t-xs t-muted" x="226" y="58">7</text>
      <text class="t-xs t-muted" x="250" y="58">8</text>
      <text class="t-xs t-muted" x="58" y="82">1</text>
      <rect class="n-accent" x="70" y="70" width="24" height="24" />
      <rect class="n-plain" x="94" y="70" width="24" height="24" />
      <rect class="n-plain" x="118" y="70" width="24" height="24" />
      <rect class="n-plain" x="142" y="70" width="24" height="24" />
      <rect class="n-plain" x="166" y="70" width="24" height="24" />
      <rect class="n-plain" x="190" y="70" width="24" height="24" />
      <rect class="n-plain" x="214" y="70" width="24" height="24" />
      <rect class="n-plain" x="238" y="70" width="24" height="24" />
      <text class="t-xs t-muted" x="58" y="106">2</text>
      <rect class="n-accent" x="70" y="94" width="24" height="24" />
      <rect class="n-accent" x="94" y="94" width="24" height="24" />
      <rect class="n-plain" x="118" y="94" width="24" height="24" />
      <rect class="n-plain" x="142" y="94" width="24" height="24" />
      <rect class="n-plain" x="166" y="94" width="24" height="24" />
      <rect class="n-plain" x="190" y="94" width="24" height="24" />
      <rect class="n-plain" x="214" y="94" width="24" height="24" />
      <rect class="n-plain" x="238" y="94" width="24" height="24" />
      <text class="t-xs t-muted" x="58" y="130">3</text>
      <rect class="n-accent" x="70" y="118" width="24" height="24" />
      <rect class="n-accent" x="94" y="118" width="24" height="24" />
      <rect class="n-accent" x="118" y="118" width="24" height="24" />
      <rect class="n-plain" x="142" y="118" width="24" height="24" />
      <rect class="n-plain" x="166" y="118" width="24" height="24" />
      <rect class="n-plain" x="190" y="118" width="24" height="24" />
      <rect class="n-plain" x="214" y="118" width="24" height="24" />
      <rect class="n-plain" x="238" y="118" width="24" height="24" />
      <text class="t-xs t-muted" x="58" y="154">4</text>
      <rect class="n-plain" x="70" y="142" width="24" height="24" />
      <rect class="n-accent" x="94" y="142" width="24" height="24" />
      <rect class="n-accent" x="118" y="142" width="24" height="24" />
      <rect class="n-accent" x="142" y="142" width="24" height="24" />
      <rect class="n-plain" x="166" y="142" width="24" height="24" />
      <rect class="n-plain" x="190" y="142" width="24" height="24" />
      <rect class="n-plain" x="214" y="142" width="24" height="24" />
      <rect class="n-plain" x="238" y="142" width="24" height="24" />
      <text class="t-xs t-muted" x="58" y="178">5</text>
      <rect class="n-plain" x="70" y="166" width="24" height="24" />
      <rect class="n-plain" x="94" y="166" width="24" height="24" />
      <rect class="n-accent" x="118" y="166" width="24" height="24" />
      <rect class="n-accent" x="142" y="166" width="24" height="24" />
      <rect class="n-accent" x="166" y="166" width="24" height="24" />
      <rect class="n-plain" x="190" y="166" width="24" height="24" />
      <rect class="n-plain" x="214" y="166" width="24" height="24" />
      <rect class="n-plain" x="238" y="166" width="24" height="24" />
      <text class="t-xs t-muted" x="58" y="202">6</text>
      <rect class="n-plain" x="70" y="190" width="24" height="24" />
      <rect class="n-plain" x="94" y="190" width="24" height="24" />
      <rect class="n-plain" x="118" y="190" width="24" height="24" />
      <rect class="n-accent" x="142" y="190" width="24" height="24" />
      <rect class="n-accent" x="166" y="190" width="24" height="24" />
      <rect class="n-accent" x="190" y="190" width="24" height="24" />
      <rect class="n-plain" x="214" y="190" width="24" height="24" />
      <rect class="n-plain" x="238" y="190" width="24" height="24" />
      <text class="t-xs t-muted" x="58" y="226">7</text>
      <rect class="n-plain" x="70" y="214" width="24" height="24" />
      <rect class="n-plain" x="94" y="214" width="24" height="24" />
      <rect class="n-plain" x="118" y="214" width="24" height="24" />
      <rect class="n-plain" x="142" y="214" width="24" height="24" />
      <rect class="n-accent" x="166" y="214" width="24" height="24" />
      <rect class="n-accent" x="190" y="214" width="24" height="24" />
      <rect class="n-accent" x="214" y="214" width="24" height="24" />
      <rect class="n-plain" x="238" y="214" width="24" height="24" />
      <text class="t-xs t-muted" x="58" y="250">8</text>
      <rect class="n-plain" x="70" y="238" width="24" height="24" />
      <rect class="n-plain" x="94" y="238" width="24" height="24" />
      <rect class="n-plain" x="118" y="238" width="24" height="24" />
      <rect class="n-plain" x="142" y="238" width="24" height="24" />
      <rect class="n-plain" x="166" y="238" width="24" height="24" />
      <rect class="n-accent" x="190" y="238" width="24" height="24" />
      <rect class="n-accent" x="214" y="238" width="24" height="24" />
      <rect class="n-accent" x="238" y="238" width="24" height="24" />
      <text class="t-xs t-muted" x="166" y="38">bakılan token</text>
      <text class="t-xs t-muted" x="34" y="166" transform="rotate(-90 34 166)">bakan token</text>
      <rect class="n-accent" x="70" y="277" width="14" height="14" />
      <text class="t-xs t-start" x="90" y="284">görebilir</text>
      <rect class="n-plain" x="170" y="277" width="14" height="14" />
      <text class="t-xs t-start" x="190" y="284">göremez</text>

      <text class="t-sm t-b" x="521" y="16">Bilgi katmanlar boyunca yayılır</text>
      <text class="t-xs t-muted t-end" x="344" y="90">katman 2</text>
      <text class="t-xs t-muted t-end" x="344" y="160">katman 1</text>
      <text class="t-xs t-muted t-end" x="344" y="230">girdi</text>
      <path class="l-accent" d="M682 90 L590 160" />
      <path class="l-accent" d="M682 90 L636 160" />
      <path class="l-accent" d="M682 90 L682 160" />
      <path class="l-accent l-thin" d="M590 160 L498 230" />
      <path class="l-accent l-thin" d="M590 160 L544 230" />
      <path class="l-accent l-thin" d="M590 160 L590 230" />
      <path class="l-accent l-thin" d="M636 160 L544 230" />
      <path class="l-accent l-thin" d="M636 160 L590 230" />
      <path class="l-accent l-thin" d="M636 160 L636 230" />
      <path class="l-accent l-thin" d="M682 160 L590 230" />
      <path class="l-accent l-thin" d="M682 160 L636 230" />
      <path class="l-accent l-thin" d="M682 160 L682 230" />
      <circle class="dot" cx="360" cy="90" r="8" />
      <circle class="dot" cx="406" cy="90" r="8" />
      <circle class="dot" cx="452" cy="90" r="8" />
      <circle class="dot" cx="498" cy="90" r="8" />
      <circle class="dot" cx="544" cy="90" r="8" />
      <circle class="dot" cx="590" cy="90" r="8" />
      <circle class="dot" cx="636" cy="90" r="8" />
      <circle class="dot-accent" cx="682" cy="90" r="8" />
      <circle class="dot" cx="360" cy="160" r="8" />
      <circle class="dot" cx="406" cy="160" r="8" />
      <circle class="dot" cx="452" cy="160" r="8" />
      <circle class="dot" cx="498" cy="160" r="8" />
      <circle class="dot" cx="544" cy="160" r="8" />
      <circle class="dot-accent" cx="590" cy="160" r="8" />
      <circle class="dot-accent" cx="636" cy="160" r="8" />
      <circle class="dot-accent" cx="682" cy="160" r="8" />
      <circle class="dot" cx="360" cy="230" r="8" />
      <circle class="dot" cx="406" cy="230" r="8" />
      <circle class="dot" cx="452" cy="230" r="8" />
      <circle class="dot-accent" cx="498" cy="230" r="8" />
      <circle class="dot-accent" cx="544" cy="230" r="8" />
      <circle class="dot-accent" cx="590" cy="230" r="8" />
      <circle class="dot-accent" cx="636" cy="230" r="8" />
      <circle class="dot-accent" cx="682" cy="230" r="8" />
      <text class="t-xs t-muted" x="360" y="254">1</text>
      <text class="t-xs t-muted" x="406" y="254">2</text>
      <text class="t-xs t-muted" x="452" y="254">3</text>
      <text class="t-xs t-muted" x="498" y="254">4</text>
      <text class="t-xs t-muted" x="544" y="254">5</text>
      <text class="t-xs t-muted" x="590" y="254">6</text>
      <text class="t-xs t-muted" x="636" y="254">7</text>
      <text class="t-xs t-muted" x="682" y="254">8</text>
      <text class="t-sm" x="521" y="282">8. token, iki katmanda 4.–8. token'lara ulaşır</text>

      <rect class="n-info" x="110" y="302" width="500" height="36" rx="6" />
      <text class="t-sm t-on-info" x="360" y="320">Mistral 7B: W = 4.096 ve 32 katman, kuramsal erişim ≈ 131 bin token</text>
    </svg>
  </DiagramFrame>
</template>
