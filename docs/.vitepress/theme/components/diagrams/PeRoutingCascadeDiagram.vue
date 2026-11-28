<template>
  <DiagramFrame caption="Kademeli yönlendirme. Her istek önce küçük ve ucuz modele gider. Cevap bir denetimden geçerse gönderilir; geçemezse aynı istek büyük modele yükseltilir. Küçük model hata verir ya da zaman aşımına uğrarsa, istek yedek olarak yine büyük modele gider. Böylece pahalı model yalnızca gereken isteklerde çalışır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="pef12-title pef12-desc">
      <title id="pef12-title">Küçük modelden büyük modele kademeli yönlendirme</title>
      <desc id="pef12-desc">Soru kutusundan küçük model kutusuna, oradan denetim kutusuna bir ok gider. Denetimden "evet" oku cevabı gönder kutusuna, "hayır" oku büyük model kutusuna gider. Küçük modelin altından çıkan vurgulu bir ok, hata ya da zaman aşımı durumunda isteği doğrudan büyük modele taşır.</desc>
      <defs>
        <marker id="pef12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="pef12-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="90" width="100" height="50" rx="6" />
      <text class="t-sm t-b t-on-info" x="70" y="115">Soru</text>

      <rect class="n-strong" x="150" y="90" width="140" height="50" rx="6" />
      <text class="t-sm t-b" x="220" y="108">Küçük model</text>
      <text class="t-xs t-muted" x="220" y="126">ucuz ve hızlı</text>

      <rect class="n-warn" x="320" y="90" width="120" height="50" rx="6" />
      <text class="t-sm t-b t-on-warn" x="380" y="108">Denetim</text>
      <text class="t-xs t-on-warn" x="380" y="126">yeterli mi?</text>

      <path class="l" d="M120 115 H148" marker-end="url(#pef12-ah)" />
      <path class="l" d="M290 115 H318" marker-end="url(#pef12-ah)" />

      <path class="l" d="M440 105 H470 V45 H498" marker-end="url(#pef12-ah)" />
      <text class="t-xs t-tip t-start" x="476" y="78">evet</text>
      <path class="l" d="M440 125 H470 V185 H498" marker-end="url(#pef12-ah)" />
      <text class="t-xs t-warn t-start" x="476" y="156">hayır</text>

      <rect class="n-tip" x="500" y="20" width="200" height="50" rx="6" />
      <text class="t-sm t-b t-on-tip" x="600" y="38">Cevabı gönder</text>
      <text class="t-xs t-on-tip" x="600" y="56">isteklerin çoğu burada biter</text>

      <rect class="n-accent" x="500" y="160" width="200" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="600" y="178">Büyük model</text>
      <text class="t-xs t-on-accent" x="600" y="196">zor ya da reddedilen istek</text>

      <path class="l-danger" d="M220 140 V228 H600 V212" marker-end="url(#pef12-ahd)" />
      <text class="t-xs t-danger" x="410" y="240">hata ya da zaman aşımı: yedek olarak büyük model</text>
    </svg>
  </DiagramFrame>
</template>
