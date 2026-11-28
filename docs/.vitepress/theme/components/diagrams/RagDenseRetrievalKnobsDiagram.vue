<template>
  <DiagramFrame caption="Yoğun getirmenin RAG hattındaki yeri. Soru vektöre çevrilir ve parça indeksinde aranır. Numaralı dört kutu cevabın kalitesini değiştiren dört ayardır: indeksin birimi, ilk k, benzerlik eşiği ve token bütçesi. Hiçbir parça eşiği geçmezse hat modeli çağırmadan bulamadığını söyler.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r07a-title r07a-desc">
      <title id="r07a-title">Yoğun getirmenin RAG hattındaki dört ayarı</title>
      <desc id="r07a-desc">Soldan sağa altı kutu: soru ve sorgu gömme, birimi parça olan indeks, ilk k, eşik, token bütçesi ve LLM. İndeks, ilk k, eşik ve token bütçesi kutularının üstünde 1'den 4'e numaralar var. Eşik kutusundan aşağı inen kesikli bir ok, hiçbir parça eşiği geçmezse bulamadım cevabının verildiğini gösteren bir uyarı kutusuna gidiyor.</desc>
      <defs>
        <marker id="r07a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="r07a-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="60" width="100" height="70" rx="8" />
      <text class="t-sm t-b" x="60" y="85">Soru</text>
      <text class="t-xs t-muted" x="60" y="107">sorgu gömme</text>

      <path class="l" d="M110 95 H126" marker-end="url(#r07a-ah)" />

      <rect class="n-info" x="130" y="60" width="100" height="70" rx="8" />
      <text class="t-sm t-b t-on-info" x="180" y="85">İndeks</text>
      <text class="t-xs t-on-info" x="180" y="107">birim: parça</text>

      <path class="l" d="M230 95 H246" marker-end="url(#r07a-ah)" />

      <rect class="n-info" x="250" y="60" width="100" height="70" rx="8" />
      <text class="t-sm t-b t-on-info" x="300" y="85">İlk k</text>
      <text class="t-xs t-on-info" x="300" y="107">en yakın k</text>

      <path class="l" d="M350 95 H366" marker-end="url(#r07a-ah)" />

      <rect class="n-info" x="370" y="60" width="100" height="70" rx="8" />
      <text class="t-sm t-b t-on-info" x="420" y="85">Eşik</text>
      <text class="t-xs t-on-info" x="420" y="107">puan ≥ eşik?</text>

      <path class="l" d="M470 95 H486" marker-end="url(#r07a-ah)" />

      <rect class="n-info" x="490" y="60" width="100" height="70" rx="8" />
      <text class="t-sm t-b t-on-info" x="540" y="85">Token bütçesi</text>
      <text class="t-xs t-on-info" x="540" y="107">sığan parçalar</text>

      <path class="l" d="M590 95 H606" marker-end="url(#r07a-ah)" />

      <rect class="n-tip" x="610" y="60" width="100" height="70" rx="8" />
      <text class="t-sm t-b t-on-tip" x="660" y="85">LLM</text>
      <text class="t-xs t-on-tip" x="660" y="107">cevap + kaynak</text>

      <circle class="n-accent" cx="180" cy="36" r="11" />
      <text class="t-xs t-b t-on-accent" x="180" y="36">1</text>
      <circle class="n-accent" cx="300" cy="36" r="11" />
      <text class="t-xs t-b t-on-accent" x="300" y="36">2</text>
      <circle class="n-accent" cx="420" cy="36" r="11" />
      <text class="t-xs t-b t-on-accent" x="420" y="36">3</text>
      <circle class="n-accent" cx="540" cy="36" r="11" />
      <text class="t-xs t-b t-on-accent" x="540" y="36">4</text>

      <text class="t-xs t-muted" x="180" y="150">belge değil,</text>
      <text class="t-xs t-muted" x="180" y="166">parça döner</text>
      <text class="t-xs t-muted" x="300" y="150">üst sınır:</text>
      <text class="t-xs t-muted" x="300" y="166">bağlam penceresi</text>
      <text class="t-xs t-muted" x="540" y="150">sistem, geçmiş,</text>
      <text class="t-xs t-muted" x="540" y="166">soru, cevap payı</text>

      <path class="l-warn l-dash" d="M420 130 V186" marker-end="url(#r07a-ahw)" />
      <rect class="n-warn" x="310" y="190" width="220" height="50" rx="8" />
      <text class="t-xs t-b t-on-warn" x="420" y="207">Hiçbir parça geçmezse</text>
      <text class="t-xs t-on-warn" x="420" y="225">"bulamadım" de, LLM'i çağırma</text>
    </svg>
  </DiagramFrame>
</template>
