<template>
  <DiagramFrame caption="Köşeli parantez negatif sayıyı sondan saymaz: dizi[-1], '-1' adlı sıradan bir özelliği arar ve bulamayınca undefined verir. Sondan saymak için ES2022'de gelen at() yöntemi kullanılır; at() negatif indekse dizinin uzunluğunu ekleyerek gerçek indeksi bulur.">
    <svg viewBox="0 0 720 244" role="img" aria-labelledby="e8-title e8-desc">
      <title id="e8-title">dizi[-1] ile dizi.at(-1) farkı</title>
      <desc id="e8-desc">Üç elemanlı dizi: 'a', 'b', 'c'. Üstlerinde dizi[0], dizi[1], dizi[2]; altlarında at(-3), at(-2), at(-1) yazar. Sağda kırmızı kutu: dizi[-1] yazıldığında '-1' adlı özellik aranır, böyle bir indeks yoktur, sonuç undefined. Altta yeşil kutu: dizi.at(-1) indeksi 3 eksi 1 eşittir 2 olarak hesaplar ve 'c' döndürür.</desc>

      <text class="t-sm t-mono t-b t-start" x="20" y="24">const dizi = ['a', 'b', 'c']</text>

      <text class="t-xs t-mono t-muted" x="165" y="52">dizi[0]</text>
      <text class="t-xs t-mono t-muted" x="265" y="52">dizi[1]</text>
      <text class="t-xs t-mono t-muted" x="365" y="52">dizi[2]</text>

      <rect class="n" x="120" y="64" width="90" height="48" rx="6" />
      <text class="t t-mono t-b" x="165" y="88">'a'</text>
      <rect class="n" x="220" y="64" width="90" height="48" rx="6" />
      <text class="t t-mono t-b" x="265" y="88">'b'</text>
      <rect class="n-accent" x="320" y="64" width="90" height="48" rx="6" />
      <text class="t t-mono t-b t-on-accent" x="365" y="88">'c'</text>

      <text class="t-xs t-mono t-accent" x="165" y="128">at(-3)</text>
      <text class="t-xs t-mono t-accent" x="265" y="128">at(-2)</text>
      <text class="t-xs t-mono t-accent" x="365" y="128">at(-1)</text>

      <rect class="n-danger" x="460" y="44" width="240" height="96" rx="6" />
      <text class="t-sm t-mono t-b t-on-danger" x="580" y="64">dizi[-1]</text>
      <text class="t-xs t-on-danger" x="580" y="86">'-1' adlı bir özellik aranır</text>
      <text class="t-xs t-on-danger" x="580" y="104">dizide böyle bir indeks yok</text>
      <text class="t-sm t-mono t-on-danger" x="580" y="124">→ undefined</text>

      <rect class="n-tip" x="20" y="156" width="680" height="72" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="360" y="178">dizi.at(-1) → indeks = length + (-1) = 3 − 1 = 2 → 'c'</text>
      <text class="t-xs t-on-tip" x="360" y="204">at() negatif sayıyı sondan sayar; dizi[-1] ise sıradan bir özellik adıdır.</text>
    </svg>
  </DiagramFrame>
</template>
