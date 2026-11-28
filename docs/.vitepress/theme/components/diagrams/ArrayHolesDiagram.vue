<template>
  <DiagramFrame caption="İki virgül arasına hiçbir şey yazılmazsa o indekste eleman oluşmaz: dizide bir boşluk (hole) kalır. Sondaki tek virgül ise yok sayılır ve uzunluğu artırmaz. Boşluk, değeri undefined olan bir elemanla aynı şey değildir; dizi yöntemlerinin bir kısmı boşluğu atlar, bir kısmı undefined gibi okur.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="e7-title e7-desc">
      <title id="e7-title">Dizi değişmezindeki boşluklar ve sondaki virgül</title>
      <desc id="e7-desc">Üstte const dizi = [1, , 3, ] kodu. Altında üç yuva: indeks 0'da 1, indeks 1'de boşluk, indeks 2'de 3; sondaki virgül eleman sayılmaz. Uzunluk 3, Object.keys sonucu '0' ve '2'. En altta altı kutu: 1 in dizi false; dizi[1] undefined; forEach boşluğu atlar; yayma boşluğu undefined yapar; JSON.stringify boşluğu null yazar; map boşluğu korur.</desc>

      <rect class="n-plain" x="210" y="16" width="300" height="44" rx="6" />
      <text class="t t-mono t-b" x="360" y="38">const dizi = [1, , 3, ]</text>

      <text class="t-sm t-b t-start" x="20" y="128">Yuvalar</text>

      <rect class="n" x="150" y="100" width="120" height="56" rx="6" />
      <text class="t-xs t-muted" x="210" y="114">indeks 0</text>
      <text class="t t-mono t-b" x="210" y="138">1</text>

      <rect class="n-ghost" x="290" y="100" width="120" height="56" rx="6" />
      <text class="t-xs t-muted" x="350" y="114">indeks 1</text>
      <text class="t-sm t-b t-warn" x="350" y="138">boşluk (hole)</text>

      <rect class="n" x="430" y="100" width="120" height="56" rx="6" />
      <text class="t-xs t-muted" x="490" y="114">indeks 2</text>
      <text class="t t-mono t-b" x="490" y="138">3</text>

      <text class="t-xs t-muted" x="630" y="120">sondaki virgül:</text>
      <text class="t-xs t-muted" x="630" y="136">eleman değil</text>

      <text class="t-sm" x="360" y="178">length: 3   ·   Object.keys(dizi): ['0', '2']</text>

      <rect class="n-plain" x="20" y="204" width="330" height="32" rx="6" />
      <text class="t-sm t-mono" x="185" y="220">1 in dizi → false</text>
      <rect class="n-plain" x="370" y="204" width="330" height="32" rx="6" />
      <text class="t-sm t-mono" x="535" y="220">[...dizi] → [1, undefined, 3]</text>

      <rect class="n-plain" x="20" y="244" width="330" height="32" rx="6" />
      <text class="t-sm t-mono" x="185" y="260">dizi[1] → undefined</text>
      <rect class="n-plain" x="370" y="244" width="330" height="32" rx="6" />
      <text class="t-sm t-mono" x="535" y="260">JSON.stringify(dizi) → '[1,null,3]'</text>

      <rect class="n-plain" x="20" y="284" width="330" height="32" rx="6" />
      <text class="t-sm t-mono" x="185" y="300">dizi.forEach(…) → boşluğu atlar</text>
      <rect class="n-plain" x="370" y="284" width="330" height="32" rx="6" />
      <text class="t-sm t-mono" x="535" y="300">dizi.map(…) → boşluğu korur</text>
    </svg>
  </DiagramFrame>
</template>
