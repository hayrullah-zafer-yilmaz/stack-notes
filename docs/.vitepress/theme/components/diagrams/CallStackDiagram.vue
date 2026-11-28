<template>
  <DiagramFrame caption="Çağrı yığınının adım adım hali: her fonksiyon çağrısı yığının üstüne bir çerçeve (stack frame) ekler, fonksiyon dönünce çerçeve çıkarılır. Vurgulu çerçeve, o anda çalışan fonksiyondur (LIFO: son giren ilk çıkar).">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="cst-title cst-desc">
      <title id="cst-title">Çağrı yığınının zaman içindeki değişimi</title>
      <desc id="cst-desc">Altı sütun altı anı gösterir. 1: ana kod ve yazdir. 2: hipotenus eklenir. 3: kare(3) eklenir. 4: kare(3) çıkmış, kare(4) eklenmiş. 5: hipotenus dönmüş, console.log çalışıyor. 6: yığın boş.</desc>

      <path class="l-axis" d="M20 262 H700" />

      <rect class="n" x="20" y="226" width="105" height="34" rx="6" />
      <text class="t-sm" x="72" y="243">ana kod</text>
      <rect class="n-accent" x="20" y="186" width="105" height="34" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="72" y="203">yazdir</text>

      <rect class="n" x="135" y="226" width="105" height="34" rx="6" />
      <text class="t-sm" x="187" y="243">ana kod</text>
      <rect class="n" x="135" y="186" width="105" height="34" rx="6" />
      <text class="t-sm t-mono" x="187" y="203">yazdir</text>
      <rect class="n-accent" x="135" y="146" width="105" height="34" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="187" y="163">hipotenus</text>

      <rect class="n" x="250" y="226" width="105" height="34" rx="6" />
      <text class="t-sm" x="302" y="243">ana kod</text>
      <rect class="n" x="250" y="186" width="105" height="34" rx="6" />
      <text class="t-sm t-mono" x="302" y="203">yazdir</text>
      <rect class="n" x="250" y="146" width="105" height="34" rx="6" />
      <text class="t-sm t-mono" x="302" y="163">hipotenus</text>
      <rect class="n-accent" x="250" y="106" width="105" height="34" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="302" y="123">kare(3)</text>

      <rect class="n" x="365" y="226" width="105" height="34" rx="6" />
      <text class="t-sm" x="417" y="243">ana kod</text>
      <rect class="n" x="365" y="186" width="105" height="34" rx="6" />
      <text class="t-sm t-mono" x="417" y="203">yazdir</text>
      <rect class="n" x="365" y="146" width="105" height="34" rx="6" />
      <text class="t-sm t-mono" x="417" y="163">hipotenus</text>
      <rect class="n-accent" x="365" y="106" width="105" height="34" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="417" y="123">kare(4)</text>

      <rect class="n" x="480" y="226" width="105" height="34" rx="6" />
      <text class="t-sm" x="532" y="243">ana kod</text>
      <rect class="n" x="480" y="186" width="105" height="34" rx="6" />
      <text class="t-sm t-mono" x="532" y="203">yazdir</text>
      <rect class="n-accent" x="480" y="146" width="105" height="34" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="532" y="163">console.log</text>

      <rect class="n-ghost" x="595" y="226" width="105" height="34" rx="6" />
      <text class="t-sm t-muted" x="647" y="243">boş</text>

      <text class="t-sm t-b" x="72" y="284">1</text>
      <text class="t-sm t-b" x="187" y="284">2</text>
      <text class="t-sm t-b" x="302" y="284">3</text>
      <text class="t-sm t-b" x="417" y="284">4</text>
      <text class="t-sm t-b" x="532" y="284">5</text>
      <text class="t-sm t-b" x="647" y="284">6</text>

      <text class="t-xs t-muted" x="72" y="304">yazdir() çağrıldı</text>
      <text class="t-xs t-muted" x="187" y="304">hipotenus(3, 4)</text>
      <text class="t-xs t-muted" x="302" y="304">kare(3) → 9</text>
      <text class="t-xs t-muted" x="417" y="304">kare(4) → 16</text>
      <text class="t-xs t-muted" x="532" y="304">console.log(5)</text>
      <text class="t-xs t-muted" x="647" y="304">program bitti</text>

      <text class="t-sm t-muted t-start" x="20" y="40">Yığının üstü = şu an çalışan fonksiyon</text>
      <text class="t-sm t-muted t-start" x="20" y="62">Zaman soldan sağa akar →</text>
    </svg>
  </DiagramFrame>
</template>
