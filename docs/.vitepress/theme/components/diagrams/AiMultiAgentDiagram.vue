<template>
  <DiagramFrame caption="Çok ajanlı bir sistemde birden fazla ajan aynı ortamı paylaşır. Her ajan ortamı kendi algılayıcılarıyla görür ve kendi eylemleriyle değiştirir; bu yüzden bir ajanın eylemi ötekilerin dünyasını da değiştirir. Ajanlar ayrıca birbirine doğrudan mesaj gönderebilir, teklif verip pazarlık edebilir.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="yzg6-title yzg6-desc">
      <title id="yzg6-title">Ortak bir ortamı paylaşan üç ajan</title>
      <desc id="yzg6-desc">Üstte yan yana üç ajan kutusu, altta hepsinin altına uzanan ortak ortam kutusu vardır. Her ajandan ortama bir eylem oku iner, ortamdan her ajana kesikli bir algı oku çıkar. Komşu ajanlar arasında çift yönlü mesaj okları, A ile C arasında üstten dolaşan bir pazarlık oku bulunur.</desc>
      <defs>
        <marker id="yzg6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzg6-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzg6-ah-info" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-accent" d="M125 64 V36 H595 V60" marker-start="url(#yzg6-ah-accent)" marker-end="url(#yzg6-ah-accent)" />
      <text class="t-xs t-accent" x="360" y="24">pazarlık, teklif, anlaşma</text>

      <rect class="n-accent" x="40" y="64" width="170" height="76" rx="6" />
      <text class="t-b t-on-accent" x="125" y="90">Ajan A</text>
      <text class="t-xs t-on-accent" x="125" y="112">kendi algısı ve hedefi</text>

      <rect class="n-accent" x="275" y="64" width="170" height="76" rx="6" />
      <text class="t-b t-on-accent" x="360" y="90">Ajan B</text>
      <text class="t-xs t-on-accent" x="360" y="112">kendi algısı ve hedefi</text>

      <rect class="n-accent" x="510" y="64" width="170" height="76" rx="6" />
      <text class="t-b t-on-accent" x="595" y="90">Ajan C</text>
      <text class="t-xs t-on-accent" x="595" y="112">kendi algısı ve hedefi</text>

      <path class="l-accent" d="M214 108 H271" marker-start="url(#yzg6-ah-accent)" marker-end="url(#yzg6-ah-accent)" />
      <text class="t-xs t-accent" x="242" y="96">mesaj</text>
      <path class="l-accent" d="M449 108 H506" marker-start="url(#yzg6-ah-accent)" marker-end="url(#yzg6-ah-accent)" />
      <text class="t-xs t-accent" x="477" y="96">mesaj</text>

      <path class="l" d="M105 140 V226" marker-end="url(#yzg6-ah)" />
      <path class="l-info l-dash" d="M145 230 V144" marker-end="url(#yzg6-ah-info)" />
      <text class="t-xs t-end" x="99" y="185">eylem</text>
      <text class="t-xs t-info t-start" x="151" y="185">algı</text>

      <path class="l" d="M340 140 V226" marker-end="url(#yzg6-ah)" />
      <path class="l-info l-dash" d="M380 230 V144" marker-end="url(#yzg6-ah-info)" />
      <text class="t-xs t-end" x="334" y="185">eylem</text>
      <text class="t-xs t-info t-start" x="386" y="185">algı</text>

      <path class="l" d="M575 140 V226" marker-end="url(#yzg6-ah)" />
      <path class="l-info l-dash" d="M615 230 V144" marker-end="url(#yzg6-ah-info)" />
      <text class="t-xs t-end" x="569" y="185">eylem</text>
      <text class="t-xs t-info t-start" x="621" y="185">algı</text>

      <rect class="n" x="20" y="230" width="680" height="80" rx="8" />
      <text class="t-lg" x="360" y="257">Ortak ortam</text>
      <text class="t-sm t-muted" x="360" y="283">her ajanın eylemi, ötekilerin gördüğü dünyayı da değiştirir</text>
    </svg>
  </DiagramFrame>
</template>
