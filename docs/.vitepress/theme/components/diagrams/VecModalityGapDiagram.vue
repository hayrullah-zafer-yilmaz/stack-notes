<template>
  <DiagramFrame caption="Mod boşluğu. Çok modlu bir modelde metin vektörleri ve görüntü vektörleri ortak uzayın iki ayrı bölgesinde toplanır. Eşleşen çiftler birbirine bağlıdır, ama aradaki mesafe her çiftte benzerdir. Bu yüzden deniz metni, alakasız bir altyazıya, deniz fotoğrafından daha yakın düşebilir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vcb7-title vcb7-desc">
      <title id="vcb7-title">Ortak uzayda metin ve görüntü bölgeleri</title>
      <desc id="vcb7-desc">Solda kesikli bir elips içinde metin vektörleri: bir kedi, bir araba, deniz ve kedi maması indirimde. Sağda başka bir elips içinde görüntü vektörleri: kedi, araba ve deniz fotoğrafları. Eşleşen metin ve görüntüler ince kesikli çizgilerle bağlı. Deniz metninden kedi maması altyazısına kısa bir uyarı oku, deniz fotoğrafına ise uzun bir çizgi gider. İki bölge arasında mod boşluğu yazan çift yönlü bir ok vardır.</desc>
      <defs>
        <marker id="vcb7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcb7-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <ellipse class="n-ghost" cx="190" cy="150" rx="150" ry="100" />
      <ellipse class="n-ghost" cx="530" cy="150" rx="150" ry="100" />
      <text class="t-sm t-b" x="190" y="34">metin vektörleri</text>
      <text class="t-sm t-b" x="530" y="34">görüntü vektörleri</text>

      <path class="l l-thin l-dash" d="M150 100 L470 100" />
      <path class="l l-thin l-dash" d="M230 130 L560 126" />
      <path class="l l-thin l-dash" d="M200 190 L520 196" />

      <circle class="dot" cx="150" cy="100" r="6" />
      <circle class="dot" cx="230" cy="130" r="6" />
      <circle class="dot" cx="200" cy="190" r="6" />
      <circle class="dot" cx="120" cy="170" r="6" />
      <circle class="dot-accent" cx="470" cy="100" r="6" />
      <circle class="dot-accent" cx="560" cy="126" r="6" />
      <circle class="dot-accent" cx="520" cy="196" r="6" />

      <text class="t-xs" x="150" y="82">"bir kedi"</text>
      <text class="t-xs" x="240" y="112">"bir araba"</text>
      <text class="t-xs" x="208" y="212">"deniz"</text>
      <text class="t-xs" x="104" y="194">"kedi maması</text>
      <text class="t-xs" x="104" y="208">indirimde"</text>
      <text class="t-xs" x="470" y="82">kedi.jpg</text>
      <text class="t-xs" x="590" y="112">araba.jpg</text>
      <text class="t-xs" x="520" y="218">deniz.jpg</text>

      <path class="l-warn" d="M192 186 L130 172" marker-end="url(#vcb7-ahw)" />
      <text class="t-xs t-warn" x="296" y="262">"deniz" sorgusu önce alakasız bir metni bulur</text>

      <path class="l" d="M350 52 H372" />
      <path class="l" d="M342 52 H350" marker-start="url(#vcb7-ah)" />
      <path class="l" d="M372 52 H380" marker-end="url(#vcb7-ah)" />
      <text class="t-xs t-muted" x="361" y="70">mod boşluğu</text>
    </svg>
  </DiagramFrame>
</template>
