<template>
  <DiagramFrame caption="Sekiz katmanlı bir zincirde iki strateji. Üstte her katmanın çıktısı (a1–a8) geri geçiş için bellekte tutulur. Altta yalnızca girdi ve a4 kontrol noktası olarak saklanır, diğer çıktılar atılır. Geri geçiş sondan başa ilerlerken her parça, en yakın kontrol noktasından başlanarak yeniden hesaplanır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="lmp3-title lmp3-desc">
      <title id="lmp3-title">Hepsini saklamak ile kontrol noktalarından yeniden hesaplamak</title>
      <desc id="lmp3-desc">Üst satırda girdi ve a1'den a8'e bütün kutular dolu, yani bellekte. Alt satırda yalnızca girdi ve a4 dolu, diğer yedi kutu kesikli çizgiyle boş gösterilir. Alt satırın altında iki turuncu kesikli yay vardır: girdiden a4'e "a1–a4 yeniden hesaplanır" ve a4'ten a8'e "a5–a8 yeniden hesaplanır".</desc>
      <defs>
        <marker id="lmp3-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b t-start" x="20" y="24">Hepsini sakla: a1–a8 çıktılarının hepsi bellekte</text>
      <rect class="n-accent" x="64" y="44" width="60" height="40" rx="6" />
      <text class="t-sm t-on-accent" x="94" y="64">girdi</text>
      <rect class="n-accent" x="136" y="44" width="60" height="40" rx="6" />
      <text class="t-sm t-on-accent" x="166" y="64">a1</text>
      <rect class="n-accent" x="208" y="44" width="60" height="40" rx="6" />
      <text class="t-sm t-on-accent" x="238" y="64">a2</text>
      <rect class="n-accent" x="280" y="44" width="60" height="40" rx="6" />
      <text class="t-sm t-on-accent" x="310" y="64">a3</text>
      <rect class="n-accent" x="352" y="44" width="60" height="40" rx="6" />
      <text class="t-sm t-on-accent" x="382" y="64">a4</text>
      <rect class="n-accent" x="424" y="44" width="60" height="40" rx="6" />
      <text class="t-sm t-on-accent" x="454" y="64">a5</text>
      <rect class="n-accent" x="496" y="44" width="60" height="40" rx="6" />
      <text class="t-sm t-on-accent" x="526" y="64">a6</text>
      <rect class="n-accent" x="568" y="44" width="60" height="40" rx="6" />
      <text class="t-sm t-on-accent" x="598" y="64">a7</text>
      <rect class="n-accent" x="640" y="44" width="60" height="40" rx="6" />
      <text class="t-sm t-on-accent" x="670" y="64">a8</text>

      <text class="t-b t-start" x="20" y="130">Kontrol noktalı (her 4 katmanda bir): yalnızca girdi ve a4 saklanır</text>
      <rect class="n-accent" x="64" y="150" width="60" height="40" rx="6" />
      <text class="t-sm t-on-accent" x="94" y="170">girdi</text>
      <rect class="n-ghost" x="136" y="150" width="60" height="40" rx="6" />
      <text class="t-sm t-muted" x="166" y="170">a1</text>
      <rect class="n-ghost" x="208" y="150" width="60" height="40" rx="6" />
      <text class="t-sm t-muted" x="238" y="170">a2</text>
      <rect class="n-ghost" x="280" y="150" width="60" height="40" rx="6" />
      <text class="t-sm t-muted" x="310" y="170">a3</text>
      <rect class="n-accent" x="352" y="150" width="60" height="40" rx="6" />
      <text class="t-sm t-on-accent" x="382" y="170">a4</text>
      <rect class="n-ghost" x="424" y="150" width="60" height="40" rx="6" />
      <text class="t-sm t-muted" x="454" y="170">a5</text>
      <rect class="n-ghost" x="496" y="150" width="60" height="40" rx="6" />
      <text class="t-sm t-muted" x="526" y="170">a6</text>
      <rect class="n-ghost" x="568" y="150" width="60" height="40" rx="6" />
      <text class="t-sm t-muted" x="598" y="170">a7</text>
      <rect class="n-ghost" x="640" y="150" width="60" height="40" rx="6" />
      <text class="t-sm t-muted" x="670" y="170">a8</text>

      <path class="l-warn l-dash" d="M94 194 Q238 236 376 196" marker-end="url(#lmp3-ah-warn)" />
      <text class="t-xs t-warn" x="238" y="234">a1–a4 yeniden hesaplanır</text>
      <path class="l-warn l-dash" d="M382 194 Q526 236 664 196" marker-end="url(#lmp3-ah-warn)" />
      <text class="t-xs t-warn" x="526" y="234">a5–a8 yeniden hesaplanır</text>

      <text class="t-xs t-muted" x="360" y="268">Geri geçiş sondan başa ilerler: önce a5–a8, sonra a1–a4 yeniden üretilir.</text>
    </svg>
  </DiagramFrame>
</template>
