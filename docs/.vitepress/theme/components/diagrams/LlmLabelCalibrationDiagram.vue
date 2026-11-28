<template>
  <DiagramFrame caption="Bağlamsal kalibrasyonun oyuncak sayılarla gösterimi. İçeriksiz N/A girdisinde bile model Olumlu'ya 0,70 olasılık veriyorsa, prompt modeli Olumlu'ya doğru itiyor demektir. Gerçek yorumun ham olasılıkları bu taban değerlere bölünüp yeniden normalleştirilince karar Olumsuz'a döner. Sayılar örnek amaçlıdır.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="lme4-title lme4-desc">
      <title id="lme4-title">Etiket yanlılığı ve bağlamsal kalibrasyon</title>
      <desc id="lme4-desc">Üç grup yatay çubuk. İçeriksiz girdi için Olumlu 0,70 ve Olumsuz 0,30. Gerçek yorumun ham olasılıkları Olumlu 0,60 ve Olumsuz 0,40. Kalibrasyondan sonra Olumlu 0,391 ve Olumsuz 0,609 olur; karar Olumsuz'a döner.</desc>

      <path class="l-axis" d="M250 30 V262" />

      <text class="t-sm t-b t-start" x="20" y="30">1. İçeriksiz girdi: "N/A"</text>
      <text class="t-sm t-end" x="240" y="54">Olumlu</text>
      <rect class="n-accent" x="250" y="45" width="280" height="18" rx="3" />
      <text class="t-sm t-b t-start" x="538" y="54">0,70</text>
      <text class="t-sm t-end" x="240" y="78">Olumsuz</text>
      <rect class="n-info" x="250" y="69" width="120" height="18" rx="3" />
      <text class="t-sm t-b t-start" x="378" y="78">0,30</text>

      <text class="t-sm t-b t-start" x="20" y="114">2. Gerçek yorum, ham olasılık</text>
      <text class="t-sm t-end" x="240" y="138">Olumlu</text>
      <rect class="n-accent" x="250" y="129" width="240" height="18" rx="3" />
      <text class="t-sm t-b t-start" x="498" y="138">0,60</text>
      <text class="t-sm t-end" x="240" y="162">Olumsuz</text>
      <rect class="n-info" x="250" y="153" width="160" height="18" rx="3" />
      <text class="t-sm t-b t-start" x="418" y="162">0,40</text>
      <text class="t-xs t-muted t-start" x="560" y="150">karar: Olumlu</text>

      <text class="t-sm t-b t-start" x="20" y="198">3. Kalibrasyondan sonra</text>
      <text class="t-sm t-end" x="240" y="222">Olumlu</text>
      <rect class="n-accent" x="250" y="213" width="156" height="18" rx="3" />
      <text class="t-sm t-b t-start" x="414" y="222">0,391</text>
      <text class="t-sm t-end" x="240" y="246">Olumsuz</text>
      <rect class="n-info" x="250" y="237" width="244" height="18" rx="3" />
      <text class="t-sm t-b t-start" x="502" y="246">0,609</text>
      <text class="t-xs t-tip t-b t-start" x="560" y="234">karar: Olumsuz</text>
    </svg>
  </DiagramFrame>
</template>
