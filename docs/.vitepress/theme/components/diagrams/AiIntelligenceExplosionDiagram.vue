<template>
  <DiagramFrame caption="Solda I. J. Good'un 1965'te tarif ettiği geri besleme döngüsü: yeterince zeki bir sistem, kendisinden daha iyi bir sistem tasarlar. Sağda aynı döngünün üç farklı varsayımla nasıl sonuçlandığı (sayfadaki Python örneğinin çıktısı). Patlamayı varsayımlar belirler: her adımdaki kazanç sabitse ya da azalıyorsa patlama olmaz.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="yza15-title yza15-desc">
      <title id="yza15-title">Zeka patlaması döngüsü ve üç büyüme senaryosu</title>
      <desc id="yza15-desc">Solda dört kutudan oluşan bir döngü: yapay zeka sistemi, yapay zeka araştırması yapar, daha iyi bir sistem tasarlar, yeni sistem daha da zeki; sonra başa döner. Altta bu döngünün tartışmalı bir varsayıma dayandığını söyleyen bir not. Sağda on adımlık bir grafik: sabit kazanç 1'den 6'ya, geri beslemeli kazanç 1'den yaklaşık 58'e, azalan getiri 1'den yaklaşık 3,4'e çıkar.</desc>
      <defs>
        <marker id="yza15-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yza15-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="30" width="150" height="54" rx="6" />
      <text class="t-sm t-b" x="95" y="50">Yapay zeka</text>
      <text class="t-sm t-b" x="95" y="66">sistemi</text>
      <rect class="n" x="200" y="30" width="150" height="54" rx="6" />
      <text class="t-sm" x="275" y="50">Yapay zeka</text>
      <text class="t-sm" x="275" y="66">araştırması yapar</text>
      <rect class="n" x="200" y="150" width="150" height="54" rx="6" />
      <text class="t-sm" x="275" y="170">Daha iyi bir</text>
      <text class="t-sm" x="275" y="186">sistem tasarlar</text>
      <rect class="n-accent" x="20" y="150" width="150" height="54" rx="6" />
      <text class="t-sm t-b t-on-accent" x="95" y="170">Yeni sistem</text>
      <text class="t-sm t-on-accent" x="95" y="186">daha da zeki</text>

      <path class="l-accent" d="M170 57 H196" marker-end="url(#yza15-ah-accent)" />
      <path class="l-accent" d="M275 84 V146" marker-end="url(#yza15-ah-accent)" />
      <path class="l-accent" d="M200 177 H174" marker-end="url(#yza15-ah-accent)" />
      <path class="l-accent" d="M95 150 V88" marker-end="url(#yza15-ah-accent)" />
      <text class="t-xs t-accent" x="185" y="117">geri besleme</text>

      <rect class="n-warn" x="20" y="226" width="330" height="74" rx="6" />
      <text class="t-sm t-b t-on-warn" x="185" y="246">Varsayım</text>
      <text class="t-xs t-on-warn" x="185" y="266">her yeni sistem, bir öncekinden</text>
      <text class="t-xs t-on-warn" x="185" y="284">daha iyi bir araştırmacıdır</text>

      <path class="l-axis" d="M420 260 H702" />
      <path class="l-axis" d="M420 260 V36" />
      <text class="t-xs t-muted" x="400" y="148" transform="rotate(-90 400 148)">zeka (temsili birim)</text>
      <text class="t-xs t-muted" x="420" y="276">0</text>
      <text class="t-xs t-muted" x="560" y="276">5</text>
      <text class="t-xs t-muted" x="700" y="276">10</text>
      <text class="t-xs t-muted" x="560" y="296">adım</text>

      <path class="l" d="M420 256.3 L448 254.5 L476 252.7 L504 250.8 L532 249.0 L560 247.2 L588 245.3 L616 243.5 L644 241.7 L672 239.8 L700 238.0" />
      <path class="l-accent" d="M420 256.3 L448 254.5 L476 251.7 L504 247.6 L532 241.4 L560 232.2 L588 218.2 L616 197.4 L644 166.0 L672 119.0 L700 48.6" />
      <path class="l-info l-dash" d="M420 256.3 L448 254.5 L476 253.3 L504 252.3 L532 251.4 L560 250.6 L588 249.9 L616 249.2 L644 248.6 L672 248.0 L700 247.5" />

      <path class="l-accent" d="M436 52 H460" />
      <text class="t-xs t-start" x="468" y="52">geri besleme: 57,7</text>
      <path class="l" d="M436 72 H460" />
      <text class="t-xs t-start" x="468" y="72">sabit kazanç: 6,0</text>
      <path class="l-info l-dash" d="M436 92 H460" />
      <text class="t-xs t-start" x="468" y="92">azalan getiri: 3,4</text>
    </svg>
  </DiagramFrame>
</template>
