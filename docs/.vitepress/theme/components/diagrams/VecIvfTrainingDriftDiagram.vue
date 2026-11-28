<template>
  <DiagramFrame caption="IVF'nin yaşam döngüsü, bu sayfadaki Python deneyinin sayılarıyla. Merkezler bir eğitim örneğinden bir kez öğrenilir ve sonra sabit kalır. Sonradan gelen veri başka bir bölgede yoğunlaşırsa hepsi eski merkezlerden birine düşer: tek bir liste şişer ve o bölgeye gelen her sorgu bu dev listeyi tarar. Yeniden eğitim merkezleri yeni dağılıma göre yeniden yerleştirir. &quot;Tarama&quot;, sorgu başına hesaplanan uzaklık sayısıdır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vcg4-title vcg4-desc">
      <title id="vcg4-title">IVF: eğitim, veri kayması ve yeniden eğitim</title>
      <desc id="vcg4-desc">Üst sırada dört kutu: eğitim örneği, k-ortalamalar, 64 merkez, vektörlerin listelere atanması. Alt sırada dört kutu: köşede yoğunlaşan 4.000 yeni vektör, eski merkezlere atanma, uyarı renginde şişen liste ve artan tarama maliyeti, yeşil renkte yeniden eğitim sonrası dengelenen listeler.</desc>
      <defs>
        <marker id="vcg4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>
      <text class="t-sm t-b t-start" x="20" y="22">1. Kurulum</text>
      <rect class="n" x="20" y="36" width="150" height="76" rx="6" />
      <text class="t-xs t-b" x="95" y="56">Eğitim örneği</text>
      <text class="t-xs" x="95" y="74">4.000 vektörden</text>
      <text class="t-xs" x="95" y="92">rastgele 2.000</text>
      <rect class="n" x="200" y="36" width="150" height="76" rx="6" />
      <text class="t-xs t-b" x="275" y="56">k-ortalamalar</text>
      <text class="t-xs" x="275" y="74">10 tur</text>
      <text class="t-xs" x="275" y="92">1,28 milyon uzaklık</text>
      <rect class="n-accent" x="380" y="36" width="150" height="76" rx="6" />
      <text class="t-xs t-b t-on-accent" x="455" y="65">64 merkez</text>
      <text class="t-xs t-on-accent" x="455" y="83">artık sabit</text>
      <rect class="n" x="560" y="36" width="150" height="76" rx="6" />
      <text class="t-xs t-b" x="635" y="56">Listeler</text>
      <text class="t-xs" x="635" y="74">her vektör en yakın</text>
      <text class="t-xs" x="635" y="92">merkezin listesine</text>
      <text class="t-sm t-b t-start" x="20" y="150">2. Yeni veri, yeniden eğitim yok</text>
      <rect class="n" x="20" y="164" width="150" height="96" rx="6" />
      <text class="t-xs t-b" x="95" y="194">4.000 yeni vektör</text>
      <text class="t-xs" x="95" y="212">hepsi uzayın</text>
      <text class="t-xs" x="95" y="230">küçük bir köşesinde</text>
      <rect class="n" x="200" y="164" width="150" height="96" rx="6" />
      <text class="t-xs t-b" x="275" y="194">Eski merkezlere</text>
      <text class="t-xs" x="275" y="212">atanır</text>
      <text class="t-xs" x="275" y="230">(merkezler değişmez)</text>
      <rect class="n-warn" x="380" y="164" width="150" height="96" rx="6" />
      <text class="t-xs t-b t-on-warn" x="455" y="185">Tek liste şişer</text>
      <text class="t-xs t-on-warn" x="455" y="203">en büyük liste:</text>
      <text class="t-xs t-on-warn" x="455" y="221">86 → 4.070</text>
      <text class="t-xs t-on-warn" x="455" y="239">tarama: 319 → 4.337</text>
      <rect class="n-tip" x="560" y="164" width="150" height="96" rx="6" />
      <text class="t-xs t-b t-on-tip" x="635" y="185">Yeniden eğitim</text>
      <text class="t-xs t-on-tip" x="635" y="203">en büyük liste: 216</text>
      <text class="t-xs t-on-tip" x="635" y="221">tarama: 719</text>
      <text class="t-xs t-on-tip" x="635" y="239">duyarlılık: 0,992</text>
      <path class="l" d="M172 74 H196" marker-end="url(#vcg4-ah)" />
      <path class="l" d="M352 74 H376" marker-end="url(#vcg4-ah)" />
      <path class="l" d="M532 74 H556" marker-end="url(#vcg4-ah)" />
      <path class="l" d="M172 212 H196" marker-end="url(#vcg4-ah)" />
      <path class="l" d="M352 212 H376" marker-end="url(#vcg4-ah)" />
      <path class="l" d="M532 212 H556" marker-end="url(#vcg4-ah)" />
    </svg>
  </DiagramFrame>
</template>
