<template>
  <DiagramFrame caption="Dar bir model, eğitim verisinin kapsadığı bölgede genellikle iyi çalışır. Gerçek dünyada ise bu bölgenin dışına düşen girdiler de gelir: başka bir cihazla çekilmiş görüntü, gece fotoğrafı, yeni çıkmış bir argo sözcük. Model bu girdiler için de bir cevap üretir, ama o cevaba güvenmek için bir dayanak yoktur.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yza10-title yza10-desc">
      <title id="yza10-title">Eğitim verisinin bölgesi ve dışında kalan girdiler</title>
      <desc id="yza10-desc">Büyük bir dikdörtgen, gerçek dünyadaki tüm girdileri temsil eder. İçinde bir elips, eğitim verisinin kapsadığı bölgedir ve içinde noktalar vardır. Elipsin dışında üç nokta: farklı cihaz, yeni bir argo, gece fotoğrafı. Sağda iki kutu: bölgenin içinde tahminler genelde güvenilir; bölgenin dışında tahmin yine üretilir ama güvenilmez.</desc>

      <rect class="n-plain" x="20" y="20" width="450" height="260" rx="8" />
      <text class="t-sm t-b" x="245" y="42">Gerçek dünyadaki tüm girdiler</text>

      <ellipse class="n-tip" cx="200" cy="160" rx="140" ry="85" />
      <text class="t-sm t-b t-on-tip" x="200" y="150">Eğitim verisinin</text>
      <text class="t-sm t-b t-on-tip" x="200" y="168">kapsadığı bölge</text>
      <circle class="dot" cx="120" cy="120" r="4" />
      <circle class="dot" cx="150" cy="205" r="4" />
      <circle class="dot" cx="260" cy="120" r="4" />
      <circle class="dot" cx="280" cy="200" r="4" />
      <circle class="dot" cx="95" cy="175" r="4" />
      <circle class="dot" cx="225" cy="215" r="4" />

      <circle class="dot-accent" cx="390" cy="96" r="5" />
      <text class="t-xs t-accent" x="390" y="114">farklı cihaz</text>
      <circle class="dot-accent" cx="410" cy="186" r="5" />
      <text class="t-xs t-accent" x="410" y="204">yeni bir argo</text>
      <circle class="dot-accent" cx="330" cy="248" r="5" />
      <text class="t-xs t-accent" x="330" y="266">gece fotoğrafı</text>

      <rect class="n-tip" x="500" y="50" width="200" height="86" rx="8" />
      <text class="t-sm t-b t-on-tip" x="600" y="74">Bölgenin içinde</text>
      <text class="t-sm t-on-tip" x="600" y="98">tahminler genelde</text>
      <text class="t-sm t-on-tip" x="600" y="116">güvenilir</text>

      <rect class="n-danger" x="500" y="160" width="200" height="86" rx="8" />
      <text class="t-sm t-b t-on-danger" x="600" y="184">Bölgenin dışında</text>
      <text class="t-sm t-on-danger" x="600" y="208">tahmin yine üretilir</text>
      <text class="t-sm t-on-danger" x="600" y="226">ama güvenilmez</text>
    </svg>
  </DiagramFrame>
</template>
