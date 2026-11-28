<template>
  <DiagramFrame caption="'Bilmiyorum' kararının iki katmanı. Birinci katman koddadır: getirmenin en iyi puanı eşiğin altındaysa model hiç çağrılmaz ve sabit cevap döner. İkinci katman prompt'tadır: model, kaynaklar yetmediğinde sabit cümleyi yazmaya izinlidir; kod bu cümleyi tanıyıp arayüzde ayrı bir durum olarak gösterir. Birinci katman ucuzdur ama yalnızca bariz durumları yakalar.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r03b-title r03b-desc">
      <title id="r03b-title">Bilinmeyeni kabul etmenin iki katmanı</title>
      <desc id="r03b-desc">Soldan sağa: soru ve getirme kutusu, puan eşiğin üstünde mi diye soran karar kutusu, model kutusu, çıktı sabit cümle mi diye soran ikinci karar kutusu ve cevap kutusu. Birinci karar kutusundan hayır yolu aşağıya, model çağrılmadan dönen bilgi yok kutusuna iner. İkinci karar kutusundan evet yolu aşağıya, arayüzde ayrı bir durum olarak gösterilen bilgi yok kutusuna iner.</desc>
      <defs>
        <marker id="r03b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="40" width="110" height="54" rx="8" />
      <text class="t-sm t-b" x="65" y="60">Soru</text>
      <text class="t-xs t-muted" x="65" y="78">ve getirme</text>

      <path class="l" d="M120 67 H146" marker-end="url(#r03b-ah)" />
      <rect class="n-warn" x="150" y="40" width="130" height="54" rx="8" />
      <text class="t-sm t-b t-on-warn" x="215" y="60">En iyi puan</text>
      <text class="t-xs t-on-warn" x="215" y="78">eşiğin üstünde mi?</text>

      <path class="l" d="M280 67 H316" marker-end="url(#r03b-ah)" />
      <text class="t-xs t-tip" x="298" y="56">evet</text>
      <rect class="n-accent" x="320" y="40" width="130" height="54" rx="8" />
      <text class="t-sm t-b t-on-accent" x="385" y="60">Model</text>
      <text class="t-xs t-on-accent" x="385" y="78">prompt'ta ret izni</text>

      <path class="l" d="M450 67 H476" marker-end="url(#r03b-ah)" />
      <rect class="n-warn" x="480" y="40" width="120" height="54" rx="8" />
      <text class="t-sm t-b t-on-warn" x="540" y="60">Çıktı sabit</text>
      <text class="t-xs t-on-warn" x="540" y="78">cümle mi?</text>

      <path class="l" d="M600 67 H626" marker-end="url(#r03b-ah)" />
      <text class="t-xs t-danger" x="613" y="56">hayır</text>
      <rect class="n-tip" x="630" y="40" width="80" height="54" rx="8" />
      <text class="t-sm t-b t-on-tip" x="670" y="60">Cevap</text>
      <text class="t-xs t-on-tip" x="670" y="78">+ denetim</text>

      <path class="l" d="M215 94 V166" marker-end="url(#r03b-ah)" />
      <text class="t-xs t-danger t-start" x="222" y="130">hayır</text>
      <rect class="n-plain" x="150" y="170" width="130" height="54" rx="8" />
      <text class="t-sm t-b" x="215" y="190">Bilgi yok</text>
      <text class="t-xs t-muted" x="215" y="208">model çağrılmaz</text>

      <path class="l" d="M540 94 V166" marker-end="url(#r03b-ah)" />
      <text class="t-xs t-tip t-start" x="547" y="130">evet</text>
      <rect class="n-plain" x="480" y="170" width="120" height="54" rx="8" />
      <text class="t-sm t-b" x="540" y="190">Bilgi yok</text>
      <text class="t-xs t-muted" x="540" y="208">ayrı arayüz durumu</text>

      <text class="t-xs t-b t-muted" x="215" y="246">1. katman: kod</text>
      <text class="t-xs t-b t-muted" x="540" y="246">2. katman: model</text>
    </svg>
  </DiagramFrame>
</template>
