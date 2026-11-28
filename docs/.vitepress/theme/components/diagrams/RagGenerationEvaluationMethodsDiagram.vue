<template>
  <DiagramFrame caption="Üretim değerlendirmesinin yöntemleri iki gruba ayrılır. Referanslı yöntemler cevabı önceden yazılmış doğru cevapla karşılaştırır ve yalnızca test kümesinde çalışır. Referanssız yöntemler cevabı soruyla ve bağlamla karşılaştırır ve canlı trafikte de çalışır. Her iki grupta da yukarıdan aşağı inildikçe yöntemler esnekleşir, ama pahalılaşır ve kendi hatalarını getirir.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="r13f-title r13f-desc">
      <title id="r13f-title">Üretim değerlendirmesi: referanslı ve referanssız yöntemler</title>
      <desc id="r13f-desc">İki sütun. Sol sütun referanslı yöntemler: kesin eşleşme, token F1, anahtar bilgi duyarlılığı, iddia düzeyinde doğruluk ve referanslı LLM hakem. Sağ sütun referanssız yöntemler: biçim denetimleri, dayanaklılık, cevap ilgisi ve referanssız LLM hakem. Solda yukarıdan aşağıya bir ok, ucuz ve katı yöntemlerden pahalı ve esnek yöntemlere geçişi gösteriyor. En altta iki sütunu kapsayan insan değerlendirmesi kutusu var.</desc>
      <defs>
        <marker id="r13f-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-warn" x="250" y="20">Referanslı: cevap ↔ referans cevap</text>
      <text class="t-sm t-b t-info" x="560" y="20">Referanssız: cevap ↔ soru, bağlam</text>

      <path class="l" d="M30 44 V266" marker-end="url(#r13f-ah)" />
      <text class="t-xs t-muted t-start" x="40" y="44">ucuz, katı</text>
      <text class="t-xs t-muted t-start" x="40" y="266">pahalı, esnek</text>

      <rect class="n-warn" x="130" y="36" width="240" height="38" rx="6" />
      <text class="t-sm t-on-warn" x="250" y="55">Kesin eşleşme</text>
      <rect class="n-warn" x="130" y="82" width="240" height="38" rx="6" />
      <text class="t-sm t-on-warn" x="250" y="101">Token F1</text>
      <rect class="n-warn" x="130" y="128" width="240" height="38" rx="6" />
      <text class="t-sm t-on-warn" x="250" y="147">Anahtar bilgi duyarlılığı</text>
      <rect class="n-warn" x="130" y="174" width="240" height="38" rx="6" />
      <text class="t-sm t-on-warn" x="250" y="193">İddia düzeyinde doğruluk</text>
      <rect class="n-warn" x="130" y="220" width="240" height="38" rx="6" />
      <text class="t-sm t-on-warn" x="250" y="239">LLM hakem, referansla</text>

      <rect class="n-info" x="440" y="36" width="240" height="38" rx="6" />
      <text class="t-sm t-on-info" x="560" y="55">Biçim denetimleri (kodla)</text>
      <rect class="n-info" x="440" y="105" width="240" height="38" rx="6" />
      <text class="t-sm t-on-info" x="560" y="124">Dayanaklılık (cevap ↔ bağlam)</text>
      <rect class="n-info" x="440" y="151" width="240" height="38" rx="6" />
      <text class="t-sm t-on-info" x="560" y="170">Cevap ilgisi (cevap ↔ soru)</text>
      <rect class="n-info" x="440" y="220" width="240" height="38" rx="6" />
      <text class="t-sm t-on-info" x="560" y="239">LLM hakem, referanssız</text>

      <rect class="n-accent" x="130" y="282" width="550" height="44" rx="8" />
      <text class="t-sm t-b t-on-accent" x="405" y="298">İnsan değerlendirmesi</text>
      <text class="t-xs t-on-accent" x="405" y="315">hakemi ayarlamak ve yüksek riskli alanlar için son ölçü</text>
    </svg>
  </DiagramFrame>
</template>
