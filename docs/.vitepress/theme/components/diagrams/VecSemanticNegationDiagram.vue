<template>
  <DiagramFrame caption="Gömme uzayının çok basitleştirilmiş bir resmi. Anlamsal modeller önce konuyu yakalar: teslimatla ilgili cümleler bir bölgede, havayla ilgili cümleler başka bir bölgede toplanır. &quot;Kargom geldi&quot; ile &quot;kargom gelmedi&quot; zıt şeyler söyler ama aynı konudadır ve aynı sözcükleri paylaşır; &quot;sıcak&quot; ile &quot;soğuk&quot; da aynı bağlamlarda geçer. Bu yüzden bu çiftler çoğu zaman birbirine çok yakın düşer.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vcc18-title vcc18-desc">
      <title id="vcc18-title">Olumsuzluk ve zıt anlam: yakın ama farklı</title>
      <desc id="vcc18-desc">İki kesikli bölge: solda "teslimat" bölgesinde kargom geldi, kargom gelmedi ve teslimat gecikti noktaları birbirine çok yakın. Sağda "hava" bölgesinde hava sıcak ve hava soğuk noktaları birbirine çok yakın. Altta uyarı: zıt anlamlı cümleler aynı bölgede, yan yana.</desc>

      <rect class="n-ghost" x="60" y="60" width="260" height="170" rx="40" />
      <text class="t-sm t-b t-muted" x="190" y="44">teslimat konusu</text>
      <rect class="n-ghost" x="380" y="60" width="260" height="170" rx="40" />
      <text class="t-sm t-b t-muted" x="510" y="44">hava konusu</text>
      <circle class="dot-accent" cx="150" cy="120" r="6" />
      <circle class="dot" cx="185" cy="145" r="6" />
      <circle class="dot" cx="210" cy="175" r="6" />
      <circle class="dot" cx="470" cy="150" r="6" />
      <circle class="dot" cx="500" cy="175" r="6" />
      <text class="t-sm t-accent t-end" x="140" y="114">kargom geldi</text>
      <text class="t-sm t-warn t-start" x="196" y="140">kargom gelmedi</text>
      <text class="t-sm t-start" x="220" y="182">teslimat gecikti</text>
      <text class="t-sm t-info t-end" x="460" y="144">hava sıcak</text>
      <text class="t-sm t-info t-start" x="510" y="182">hava soğuk</text>

      <rect class="n-warn" x="110" y="248" width="500" height="32" rx="6" />
      <text class="t-xs t-on-warn" x="360" y="264">Zıt anlamlı cümleler aynı konu bölgesinde, yan yana durabilir.</text>
    </svg>
  </DiagramFrame>
</template>
