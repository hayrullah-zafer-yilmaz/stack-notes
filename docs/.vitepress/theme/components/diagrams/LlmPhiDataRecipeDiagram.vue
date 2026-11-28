<template>
  <DiagramFrame caption="Phi ailesinin veri tarifi, 'Textbooks Are All You Need' makalesindeki haliyle. Bir yol, web ve kod verisini eğitim değerine göre süzer. Öbür yol, güçlü bir öğretmen modele ders kitabı tarzında metinler ve alıştırmalar yazdırır. Küçük model bu iki kaynağın karışımıyla ön eğitimden geçer.">
    <svg viewBox="0 0 720 262" role="img" aria-labelledby="lmk11-title lmk11-desc">
      <title id="lmk11-title">Phi modellerinin veri tarifi</title>
      <desc id="lmk11-desc">Üstte web ve kod verisi bir kalite filtresinden geçer. Altta bir öğretmen model sentetik ders kitabı ve alıştırma üretir. İki yol sağdaki küçük modelin ön eğitimi kutusunda birleşir.</desc>
      <defs>
        <marker id="lmk11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="36" width="170" height="56" rx="6" />
      <text class="t-sm t-b" x="105" y="56">Web ve kod verisi</text>
      <text class="t-xs t-muted" x="105" y="75">ham, karışık kalite</text>

      <path class="l" d="M190 64 H221" marker-end="url(#lmk11-ah)" />
      <rect class="n-info" x="225" y="36" width="200" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="325" y="56">Kalite filtresi</text>
      <text class="t-xs t-on-info" x="325" y="75">eğitici olanlar kalır</text>

      <rect class="n" x="20" y="150" width="170" height="56" rx="6" />
      <text class="t-sm t-b" x="105" y="170">Öğretmen model</text>
      <text class="t-xs t-muted" x="105" y="189">GPT-3.5 ya da GPT-4</text>

      <path class="l" d="M190 178 H221" marker-end="url(#lmk11-ah)" />
      <rect class="n-accent" x="225" y="150" width="200" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="325" y="170">Sentetik veri</text>
      <text class="t-xs t-on-accent" x="325" y="189">ders kitabı ve alıştırma</text>

      <path class="l" d="M425 64 L476 108" marker-end="url(#lmk11-ah)" />
      <path class="l" d="M425 178 L476 140" marker-end="url(#lmk11-ah)" />

      <rect class="n-tip" x="480" y="86" width="220" height="76" rx="6" />
      <text class="t-sm t-b t-on-tip" x="590" y="106">Küçük modelin ön eğitimi</text>
      <text class="t-xs t-on-tip" x="590" y="125">az ama seçilmiş token</text>
      <text class="t-xs t-on-tip" x="590" y="142">phi-1: 1,3B parametre</text>

      <text class="t-xs t-muted" x="360" y="240">Fikir: verinin kalitesi, model boyutunun ve token sayısının yerini kısmen tutabilir.</text>
    </svg>
  </DiagramFrame>
</template>
