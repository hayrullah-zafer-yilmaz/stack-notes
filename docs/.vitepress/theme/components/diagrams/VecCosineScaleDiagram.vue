<template>
  <DiagramFrame caption="Kosinüs benzerliği −1 ile 1 arasında bir sayıdır. Kosinüs uzaklığı bu sayıyı 1'den çıkarır ve 0 ile 2 arasında, ters yönde ilerler. Sayım ya da TF-IDF gibi hiç negatif sayı içermeyen vektörlerde kosinüs 0'ın altına inemez; bu vektörler yalnızca vurgulanan sağ yarıyı kullanır.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="vcc4-title vcc4-desc">
      <title id="vcc4-title">Kosinüs benzerliğinin ve kosinüs uzaklığının aralığı</title>
      <desc id="vcc4-desc">Üstte −1'den 1'e giden bir sayı doğrusu: −1 zıt yön, 0 dik, 1 aynı yön. 0 ile 1 arası "negatif sayı içermeyen vektörler" olarak vurgulanmış. Altta aynı noktalara karşılık gelen kosinüs uzaklığı doğrusu: 2, 1 ve 0.</desc>

      <rect class="n-tip" x="360" y="40" width="280" height="38" rx="6" />
      <text class="t-xs t-on-tip" x="500" y="59">negatif sayı içermeyen vektörler: 0 ile 1 arası</text>

      <text class="t-sm t-b t-start" x="20" y="110">kosinüs</text>
      <path class="l-axis" d="M100 110 H640" />
      <path class="l" d="M100 102 V118 M235 104 V116 M370 102 V118 M505 104 V116 M640 102 V118" />
      <circle class="dot" cx="100" cy="110" r="6" />
      <circle class="dot" cx="370" cy="110" r="6" />
      <circle class="dot-accent" cx="640" cy="110" r="6" />
      <text class="t-sm t-mono" x="100" y="134">−1</text>
      <text class="t-sm t-mono" x="235" y="134">−0,5</text>
      <text class="t-sm t-mono" x="370" y="134">0</text>
      <text class="t-sm t-mono" x="505" y="134">0,5</text>
      <text class="t-sm t-mono" x="640" y="134">1</text>
      <text class="t-xs t-muted" x="100" y="154">zıt yön</text>
      <text class="t-xs t-muted" x="370" y="154">dik, ilgisiz</text>
      <text class="t-xs t-muted" x="640" y="154">aynı yön</text>

      <text class="t-sm t-b t-start" x="20" y="196">uzaklık</text>
      <path class="l-axis" d="M100 196 H640" />
      <path class="l" d="M100 188 V204 M370 188 V204 M640 188 V204" />
      <text class="t-sm t-mono" x="100" y="218">2</text>
      <text class="t-sm t-mono" x="370" y="218">1</text>
      <text class="t-sm t-mono" x="640" y="218">0</text>
      <text class="t-xs t-muted t-start" x="400" y="178">1 − kosinüs</text>
    </svg>
  </DiagramFrame>
</template>
