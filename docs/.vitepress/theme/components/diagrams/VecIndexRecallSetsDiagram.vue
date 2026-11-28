<template>
  <DiagramFrame caption="Duyarlılık@k'nın hesabı. Kesin arama gerçek ilk beş komşuyu verir; indeks de kendi ilk beşini döndürür. İki listede ortak olan kimlikler sayılır ve k'ya bölünür: 3 / 5 = 0,6. Sıra önemli değildir; 1 numaralı vektörün ikinci sırada bulunması yeterlidir. Alttaki üç kutu, aynı sözcüğün üç farklı anlamını ayırır.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="vcg11-title vcg11-desc">
      <title id="vcg11-title">duyarlılık@k: gerçek komşular ile bulunan komşuların kesişimi</title>
      <desc id="vcg11-desc">Üst sırada gerçek ilk beş kimlik: 3, 7, 1, 9, 4. Alt sırada indeksin döndürdüğü kimlikler: 3, 1, 8, 9, 2. Ortak olan 3, 1 ve 9 çizgilerle eşleştirilmiş. Sağda 3 bölü 5 eşittir 0,6 yazar. Altta üç kutu: ANN duyarlılığı, bilgi getirme duyarlılığı ve PQ makalesindeki recall@R.</desc>
      <text class="t-sm t-b t-start" x="20" y="44">Gerçek ilk 5</text>
      <text class="t-xs t-muted t-start" x="20" y="62">kesin arama</text>
      <text class="t-sm t-b t-start" x="20" y="134">İndeksin ilk 5'i</text>
      <text class="t-xs t-muted t-start" x="20" y="152">yaklaşık arama</text>
      <path class="l-tip" d="M236 72 L236 118" />
      <path class="l-tip" d="M364 72 L300 118" />
      <path class="l-tip" d="M428 72 L428 118" />
      <rect class="n-tip" x="210" y="34" width="52" height="38" rx="6" />
      <text class="t-lg t-mono t-on-tip" x="236" y="53">3</text>
      <rect class="n-warn" x="274" y="34" width="52" height="38" rx="6" />
      <text class="t-lg t-mono t-on-warn" x="300" y="53">7</text>
      <rect class="n-tip" x="338" y="34" width="52" height="38" rx="6" />
      <text class="t-lg t-mono t-on-tip" x="364" y="53">1</text>
      <rect class="n-tip" x="402" y="34" width="52" height="38" rx="6" />
      <text class="t-lg t-mono t-on-tip" x="428" y="53">9</text>
      <rect class="n-warn" x="466" y="34" width="52" height="38" rx="6" />
      <text class="t-lg t-mono t-on-warn" x="492" y="53">4</text>
      <rect class="n-tip" x="210" y="118" width="52" height="38" rx="6" />
      <text class="t-lg t-mono t-on-tip" x="236" y="137">3</text>
      <rect class="n-tip" x="274" y="118" width="52" height="38" rx="6" />
      <text class="t-lg t-mono t-on-tip" x="300" y="137">1</text>
      <rect class="n-plain" x="338" y="118" width="52" height="38" rx="6" />
      <text class="t-lg t-mono" x="364" y="137">8</text>
      <rect class="n-tip" x="402" y="118" width="52" height="38" rx="6" />
      <text class="t-lg t-mono t-on-tip" x="428" y="137">9</text>
      <rect class="n-plain" x="466" y="118" width="52" height="38" rx="6" />
      <text class="t-lg t-mono" x="492" y="137">2</text>
      <rect class="n-accent" x="548" y="64" width="152" height="62" rx="8" />
      <text class="t-sm t-on-accent" x="624" y="84">duyarlılık@5</text>
      <text class="t-lg t-on-accent" x="624" y="108">3 / 5 = 0,6</text>
      <rect class="n-info" x="20" y="188" width="220" height="120" rx="6" />
      <text class="t-sm t-b t-on-info" x="130" y="212">ANN duyarlılığı (bu sayfa)</text>
      <text class="t-xs t-on-info" x="130" y="240">Gerçek k komşunun kaçı</text>
      <text class="t-xs t-on-info" x="130" y="258">indeksin ilk k'sında?</text>
      <text class="t-xs t-b t-on-info" x="130" y="288">Ölçü: kesin arama</text>
      <rect class="n" x="250" y="188" width="220" height="120" rx="6" />
      <text class="t-sm t-b" x="360" y="212">Bilgi getirme duyarlılığı</text>
      <text class="t-xs" x="360" y="240">İlgili belgelerin kaçı</text>
      <text class="t-xs" x="360" y="258">sonuçlarda?</text>
      <text class="t-xs t-b" x="360" y="288">Ölçü: insan yargısı</text>
      <rect class="n" x="480" y="188" width="220" height="120" rx="6" />
      <text class="t-sm t-b" x="590" y="212">recall@R (Jégou 2011)</text>
      <text class="t-xs" x="590" y="240">Gerçek en yakın komşu</text>
      <text class="t-xs" x="590" y="258">ilk R sonuçta mı?</text>
      <text class="t-xs t-b" x="590" y="288">Ölçü: sorguların oranı</text>
    </svg>
  </DiagramFrame>
</template>
