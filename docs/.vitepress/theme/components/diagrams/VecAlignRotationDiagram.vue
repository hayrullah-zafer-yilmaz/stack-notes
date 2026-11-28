<template>
  <DiagramFrame caption="Ayrı eğitilmiş iki uzay aynı ilişkileri taşır ama koordinatları uyuşmaz. Solda Türkçe, sağda İngilizce oyuncak uzay: hayvanlar, meyveler ve taşıtlar iki uzayda da kendi aralarında yakındır, ama İngilizce uzay yaklaşık 60 derece döndürülmüş gibidir. Tohum sözlükten öğrenilen döndürme (60,4 derece) Türkçe noktaları İngilizce karşılıklarının üstüne oturtur.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="vcd14-title vcd14-desc">
      <title id="vcd14-title">İki gömme uzayı ve aralarındaki döndürme</title>
      <desc id="vcd14-desc">Solda Türkçe uzay: sağda hayvanlar (kedi), yukarıda meyveler (elma), solda taşıtlar (tren). Sağda İngilizce uzay: aynı üç grup, ama hepsi başlangıç noktası çevresinde yaklaşık 60 derece döndürülmüş; hayvanlar yukarıda (cat), meyveler solda (apple), taşıtlar sol altta (train). Ortada bir ok: W, 60,4 derece döndür.</desc>
      <defs>
        <marker id="vcd14-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="165" y="20">Türkçe uzay</text>
      <text class="t-sm t-b" x="565" y="20">İngilizce uzay</text>
      <path class="l l-thin" d="M35 175 H295 M165 35 V275" />
      <circle class="dot-accent" cx="264.0" cy="153.0" r="4" />
      <text class="t-xs t-start" x="272.0" y="153.0">kedi</text>
      <circle class="dot-accent" cx="258.5" cy="136.5" r="4" />
      <circle class="dot-accent" cx="242.0" cy="142.0" r="4" />
      <circle class="dot" cx="187.0" cy="76.0" r="4" />
      <text class="t-xs t-end" x="179" y="72">elma</text>
      <circle class="dot" cx="198.0" cy="81.5" r="4" />
      <circle class="dot" cx="176.0" cy="92.5" r="4" />
      <rect class="n-info" x="95.0" y="127.0" width="8" height="8" />
      <rect class="n-info" x="78.5" y="138.0" width="8" height="8" />
      <rect class="n-info" x="84.0" y="110.5" width="8" height="8" />
      <text class="t-xs t-start" x="96.0" y="114.5">tren</text>
      <path class="l l-thin" d="M435 175 H695 M565 35 V275" />
      <circle class="dot-accent" cx="595.4" cy="78.3" r="4" />
      <text class="t-xs t-start" x="603.4" y="78.3">cat</text>
      <circle class="dot-accent" cx="578.4" cy="74.8" r="4" />
      <circle class="dot-accent" cx="574.9" cy="91.8" r="4" />
      <circle class="dot" cx="490.3" cy="106.4" r="4" />
      <text class="t-xs t-end" x="482" y="104">apple</text>
      <circle class="dot" cx="500.5" cy="99.7" r="4" />
      <circle class="dot" cx="499.1" cy="124.2" r="4" />
      <rect class="n-info" x="489.9" y="206.2" width="8" height="8" />
      <rect class="n-info" x="491.2" y="225.9" width="8" height="8" />
      <rect class="n-info" x="470.1" y="207.4" width="8" height="8" />
      <text class="t-xs t-end" x="466" y="211.4">train</text>

      <path class="l-accent" d="M318 175 H408" marker-end="url(#vcd14-ah)" />
      <text class="t-xs t-b t-accent" x="363" y="158">W</text>
      <text class="t-xs t-accent" x="363" y="194">60,4° döndür</text>

      <circle class="dot-accent" cx="230" cy="302" r="4" />
      <text class="t-xs t-start" x="240" y="302">hayvanlar</text>
      <circle class="dot" cx="330" cy="302" r="4" />
      <text class="t-xs t-start" x="340" y="302">meyveler</text>
      <rect class="n-info" x="426" y="298" width="8" height="8" />
      <text class="t-xs t-start" x="440" y="302">taşıtlar</text>
    </svg>
  </DiagramFrame>
</template>
