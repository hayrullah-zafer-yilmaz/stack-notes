<template>
  <DiagramFrame caption="Düşünce ağacının dört bileşeni. Önce adımın ne olduğuna karar verilir. Sonra bir döngü işler: model sınırdaki her durumdan aday adımlar üretir, model ya da kod adayları puanlar, arama algoritması en iyilerini tutup bir sonraki katmana geçer ya da geri döner. Üretici ve değerlendirici, klasik aramadaki yeni durumları üreten adımın ve sezgisel fonksiyonun yerini alır.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="ped6-title ped6-desc">
      <title id="ped6-title">Düşünce ağacının dört bileşeni</title>
      <desc id="ped6-desc">Dört kutu. Sol üstte düşünce ayrıştırma: adım ne kadar büyük, 24 oyununda bir işlem satırı. Sağ üstte düşünce üretici: her durumdan k aday, öneri prompt'u. Sağ altta durum değerlendirici: her adayı puanla, kesin, belki ya da imkansız. Sol altta arama algoritması: en iyi b durumu tut, gerekirse geri dön. Üretici, değerlendirici ve arama bir döngü oluşturur.</desc>
      <defs>
        <marker id="ped6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="20" width="300" height="84" rx="6" />
      <text class="t-sm t-b" x="170" y="42">1. Düşünce ayrıştırma</text>
      <text class="t-xs" x="170" y="64">Bir adım ne kadar büyük olmalı?</text>
      <text class="t-xs t-muted" x="170" y="84">24 oyununda: bir işlem satırı</text>

      <rect class="n-accent" x="400" y="20" width="300" height="84" rx="6" />
      <text class="t-sm t-b t-on-accent" x="550" y="42">2. Düşünce üretici (model)</text>
      <text class="t-xs t-on-accent" x="550" y="64">Her durumdan k aday adım üret</text>
      <text class="t-xs t-on-accent" x="550" y="84">öneri prompt'u</text>

      <rect class="n-info" x="400" y="176" width="300" height="84" rx="6" />
      <text class="t-sm t-b t-on-info" x="550" y="198">3. Durum değerlendirici (model ya da kod)</text>
      <text class="t-xs t-on-info" x="550" y="220">Her adayı puanla</text>
      <text class="t-xs t-on-info" x="550" y="240">kesin / belki / imkansız</text>

      <rect class="n-tip" x="20" y="176" width="300" height="84" rx="6" />
      <text class="t-sm t-b t-on-tip" x="170" y="198">4. Arama algoritması</text>
      <text class="t-xs t-on-tip" x="170" y="220">En iyi b durumu tut, gerekirse geri dön</text>
      <text class="t-xs t-on-tip" x="170" y="240">genişlik ya da derinlik öncelikli</text>

      <path class="l" d="M320 62 H396" marker-end="url(#ped6-ah)" />
      <path class="l-accent" d="M550 104 V172" marker-end="url(#ped6-ah)" />
      <text class="t-xs t-muted t-start" x="560" y="140">adaylar</text>
      <path class="l-accent" d="M400 218 H324" marker-end="url(#ped6-ah)" />
      <text class="t-xs t-muted" x="362" y="208">puanlar</text>
      <path class="l-accent" d="M240 176 C240 140 420 140 470 108" marker-end="url(#ped6-ah)" />
      <text class="t-xs t-muted" x="320" y="124">sınırdaki durumları aç</text>
    </svg>
  </DiagramFrame>
</template>
