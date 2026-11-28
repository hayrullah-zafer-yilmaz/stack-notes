<template>
  <DiagramFrame caption="A* her düğüm için iki sayıyı toplar. g(n), başlangıçtan bu düğüme kadar gerçekten gidilen yolun maliyetidir ve kesin olarak bilinir. h(n), bu düğümden hedefe kalan maliyet için bir tahmindir. Toplamları f(n), bu düğümden geçen en iyi yolun toplam maliyeti için bir tahmindir.">
    <svg viewBox="0 0 720 220" role="img" aria-labelledby="yze6-title yze6-desc">
      <title id="yze6-title">A* değerlendirme fonksiyonu f = g + h</title>
      <desc id="yze6-desc">Solda başlangıç İzmir, ortada Uşak, sağda hedef Eskişehir. İzmir'den Uşak'a düz bir ok g(n) = 230 km, Uşak'tan Eskişehir'e kesikli bir ok h(n) = 160 km tahminidir. Altta f(n) = g(n) + h(n) = 390 yazar.</desc>
      <defs>
        <marker id="yze6-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yze6-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="54" width="130" height="50" rx="6" />
      <text class="t-b t-on-accent" x="85" y="72">Başlangıç</text>
      <text class="t-xs t-on-accent" x="85" y="91">İzmir</text>

      <rect class="n" x="295" y="54" width="130" height="50" rx="6" />
      <text class="t-b" x="360" y="72">Düğüm n</text>
      <text class="t-xs t-muted" x="360" y="91">Uşak</text>

      <rect class="n-tip" x="570" y="54" width="130" height="50" rx="6" />
      <text class="t-b t-on-tip" x="635" y="72">Hedef</text>
      <text class="t-xs t-on-tip" x="635" y="91">Eskişehir</text>

      <path class="l-accent" d="M150 79 H291" marker-end="url(#yze6-ah-accent)" />
      <text class="t-sm t-b t-accent" x="222" y="40">g(n) = 230 km</text>
      <text class="t-xs t-muted" x="222" y="120">bilinen: gerçekten gidildi</text>

      <path class="l-warn l-dash" d="M425 79 H566" marker-end="url(#yze6-ah-warn)" />
      <text class="t-sm t-b t-warn" x="497" y="40">h(n) = 160 km</text>
      <text class="t-xs t-muted" x="497" y="120">tahmin: kuş uçuşu</text>

      <rect class="n-info" x="150" y="146" width="420" height="58" rx="6" />
      <text class="t-b t-on-info" x="360" y="166">f(n) = g(n) + h(n) = 230 + 160 = 390</text>
      <text class="t-xs t-on-info" x="360" y="187">Uşak'tan geçen en iyi yolun toplam uzunluğu için tahmin</text>
    </svg>
  </DiagramFrame>
</template>
