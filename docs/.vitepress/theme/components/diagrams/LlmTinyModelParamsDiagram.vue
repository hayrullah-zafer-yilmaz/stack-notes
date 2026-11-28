<template>
  <DiagramFrame caption="Sayfadaki küçük modelin 172.288 parametresi nereye gidiyor? Üstteki çubuk bütün modeli, alttaki çubuk tek bir bloğu gösterir; uzunluklar parametre sayısıyla orantılıdır. Bu küçük modelde gömme tablosu toplamın üçte birinden fazlasını tutar. Bir bloğun içinde ise parametrelerin üçte ikisi ileri besleme katmanındadır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="lmb7-title lmb7-desc">
      <title id="lmb7-title">Küçük bir dil modelinde parametrelerin dağılımı</title>
      <desc id="lmb7-desc">Üst çubuk: gömme tablosu 64.000, konum tablosu 8.192, iki blok toplam 99.968, son normalizasyon 128 parametre. Alt çubuk, bir bloğun 49.984 parametresini gösterir: Q, K, V izdüşümü 12.480, dikkat çıkışı 4.160, ileri beslemenin genişleten katmanı 16.640, daraltan katmanı 16.448 ve normalizasyonlar 256.</desc>

      <text class="t-sm t-b t-start" x="20" y="20">Bütün model: 172.288 parametre</text>
      <rect class="n-accent" x="20" y="34" width="252.6" height="44" rx="4" />
      <text class="t-sm t-b t-on-accent" x="146" y="50">Gömme tablosu</text>
      <text class="t-xs t-on-accent" x="146" y="67">1000 × 64 = 64.000</text>
      <rect class="n-strong" x="272.6" y="34" width="32.3" height="44" rx="2" />
      <rect class="n-info" x="304.9" y="34" width="394.6" height="44" rx="4" />
      <text class="t-sm t-b t-on-info" x="502" y="50">2 blok</text>
      <text class="t-xs t-on-info" x="502" y="67">2 × 49.984 = 99.968</text>
      <text class="t-xs t-muted" x="289" y="92">konum: 8.192</text>
      <text class="t-xs t-muted t-end" x="688" y="92">son norm: 128</text>

      <path class="l l-thin l-dash" d="M304.9 78 L20 128" />
      <path class="l l-thin l-dash" d="M699.5 78 L700 128" />

      <rect class="n" x="20" y="130" width="169.8" height="50" rx="4" />
      <text class="t-xs t-b" x="105" y="147">Q, K, V izdüşümü</text>
      <text class="t-xs" x="105" y="165">12.480</text>
      <rect class="n" x="189.8" y="130" width="56.6" height="50" rx="4" />
      <text class="t-xs t-b" x="218" y="147">çıkış</text>
      <text class="t-xs" x="218" y="165">4.160</text>
      <rect class="n-tip" x="246.4" y="130" width="226.4" height="50" rx="4" />
      <text class="t-xs t-b t-on-tip" x="359.6" y="147">ileri besleme: genişlet</text>
      <text class="t-xs t-on-tip" x="359.6" y="165">64 × 256 + 256 = 16.640</text>
      <rect class="n-tip" x="472.8" y="130" width="223.8" height="50" rx="4" />
      <text class="t-xs t-b t-on-tip" x="584.7" y="147">ileri besleme: daralt</text>
      <text class="t-xs t-on-tip" x="584.7" y="165">256 × 64 + 64 = 16.448</text>
      <rect class="n-strong" x="696.6" y="130" width="3.5" height="50" />

      <text class="t-xs t-muted" x="360" y="200">Bir blok: 49.984 parametre (sağ uçtaki ince şerit, 256 parametrelik iki normalizasyon katmanıdır)</text>
      <text class="t-xs t-muted" x="360" y="222">Dikkat kısmı yaklaşık %33, ileri besleme kısmı yaklaşık %66</text>
    </svg>
  </DiagramFrame>
</template>
