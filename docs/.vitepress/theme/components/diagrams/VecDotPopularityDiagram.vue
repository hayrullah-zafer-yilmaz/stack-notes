<template>
  <DiagramFrame caption="İki boyutlu oyuncak bir öneri sistemi: birinci eksen aksiyon, ikinci eksen romantizm. Kullanıcı aksiyon seviyor. Niş aksiyon filmi kullanıcıyla neredeyse aynı yönde ama kısa; gişe rekortmeni biraz farklı yönde ama çok uzun, çünkü öğrenme sırasında çok izlenen filmlerin vektörleri uzayabilir. Nokta çarpımı uzunluğu ödüllendirir ve gişe rekortmenini önerir; kosinüs yalnızca yöne bakar ve niş filmi önerir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcc13-title vcc13-desc">
      <title id="vcc13-title">Nokta çarpımı ve popülerlik yanlılığı</title>
      <desc id="vcc13-desc">Başlangıç noktasından dört ok: kullanıcı (1, 0,2), niş aksiyon filmi (0,9, 0,1), gişe rekortmeni (2, 1,6) ve romantik komedi (0,1, 1). Sağda iki kutu: nokta çarpımı gişe rekortmenini (2,32) önerir; kosinüs niş aksiyon filmini (0,996) önerir.</desc>
      <defs>
        <marker id="vcc13-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcc13-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcc13-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcc13-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-axis" d="M50 265 H340 M70 285 V40" />
      <text class="t-xs t-muted t-end" x="340" y="282">aksiyon</text>
      <text class="t-xs t-muted t-start" x="78" y="40">romantizm</text>
      <path class="l-accent" d="M70 265 L180 243" marker-end="url(#vcc13-aha)" />
      <path class="l-tip" d="M70 265 L169 254" marker-end="url(#vcc13-aht)" />
      <path class="l-warn" d="M70 265 L290 89" marker-end="url(#vcc13-ahw)" />
      <path class="l-info" d="M70 265 L81 155" marker-end="url(#vcc13-ahi)" />
      <text class="t-sm t-b t-accent t-start" x="190" y="234">kullanıcı</text>
      <text class="t-sm t-b t-tip t-start" x="180" y="258">niş aksiyon</text>
      <text class="t-sm t-b t-warn t-start" x="300" y="84">gişe rekortmeni</text>
      <text class="t-sm t-b t-info t-start" x="88" y="142">romantik komedi</text>

      <rect class="n-warn" x="420" y="56" width="280" height="84" rx="6" />
      <text class="t-sm t-b t-on-warn" x="560" y="80">Nokta çarpımı önerir</text>
      <text class="t-sm t-on-warn" x="560" y="104">gişe rekortmeni: 2,32</text>
      <text class="t-xs t-on-warn" x="560" y="124">uzunluk skoru büyütür</text>
      <rect class="n-tip" x="420" y="160" width="280" height="84" rx="6" />
      <text class="t-sm t-b t-on-tip" x="560" y="184">Kosinüs önerir</text>
      <text class="t-sm t-on-tip" x="560" y="208">niş aksiyon filmi: 0,996</text>
      <text class="t-xs t-on-tip" x="560" y="228">yalnızca yön sayılır</text>
    </svg>
  </DiagramFrame>
</template>
