<template>
  <DiagramFrame caption="Planla ve çöz makalesinin hata analizi (Wang ve arkadaşları, 2023): GSM8K'den rastgele seçilen 100 soru örneksiz CoT ile çözdürüldü ve 46 yanlış cevap türlerine ayrıldı. Hataların çoğu hesaptan değil, soruyu yanlış anlamaktan ve adım atlamaktan geliyordu. Alttaki kutular, PS ve PS+ tetikleyicisinin hangi parçasının hangi hatayı hedeflediğini gösterir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="ped13-title ped13-desc">
      <title id="ped13-title">Örneksiz CoT'nin hata türleri ve PS+ tetikleyicisinin karşılıkları</title>
      <desc id="ped13-desc">Yatay yığılmış çubuk, 100 soru: 54 doğru, 7 hesap hatası, 12 eksik adım hatası, 27 anlam hatası. Altta üç kutu: hesap hatası 7, karşılığı "hesaplara dikkat et"; eksik adım 12, karşılığı "önce plan yap"; anlam hatası 27, karşılığı "anla, değişkenleri çıkar".</desc>

      <text class="t-xs t-muted" x="360" y="30">GSM8K'den 100 soru, örneksiz CoT, GPT-3</text>

      <rect class="n-tip" x="40" y="48" width="345.6" height="50" rx="3" />
      <text class="t-sm t-b t-on-tip" x="212.8" y="73">54 doğru</text>
      <rect class="n-warn" x="385.6" y="48" width="44.8" height="50" />
      <text class="t-sm t-b t-on-warn" x="408" y="73">7</text>
      <rect class="n-danger" x="430.4" y="48" width="76.8" height="50" />
      <text class="t-sm t-b t-on-danger" x="468.8" y="73">12</text>
      <rect class="n-info" x="507.2" y="48" width="172.8" height="50" rx="3" />
      <text class="t-sm t-b t-on-info" x="593.6" y="73">27</text>

      <path class="l l-thin" d="M408 98 L130 150" />
      <path class="l l-thin" d="M468.8 98 L360 150" />
      <path class="l l-thin" d="M593.6 98 L590 150" />

      <rect class="n-warn" x="20" y="150" width="220" height="80" rx="6" />
      <text class="t-sm t-b t-on-warn" x="130" y="172">Hesap hatası: 7</text>
      <text class="t-xs t-on-warn" x="130" y="194">yol doğru, işlem yanlış</text>
      <text class="t-xs t-mono t-on-warn" x="130" y="214">PS+: hesaplara dikkat et</text>

      <rect class="n-danger" x="250" y="150" width="220" height="80" rx="6" />
      <text class="t-sm t-b t-on-danger" x="360" y="172">Eksik adım: 12</text>
      <text class="t-xs t-on-danger" x="360" y="194">gereken bir adım atlanmış</text>
      <text class="t-xs t-mono t-on-danger" x="360" y="214">PS: önce plan yap</text>

      <rect class="n-info" x="480" y="150" width="220" height="80" rx="6" />
      <text class="t-sm t-b t-on-info" x="590" y="172">Anlam hatası: 27</text>
      <text class="t-xs t-on-info" x="590" y="194">soru yanlış anlaşılmış</text>
      <text class="t-xs t-mono t-on-info" x="590" y="214">PS+: değişkenleri çıkar</text>
    </svg>
  </DiagramFrame>
</template>
