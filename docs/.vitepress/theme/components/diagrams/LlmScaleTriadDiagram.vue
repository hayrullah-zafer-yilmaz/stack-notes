<template>
  <DiagramFrame caption="Model ölçeğinin üç boyutu. Parametre sayısı (N) modelin ne kadar büyük olduğunu, eğitim token'ı (D) ne kadar metin okuduğunu, hesap (C) ise eğitimde toplam kaç işlem yapıldığını söyler. Üçü birbirine bağlıdır: C ≈ 6 · N · D. Örnek değerler Chinchilla modelinindir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="lmd3-title lmd3-desc">
      <title id="lmd3-title">Parametre, veri ve hesap arasındaki ilişki</title>
      <desc id="lmd3-desc">Solda parametre sayısı N kutusu (Chinchilla: 70 milyar), ortada eğitim token'ı D kutusu (1,4 trilyon), sağda hesap C kutusu (yaklaşık 5,9 çarpı 10 üzeri 23 FLOP). N ile D çarpılıp 6 ile çarpılınca C elde edilir. Altta C ≈ 6 · N · D formülü yazar.</desc>
      <defs>
        <marker id="lmd3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="30" width="190" height="96" rx="6" />
      <text class="t-b" x="115" y="54">Parametre (N)</text>
      <text class="t-xs t-muted" x="115" y="78">modelin ayarlanan sayıları</text>
      <text class="t-sm t-mono" x="115" y="104">70 milyar</text>

      <text class="t-lg t-muted" x="235" y="78">×</text>

      <rect class="n" x="260" y="30" width="190" height="96" rx="6" />
      <text class="t-b" x="355" y="54">Eğitim token'ı (D)</text>
      <text class="t-xs t-muted" x="355" y="78">modelin okuduğu metin</text>
      <text class="t-sm t-mono" x="355" y="104">1,4 trilyon</text>

      <path class="l-accent" d="M450 78 H496" marker-end="url(#lmd3-ah)" />
      <text class="t-sm t-b t-accent" x="473" y="64">× 6</text>

      <rect class="n-accent" x="500" y="30" width="200" height="96" rx="6" />
      <text class="t-b t-on-accent" x="600" y="54">Hesap (C)</text>
      <text class="t-xs t-on-accent" x="600" y="78">eğitimdeki toplam işlem</text>
      <text class="t-sm t-mono t-on-accent" x="600" y="104">≈ 5,9 × 10²³ FLOP</text>

      <rect class="n-info" x="20" y="156" width="680" height="74" rx="6" />
      <text class="t-lg t-on-info" x="360" y="180">C ≈ 6 · N · D</text>
      <text class="t-xs t-on-info" x="360" y="208">her eğitim token'ı için her parametre başına yaklaşık 6 işlem: 2 ileri geçişte, 4 geri geçişte</text>
    </svg>
  </DiagramFrame>
</template>
