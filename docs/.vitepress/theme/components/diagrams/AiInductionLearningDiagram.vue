<template>
  <DiagramFrame caption="Piknik örneğinde tümevarım: öğrenme algoritması dört eğitim örneğinin ortak noktasını bir hipoteze çevirir. Hipotez hiç görülmemiş günler için tahmin yapar. Fırtınalı gün bir karşı örnektir: tahmin yanlış çıkar ve hipotezin bu örnekle yeniden öğrenilmesi gerekir.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="yzd7-title yzd7-desc">
      <title id="yzd7-title">Örneklerden hipoteze, hipotezden tahmine</title>
      <desc id="yzd7-desc">Soldan sağa: dört eğitim örneği, öğrenme algoritması ve hava = güneşli, sıcaklık = ?, rüzgar = ? hipotezi. Hipotezden aşağıya iki ok iner: yeni bir gün için doğru bir tahmin ve fırtınalı bir gün için yanlış bir tahmin. Kırmızı kesikli bir ok, karşı örneği eğitim örneklerine geri taşır.</desc>
      <defs>
        <marker id="yzd7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzd7-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="15" y="20" width="210" height="150" rx="6" />
      <text class="t-b" x="120" y="40">Eğitim örnekleri</text>
      <text class="t-xs" x="120" y="68">güneşli · ılık · hafif → ✓</text>
      <text class="t-xs" x="120" y="92">güneşli · ılık · sert → ✓</text>
      <text class="t-xs" x="120" y="116">yağmurlu · soğuk · sert → ✗</text>
      <text class="t-xs" x="120" y="140">güneşli · soğuk · sert → ✓</text>

      <path class="l" d="M225 95 H251" marker-end="url(#yzd7-ah)" />

      <rect class="n-strong" x="255" y="20" width="210" height="150" rx="6" />
      <text class="t-b" x="360" y="40">Öğrenme algoritması</text>
      <text class="t-xs" x="360" y="68">ortak değeri koru</text>
      <text class="t-xs" x="360" y="88">farklı değere ? yaz</text>
      <text class="t-xs t-muted" x="360" y="120">tümevarımsal yanlılık:</text>
      <text class="t-xs t-muted" x="360" y="140">en sade genelleme</text>

      <path class="l" d="M465 95 H491" marker-end="url(#yzd7-ah)" />

      <rect class="n-accent" x="495" y="20" width="210" height="150" rx="6" />
      <text class="t-b t-on-accent" x="600" y="40">Hipotez</text>
      <text class="t-sm t-mono t-on-accent" x="600" y="70">hava = güneşli</text>
      <text class="t-sm t-mono t-on-accent" x="600" y="92">sıcaklık = ?</text>
      <text class="t-sm t-mono t-on-accent" x="600" y="114">rüzgar = ?</text>
      <text class="t-xs t-on-accent" x="600" y="144">→ piknik için iyi gün</text>

      <path class="l" d="M560 170 V192 H360 V211" marker-end="url(#yzd7-ah)" />
      <path class="l" d="M640 170 V211" marker-end="url(#yzd7-ah)" />

      <rect class="n-info" x="255" y="215" width="210" height="70" rx="6" />
      <text class="t-xs t-on-info" x="360" y="232">yeni gün</text>
      <text class="t-sm t-on-info" x="360" y="251">güneşli · soğuk · hafif</text>
      <text class="t-xs t-on-info" x="360" y="271">tahmin ✓ iyi gün</text>

      <rect class="n-danger" x="495" y="215" width="210" height="70" rx="6" />
      <text class="t-xs t-on-danger" x="600" y="232">karşı örnek</text>
      <text class="t-sm t-on-danger" x="600" y="251">güneşli · ılık · fırtına</text>
      <text class="t-xs t-on-danger" x="600" y="271">tahmin ✓, gerçek ✗</text>

      <path class="l-danger l-dash" d="M600 285 V305 H120 V174" marker-end="url(#yzd7-ah-danger)" />
      <text class="t-xs t-danger" x="360" y="318">karşı örneği eğitim verisine ekle, kuralı düzelt</text>
    </svg>
  </DiagramFrame>
</template>
