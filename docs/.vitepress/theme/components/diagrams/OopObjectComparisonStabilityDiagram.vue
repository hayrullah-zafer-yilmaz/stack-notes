<template>
  <DiagramFrame caption="Yirmi siparişin öncelik değerine göre sıralanması; gerçek bir çalıştırmanın çıktısı. Koyu kutular önceliği 1 olan siparişlerdir (numarası 3'e bölünenler). List.Sort eşit öncelikli siparişlerin girdi sırasını karıştırır: 18, 3, 6, 15, 9, 12. OrderBy kararlıdır ve eşit öncelikte girdi sırasını korur: 3, 6, 9, 12, 15, 18.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="c404b-title c404b-desc">
      <title id="c404b-title">Kararsız List.Sort ve kararlı OrderBy</title>
      <desc id="c404b-desc">Üç satır numaralı kutu. Girdi satırı 1'den 20'ye sıralı; 3, 6, 9, 12, 15 ve 18 koyu renkte. List.Sort satırı: 18, 3, 6, 15, 9, 12, sonra 1, 17, 16, 14, 13, 10, 19, 8, 7, 5, 4, 2, 11, 20. OrderBy satırı: 3, 6, 9, 12, 15, 18, sonra 1, 2, 4, 5, 7, 8, 10, 11, 13, 14, 16, 17, 19, 20.</desc>

      <text class="t-xs t-b t-end" x="68" y="39">Girdi</text>
      <rect class="n" x="76" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="90" y="39">1</text>
      <rect class="n" x="108" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="122" y="39">2</text>
      <rect class="n-accent" x="140" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="154" y="39">3</text>
      <rect class="n" x="172" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="186" y="39">4</text>
      <rect class="n" x="204" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="218" y="39">5</text>
      <rect class="n-accent" x="236" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="250" y="39">6</text>
      <rect class="n" x="268" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="282" y="39">7</text>
      <rect class="n" x="300" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="314" y="39">8</text>
      <rect class="n-accent" x="332" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="346" y="39">9</text>
      <rect class="n" x="364" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="378" y="39">10</text>
      <rect class="n" x="396" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="410" y="39">11</text>
      <rect class="n-accent" x="428" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="442" y="39">12</text>
      <rect class="n" x="460" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="474" y="39">13</text>
      <rect class="n" x="492" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="506" y="39">14</text>
      <rect class="n-accent" x="524" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="538" y="39">15</text>
      <rect class="n" x="556" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="570" y="39">16</text>
      <rect class="n" x="588" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="602" y="39">17</text>
      <rect class="n-accent" x="620" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="634" y="39">18</text>
      <rect class="n" x="652" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="666" y="39">19</text>
      <rect class="n" x="684" y="26" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="698" y="39">20</text>

      <text class="t-xs t-b t-end" x="68" y="103">List.Sort</text>
      <rect class="n-accent" x="76" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="90" y="103">18</text>
      <rect class="n-accent" x="108" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="122" y="103">3</text>
      <rect class="n-accent" x="140" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="154" y="103">6</text>
      <rect class="n-accent" x="172" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="186" y="103">15</text>
      <rect class="n-accent" x="204" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="218" y="103">9</text>
      <rect class="n-accent" x="236" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="250" y="103">12</text>
      <rect class="n" x="268" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="282" y="103">1</text>
      <rect class="n" x="300" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="314" y="103">17</text>
      <rect class="n" x="332" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="346" y="103">16</text>
      <rect class="n" x="364" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="378" y="103">14</text>
      <rect class="n" x="396" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="410" y="103">13</text>
      <rect class="n" x="428" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="442" y="103">10</text>
      <rect class="n" x="460" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="474" y="103">19</text>
      <rect class="n" x="492" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="506" y="103">8</text>
      <rect class="n" x="524" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="538" y="103">7</text>
      <rect class="n" x="556" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="570" y="103">5</text>
      <rect class="n" x="588" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="602" y="103">4</text>
      <rect class="n" x="620" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="634" y="103">2</text>
      <rect class="n" x="652" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="666" y="103">11</text>
      <rect class="n" x="684" y="90" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="698" y="103">20</text>

      <text class="t-xs t-b t-end" x="68" y="171">OrderBy</text>
      <rect class="n-accent" x="76" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="90" y="171">3</text>
      <rect class="n-accent" x="108" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="122" y="171">6</text>
      <rect class="n-accent" x="140" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="154" y="171">9</text>
      <rect class="n-accent" x="172" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="186" y="171">12</text>
      <rect class="n-accent" x="204" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="218" y="171">15</text>
      <rect class="n-accent" x="236" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="250" y="171">18</text>
      <rect class="n" x="268" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="282" y="171">1</text>
      <rect class="n" x="300" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="314" y="171">2</text>
      <rect class="n" x="332" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="346" y="171">4</text>
      <rect class="n" x="364" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="378" y="171">5</text>
      <rect class="n" x="396" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="410" y="171">7</text>
      <rect class="n" x="428" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="442" y="171">8</text>
      <rect class="n" x="460" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="474" y="171">10</text>
      <rect class="n" x="492" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="506" y="171">11</text>
      <rect class="n" x="524" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="538" y="171">13</text>
      <rect class="n" x="556" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="570" y="171">14</text>
      <rect class="n" x="588" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="602" y="171">16</text>
      <rect class="n" x="620" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="634" y="171">17</text>
      <rect class="n" x="652" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="666" y="171">19</text>
      <rect class="n" x="684" y="158" width="28" height="26" rx="4" />
      <text class="t-xs t-mono" x="698" y="171">20</text>

      <text class="t-xs t-danger" x="394" y="132">kararsız: eşit öncelikte girdi sırası bozuldu</text>
      <text class="t-xs t-tip" x="394" y="200">kararlı: eşit öncelikte girdi sırası korundu</text>

      <rect class="n-accent" x="190" y="224" width="18" height="16" rx="3" />
      <text class="t-xs t-start" x="216" y="232">öncelik 1</text>
      <rect class="n" x="430" y="224" width="18" height="16" rx="3" />
      <text class="t-xs t-start" x="456" y="232">öncelik 2</text>
    </svg>
  </DiagramFrame>
</template>
