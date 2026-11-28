<template>
  <DiagramFrame caption="Bir eğitim adımı dört işten oluşur: ileri geçişte model tahmin üretir, kayıp bu tahminin ne kadar yanlış olduğunu tek bir sayıyla ölçer, geri geçiş her parametrenin gradyanını bulur ve güncelleme ağırlıkları biraz değiştirir. Alt satır, her işin bellekte ne bıraktığını gösterir.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="lmo1-title lmo1-desc">
      <title id="lmo1-title">Eğitim adımının dört aşaması</title>
      <desc id="lmo1-desc">Soldan sağa dört kutu: ileri geçiş, kayıp, geri geçiş ve güncelleme. Altlarında bellekte tutulanlar yazar: aktivasyonlar, kayıp, gradyanlar ve Adam durumları. Sağdan sola dönen bir ok, sonraki batch ile döngünün yeniden başladığını gösterir.</desc>
      <defs>
        <marker id="lmo1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmo1-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="30" width="152" height="80" rx="6" />
      <text class="t-b t-on-accent" x="96" y="52">1. İleri geçiş</text>
      <text class="t-xs t-on-accent" x="96" y="74">girdiden tahmin</text>
      <text class="t-xs t-on-accent" x="96" y="91">üretilir</text>
      <rect class="n-ghost" x="20" y="142" width="152" height="30" rx="6" />
      <text class="t-xs t-muted" x="96" y="157">aktivasyonlar</text>
      <path class="l l-thin l-dash" d="M96 110 V138" />
      <path class="l" d="M172 70 H192" marker-end="url(#lmo1-ah)" />
      <rect class="n" x="196" y="30" width="152" height="80" rx="6" />
      <text class="t-b" x="272" y="52">2. Kayıp</text>
      <text class="t-xs t-muted" x="272" y="74">tahmin ile cevap</text>
      <text class="t-xs t-muted" x="272" y="91">arasındaki fark</text>
      <rect class="n-ghost" x="196" y="142" width="152" height="30" rx="6" />
      <text class="t-xs t-muted" x="272" y="157">kayıp (tek sayı)</text>
      <path class="l l-thin l-dash" d="M272 110 V138" />
      <path class="l" d="M348 70 H368" marker-end="url(#lmo1-ah)" />
      <rect class="n-info" x="372" y="30" width="152" height="80" rx="6" />
      <text class="t-b t-on-info" x="448" y="52">3. Geri geçiş</text>
      <text class="t-xs t-on-info" x="448" y="74">her parametre için</text>
      <text class="t-xs t-on-info" x="448" y="91">gradyan bulunur</text>
      <rect class="n-ghost" x="372" y="142" width="152" height="30" rx="6" />
      <text class="t-xs t-muted" x="448" y="157">gradyanlar</text>
      <path class="l l-thin l-dash" d="M448 110 V138" />
      <path class="l" d="M524 70 H544" marker-end="url(#lmo1-ah)" />
      <rect class="n" x="548" y="30" width="152" height="80" rx="6" />
      <text class="t-b" x="624" y="52">4. Güncelleme</text>
      <text class="t-xs t-muted" x="624" y="74">optimize edici</text>
      <text class="t-xs t-muted" x="624" y="91">ağırlıklar değişir</text>
      <rect class="n-ghost" x="548" y="142" width="152" height="30" rx="6" />
      <text class="t-xs t-muted" x="624" y="157">Adam durumları</text>
      <path class="l l-thin l-dash" d="M624 110 V138" />

      <path class="l-accent" d="M700 70 H710 V198 H10 V70 H16" marker-end="url(#lmo1-ah-accent)" />
      <text class="t-sm t-accent" x="360" y="218">sonraki batch ile 1. adıma dönülür: bir eğitim adımı tamamlandı</text>
    </svg>
  </DiagramFrame>
</template>
