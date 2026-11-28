<template>
  <DiagramFrame caption="Mahalle haritası bir graftır: yerler düğüm, sokaklar kenardır. Dairelerdeki sayılar o sokağın yürüme süresidir (dakika). Başlangıç durumu Ev, hedef durum Okul'dur. Kalın çizgi, maliyeti en düşük yolu gösterir: Ev → Park → Kütüphane → Okul, 8 dakika.">
    <svg viewBox="0 0 720 345" role="img" aria-labelledby="yzd11-title yzd11-desc">
      <title id="yzd11-title">Arama örneği için mahalle haritası</title>
      <desc id="yzd11-desc">Altı yer: Ev, Fırın, Park, Çarşı, Kütüphane ve Okul. Sokaklar ve süreleri: Ev–Fırın 4, Ev–Çarşı 7, Ev–Park 2, Fırın–Park 3, Fırın–Okul 9, Park–Kütüphane 3, Kütüphane–Okul 3, Çarşı–Okul 2. Ev'den Park ve Kütüphane üzerinden Okul'a giden 8 dakikalık yol vurgulanmıştır.</desc>

      <path class="l" d="M70 190 L360 40" />
      <path class="l" d="M360 40 L650 190" />
      <path class="l" d="M70 190 L280 150" />
      <path class="l" d="M280 150 L650 190" />
      <path class="l" d="M280 150 L280 280" />
      <path class="l-accent" d="M70 190 L280 280" />
      <path class="l-accent" d="M280 280 L480 280" />
      <path class="l-accent" d="M480 280 L650 190" />

      <circle class="dot" cx="215" cy="115" r="11" />
      <text class="t-xs" x="215" y="115">7</text>
      <circle class="dot" cx="505" cy="115" r="11" />
      <text class="t-xs" x="505" y="115">2</text>
      <circle class="dot" cx="175" cy="170" r="11" />
      <text class="t-xs" x="175" y="170">4</text>
      <circle class="dot" cx="465" cy="170" r="11" />
      <text class="t-xs" x="465" y="170">9</text>
      <circle class="dot" cx="280" cy="215" r="11" />
      <text class="t-xs" x="280" y="215">3</text>
      <circle class="dot" cx="175" cy="235" r="11" />
      <text class="t-xs" x="175" y="235">2</text>
      <circle class="dot" cx="380" cy="280" r="11" />
      <text class="t-xs" x="380" y="280">3</text>
      <circle class="dot" cx="565" cy="235" r="11" />
      <text class="t-xs" x="565" y="235">3</text>

      <rect class="n-accent" x="18" y="168" width="104" height="44" rx="8" />
      <text class="t-sm t-b t-on-accent" x="70" y="182">Ev</text>
      <text class="t-xs t-on-accent" x="70" y="200">başlangıç</text>

      <rect class="n-tip" x="598" y="168" width="104" height="44" rx="8" />
      <text class="t-sm t-b t-on-tip" x="650" y="182">Okul</text>
      <text class="t-xs t-on-tip" x="650" y="200">hedef</text>

      <rect class="n" x="308" y="22" width="104" height="36" rx="8" />
      <text class="t-sm" x="360" y="40">Çarşı</text>
      <rect class="n" x="228" y="132" width="104" height="36" rx="8" />
      <text class="t-sm" x="280" y="150">Fırın</text>
      <rect class="n" x="228" y="262" width="104" height="36" rx="8" />
      <text class="t-sm" x="280" y="280">Park</text>
      <rect class="n" x="428" y="262" width="104" height="36" rx="8" />
      <text class="t-sm" x="480" y="280">Kütüphane</text>

      <text class="t-xs t-muted" x="360" y="328">Dairelerdeki sayılar: o sokağın yürüme süresi (dakika). Kalın çizgi: en kısa süreli yol.</text>
    </svg>
  </DiagramFrame>
</template>
