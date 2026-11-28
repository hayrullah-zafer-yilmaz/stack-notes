<template>
  <DiagramFrame caption="if, for, while ve else dilbilgisinde tek bir deyim bekler. Süslü parantez yoksa yalnızca ilk deyim koşula bağlanır; girinti motor için anlamsızdır, ikinci satır her zaman çalışır (solda). Blok, birden çok deyimi tek bir deyim olarak paketler; böylece hepsi koşula bağlanır (sağda).">
    <svg viewBox="0 0 720 324" role="img" aria-labelledby="d7-title d7-desc">
      <title id="d7-title">Tek deyimlik gövde ve blok gövde</title>
      <desc id="d7-desc">Solda süslü parantezsiz bir if: altındaki iki satır aynı girintiyle yazılmış olsa da ağaçta yalnızca hosgeldin() if'in gövdesidir; menuyuGoster() if'in yanında ayrı bir deyimdir ve her zaman çalışır. Sağda bloklu if: if'in gövdesi bir bloktur, hosgeldin() ve menuyuGoster() bu bloğun içindedir ve ikisi de koşula bağlıdır.</desc>

      <text class="t-b" x="185" y="22">Süslü parantez yok</text>
      <rect class="n-plain" x="20" y="36" width="330" height="96" rx="6" />
      <text class="t-sm t-mono t-start" x="40" y="60">if (girisYapti)</text>
      <text class="t-sm t-mono t-start" x="60" y="84">hosgeldin()</text>
      <text class="t-sm t-mono t-start t-warn t-b" x="60" y="108">menuyuGoster()</text>

      <text class="t-xs t-muted" x="185" y="150">motorun gördüğü: iki ayrı deyim</text>
      <rect class="n" x="40" y="164" width="130" height="32" rx="6" />
      <text class="t-sm t-b" x="105" y="180">if deyimi</text>
      <rect class="n-warn" x="190" y="164" width="150" height="32" rx="6" />
      <text class="t-sm t-mono t-on-warn" x="265" y="180">menuyuGoster()</text>
      <text class="t-xs t-warn" x="265" y="212">if'e bağlı değil,</text>
      <text class="t-xs t-warn" x="265" y="226">her zaman çalışır</text>

      <path class="l" d="M105 196 V240" />
      <text class="t-xs t-muted t-start" x="112" y="218">gövde</text>
      <rect class="n" x="40" y="240" width="130" height="32" rx="6" />
      <text class="t-sm t-mono" x="105" y="256">hosgeldin()</text>

      <text class="t-b" x="545" y="22">Blok ile</text>
      <rect class="n-plain" x="390" y="36" width="310" height="96" rx="6" />
      <text class="t-sm t-mono t-start" x="410" y="56">if (girisYapti) {</text>
      <text class="t-sm t-mono t-start" x="430" y="76">hosgeldin()</text>
      <text class="t-sm t-mono t-start" x="430" y="96">menuyuGoster()</text>
      <text class="t-sm t-mono t-start" x="410" y="116">}</text>

      <text class="t-xs t-muted" x="545" y="150">motorun gördüğü: tek if deyimi</text>
      <rect class="n" x="480" y="164" width="130" height="32" rx="6" />
      <text class="t-sm t-b" x="545" y="180">if deyimi</text>
      <path class="l" d="M545 196 V214" />
      <text class="t-xs t-muted t-start" x="552" y="205">gövde</text>
      <rect class="n-accent" x="480" y="214" width="130" height="30" rx="6" />
      <text class="t-sm t-b t-on-accent" x="545" y="229">blok { }</text>
      <path class="l" d="M545 244 V256 H465 V266" />
      <path class="l" d="M545 256 H625 V266" />
      <rect class="n-tip" x="395" y="266" width="140" height="32" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="465" y="282">hosgeldin()</text>
      <rect class="n-tip" x="555" y="266" width="140" height="32" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="625" y="282">menuyuGoster()</text>
      <text class="t-xs t-tip" x="545" y="312">ikisi de koşula bağlı</text>
    </svg>
  </DiagramFrame>
</template>
