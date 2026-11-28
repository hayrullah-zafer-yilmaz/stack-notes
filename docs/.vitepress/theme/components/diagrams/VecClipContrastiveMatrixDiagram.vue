<template>
  <DiagramFrame caption="Karşıtlık öğrenmesinde bir gruptaki her görüntü, gruptaki her metinle karşılaştırılır. Doğru çiftler köşegendedir. Eğitim köşegendeki benzerlikleri yükseltmeye, geri kalanları düşürmeye çalışır. Her satır bir sınıflandırma sorusudur: bu görüntünün metni hangisi? Her sütun da tersini sorar.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcb6-title vcb6-desc">
      <title id="vcb6-title">Bir gruptaki görüntü-metin benzerlik tablosu</title>
      <desc id="vcb6-desc">Dört satır ve dört sütunlu bir tablo. Satırlar kedi, araba, deniz ve dağ fotoğraflarıdır; sütunlar bir kedi, bir araba, bir deniz, bir dağ metinleridir. Köşegendeki dört hücre vurgulanmıştır ve 0,87 ile 0,91 arası değerler taşır. Diğer hücreler 0,06 ile 0,31 arasıdır. Sağda iki not: köşegen pozitif çiftlerdir ve yaklaştırılır, diğer hücreler negatif çiftlerdir ve uzaklaştırılır.</desc>

      <text class="t-sm t-b" x="374" y="32">metin vektörleri</text>
      <text class="t-sm t-b t-end" x="222" y="62">görüntü vektörleri</text>
      <text class="t-xs t-end" x="222" y="116">kedi fotoğrafı</text>
      <text class="t-xs" x="266" y="84">bir kedi</text>
      <text class="t-xs t-end" x="222" y="156">araba fotoğrafı</text>
      <text class="t-xs" x="338" y="84">bir araba</text>
      <text class="t-xs t-end" x="222" y="196">deniz fotoğrafı</text>
      <text class="t-xs" x="410" y="84">bir deniz</text>
      <text class="t-xs t-end" x="222" y="236">dağ fotoğrafı</text>
      <text class="t-xs" x="482" y="84">bir dağ</text>
      <rect class="n-accent" x="230" y="96" width="72" height="40" />
      <rect class="n" x="302" y="96" width="72" height="40" />
      <rect class="n" x="374" y="96" width="72" height="40" />
      <rect class="n" x="446" y="96" width="72" height="40" />
      <rect class="n" x="230" y="136" width="72" height="40" />
      <rect class="n-accent" x="302" y="136" width="72" height="40" />
      <rect class="n" x="374" y="136" width="72" height="40" />
      <rect class="n" x="446" y="136" width="72" height="40" />
      <rect class="n" x="230" y="176" width="72" height="40" />
      <rect class="n" x="302" y="176" width="72" height="40" />
      <rect class="n-accent" x="374" y="176" width="72" height="40" />
      <rect class="n" x="446" y="176" width="72" height="40" />
      <rect class="n" x="230" y="216" width="72" height="40" />
      <rect class="n" x="302" y="216" width="72" height="40" />
      <rect class="n" x="374" y="216" width="72" height="40" />
      <rect class="n-accent" x="446" y="216" width="72" height="40" />
      <text class="t-sm t-mono t-b t-on-accent" x="266" y="116">0.91</text>
      <text class="t-sm t-mono t-muted" x="338" y="116">0.12</text>
      <text class="t-sm t-mono t-muted" x="410" y="116">0.08</text>
      <text class="t-sm t-mono t-muted" x="482" y="116">0.10</text>
      <text class="t-sm t-mono t-muted" x="266" y="156">0.15</text>
      <text class="t-sm t-mono t-b t-on-accent" x="338" y="156">0.88</text>
      <text class="t-sm t-mono t-muted" x="410" y="156">0.11</text>
      <text class="t-sm t-mono t-muted" x="482" y="156">0.09</text>
      <text class="t-sm t-mono t-muted" x="266" y="196">0.07</text>
      <text class="t-sm t-mono t-muted" x="338" y="196">0.10</text>
      <text class="t-sm t-mono t-b t-on-accent" x="410" y="196">0.90</text>
      <text class="t-sm t-mono t-muted" x="482" y="196">0.31</text>
      <text class="t-sm t-mono t-muted" x="266" y="236">0.09</text>
      <text class="t-sm t-mono t-muted" x="338" y="236">0.06</text>
      <text class="t-sm t-mono t-muted" x="410" y="236">0.28</text>
      <text class="t-sm t-mono t-b t-on-accent" x="482" y="236">0.87</text>

      <rect class="n-accent" x="548" y="96" width="156" height="72" rx="6" />
      <text class="t-sm t-b t-on-accent" x="626" y="116">köşegen</text>
      <text class="t-xs t-on-accent" x="626" y="136">doğru çiftler</text>
      <text class="t-xs t-on-accent" x="626" y="152">yaklaştırılır</text>
      <rect class="n" x="548" y="184" width="156" height="72" rx="6" />
      <text class="t-sm t-b" x="626" y="204">diğer hücreler</text>
      <text class="t-xs t-muted" x="626" y="224">gruptaki yanlış çiftler</text>
      <text class="t-xs t-muted" x="626" y="240">uzaklaştırılır</text>

      <text class="t-xs t-muted" x="374" y="280">satır: görüntü için doğru metni bul · sütun: metin için doğru görüntüyü bul</text>
    </svg>
  </DiagramFrame>
</template>
