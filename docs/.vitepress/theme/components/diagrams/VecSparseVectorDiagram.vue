<template>
  <DiagramFrame caption="Yoğun ve seyrek gösterim yan yana. Yoğun vektörde boyutların anlamı yoktur ve hemen hepsi sıfırdan farklıdır. Seyrek vektörde her boyut sözlükteki bir terime karşılık gelir; 30.522 boyutun yalnızca birkaçı doludur. Bu yüzden seyrek vektör, yalnızca sıfır olmayan terimler ve ağırlıkları olarak saklanır ve ters indekse doğrudan yazılabilir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="vcf3-title vcf3-desc">
      <title id="vcf3-title">Yoğun vektör ile seyrek vektör</title>
      <desc id="vcf3-desc">Üstte yoğun bir vektörün on iki hücresi var, hepsinde sıfırdan farklı küçük sayılar yazıyor. Altta seyrek bir vektörün on iki hücresi var; yalnızca kargo, sipariş, tutar ve ücret sütunlarında sayı, diğerlerinde sıfır yazıyor. En altta seyrek vektörün sözlük biçimindeki saklanışı gösteriliyor.</desc>

      <text class="t-sm t-b t-start" x="20" y="24">Yoğun vektör</text>
      <text class="t-xs t-muted t-start" x="120" y="24">örneğin 768 boyut; her boyut dolu, tek başına anlamı yok</text>
      <rect class="n-info" x="20" y="40" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-on-info" x="45" y="57">0,12</text>
      <rect class="n-info" x="72" y="40" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-on-info" x="97" y="57">−0,40</text>
      <rect class="n-info" x="124" y="40" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-on-info" x="149" y="57">0,03</text>
      <rect class="n-info" x="176" y="40" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-on-info" x="201" y="57">0,27</text>
      <rect class="n-info" x="228" y="40" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-on-info" x="253" y="57">−0,08</text>
      <rect class="n-info" x="280" y="40" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-on-info" x="305" y="57">0,19</text>
      <rect class="n-info" x="332" y="40" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-on-info" x="357" y="57">−0,31</text>
      <rect class="n-info" x="384" y="40" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-on-info" x="409" y="57">0,05</text>
      <text class="t-lg t-muted" x="466" y="57">…</text>
      <rect class="n-info" x="498" y="40" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-on-info" x="523" y="57">0,22</text>
      <rect class="n-info" x="550" y="40" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-on-info" x="575" y="57">−0,14</text>
      <rect class="n-info" x="602" y="40" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-on-info" x="627" y="57">0,09</text>

      <text class="t-sm t-b t-start" x="20" y="112">Seyrek vektör</text>
      <text class="t-xs t-muted t-start" x="124" y="112">30.522 boyut = sözlükteki her terim; çoğu 0</text>
      <text class="t-xs t-mono t-muted" x="45" y="134">ad</text>
      <text class="t-xs t-mono t-muted" x="97" y="134">ağaç</text>
      <text class="t-xs t-mono t-muted" x="149" y="134">bal</text>
      <text class="t-xs t-mono" x="201" y="134">kargo</text>
      <text class="t-xs t-mono t-muted" x="253" y="134">kedi</text>
      <text class="t-xs t-mono" x="305" y="134">sipariş</text>
      <text class="t-xs t-mono t-muted" x="357" y="134">şifre</text>
      <text class="t-xs t-mono" x="409" y="134">tutar</text>
      <text class="t-xs t-mono" x="523" y="134">ücret</text>
      <text class="t-xs t-mono t-muted" x="575" y="134">yol</text>
      <text class="t-xs t-mono t-muted" x="627" y="134">zil</text>
      <rect class="n" x="20" y="146" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-muted" x="45" y="163">0</text>
      <rect class="n" x="72" y="146" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-muted" x="97" y="163">0</text>
      <rect class="n" x="124" y="146" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-muted" x="149" y="163">0</text>
      <rect class="n-accent" x="176" y="146" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-b t-on-accent" x="201" y="163">0,9</text>
      <rect class="n" x="228" y="146" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-muted" x="253" y="163">0</text>
      <rect class="n-accent" x="280" y="146" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-b t-on-accent" x="305" y="163">0,5</text>
      <rect class="n" x="332" y="146" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-muted" x="357" y="163">0</text>
      <rect class="n-accent" x="384" y="146" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-b t-on-accent" x="409" y="163">1,1</text>
      <text class="t-lg t-muted" x="466" y="163">…</text>
      <rect class="n-accent" x="498" y="146" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-b t-on-accent" x="523" y="163">1,4</text>
      <rect class="n" x="550" y="146" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-muted" x="575" y="163">0</text>
      <rect class="n" x="602" y="146" width="50" height="34" rx="3" />
      <text class="t-xs t-mono t-muted" x="627" y="163">0</text>

      <text class="t-sm t-b t-start" x="20" y="214">Saklanan biçim</text>
      <rect class="n-strong" x="140" y="198" width="460" height="34" rx="4" />
      <text class="t-sm t-mono" x="370" y="215">{"kargo": 0.9, "sipariş": 0.5, "tutar": 1.1, "ücret": 1.4}</text>
      <text class="t-xs t-muted t-start" x="140" y="252">yalnızca sıfır olmayan 4 terim, 30.522 sayı yerine</text>
    </svg>
  </DiagramFrame>
</template>
