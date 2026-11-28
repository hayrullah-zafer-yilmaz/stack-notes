<template>
  <DiagramFrame caption="Prompt tabanlı öğrenmenin üç adımı. Girdi bir şablona yerleştirilir ve içinde boşluk bulunan bir prompt'a dönüşür. Dil modeli boşluğa gelebilecek kelimelere olasılık verir. Sözelleştirici bu kelimeleri sınıflara eşler ve en yüksek toplamı alan sınıf cevap olur. Olasılıklar örnek amaçlıdır.">
    <svg viewBox="0 0 720 390" role="img" aria-labelledby="lme7-title lme7-desc">
      <title id="lme7-title">Şablon, boşluk doldurma ve sözelleştirici</title>
      <desc id="lme7-desc">Yukarıdan aşağı beş kutu. Girdi x bir ürün yorumudur. Şablon uygulanınca yorumun sonuna "Genel olarak bu ürün [Z]." eklenir. Dil modeli boşluk için kelime olasılıkları verir: kötü 0,26, pahalı 0,15, berbat 0,14, iyi 0,12. Sözelleştirici kötü ve berbat kelimelerini Olumsuz'a, iyi ve harika kelimelerini Olumlu'ya eşler. Sonuç Olumsuz, 0,702. Sağdaki notlar adımları adlandırır.</desc>
      <defs>
        <marker id="lme7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="20" width="440" height="44" rx="6" />
      <text class="t-sm t-start" x="36" y="42">x: Kulaklığın sol tarafı iki günde sustu.</text>

      <rect class="n-info" x="20" y="88" width="440" height="58" rx="6" />
      <text class="t-sm t-start t-on-info" x="36" y="108">x′: Kulaklığın sol tarafı iki günde sustu.</text>
      <text class="t-sm t-start t-b t-on-info" x="36" y="128">Genel olarak bu ürün [Z].</text>

      <rect class="n-accent" x="20" y="170" width="440" height="58" rx="6" />
      <text class="t-sm t-start t-b t-on-accent" x="36" y="190">Dil modeli [Z] için olasılık verir</text>
      <text class="t-sm t-start t-mono t-on-accent" x="36" y="210">kötü 0,26 · pahalı 0,15 · berbat 0,14 · iyi 0,12 …</text>

      <rect class="n" x="20" y="252" width="440" height="58" rx="6" />
      <text class="t-sm t-start t-b" x="36" y="272">Sözelleştirici</text>
      <text class="t-sm t-start" x="36" y="292">kötü, berbat → Olumsuz · iyi, harika → Olumlu</text>

      <rect class="n-tip" x="20" y="334" width="440" height="44" rx="6" />
      <text class="t-b t-on-tip" x="240" y="356">y = Olumsuz (0,702)</text>

      <path class="l" d="M240 64 V84" marker-end="url(#lme7-ah)" />
      <path class="l" d="M240 146 V166" marker-end="url(#lme7-ah)" />
      <path class="l" d="M240 228 V248" marker-end="url(#lme7-ah)" />
      <path class="l" d="M240 310 V330" marker-end="url(#lme7-ah)" />

      <path class="l-thin l l-dash" d="M470 117 H490" />
      <text class="t-sm t-b t-start" x="498" y="108">1. Şablon ekleme</text>
      <text class="t-xs t-muted t-start" x="498" y="126">girdiyi boşluklu metne çevirir</text>

      <path class="l-thin l l-dash" d="M470 199 H490" />
      <text class="t-sm t-b t-start" x="498" y="190">2. Cevap arama</text>
      <text class="t-xs t-muted t-start" x="498" y="208">model boşluğu doldurur</text>

      <path class="l-thin l l-dash" d="M470 281 H490" />
      <text class="t-sm t-b t-start" x="498" y="272">3. Cevap eşleme</text>
      <text class="t-xs t-muted t-start" x="498" y="290">kelimeyi sınıfa çevirir</text>
    </svg>
  </DiagramFrame>
</template>
