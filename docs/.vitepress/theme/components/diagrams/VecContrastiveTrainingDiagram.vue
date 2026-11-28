<template>
  <DiagramFrame caption="Karşıtlık eğitiminin bir adımı. Sorgu vektörü kendi pozitifine çekilir, negatiflerden itilir. Rastgele negatifler zaten uzaktadır ve eğitime az şey katar. Zor negatif sorguya yüzeyde benzer, ama doğru cevap değildir; eğitimin en çok öğrendiği yer, onu pozitiften ayırmaktır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcb14-title vcb14-desc">
      <title id="vcb14-title">Sorgu, pozitif, zor negatif ve kolay negatifler</title>
      <desc id="vcb14-desc">Ortada sorgu noktası: kargom ne zaman gelir. Yakınında pozitif belge, kargonuz iki iş günü içinde gelir; aralarında içe doğru bir çekme oku. Biraz ötede zor negatif, kargo ücreti ne kadar; ondan dışa doğru bir itme oku. Uzakta iki kolay negatif: şifremi nasıl değiştiririm ve mağaza saat kaçta açılır. Sağda üç not kutusu pozitif, zor negatif ve kolay negatifleri açıklar.</desc>
      <defs>
        <marker id="vcb14-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcb14-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <circle class="n-ghost" cx="230" cy="150" r="70" />
      <circle class="dot-accent" cx="230" cy="150" r="8" />
      <text class="t-xs t-b t-accent" x="230" y="174">sorgu</text>

      <circle class="dot" cx="292" cy="112" r="6" />
      <text class="t-xs t-tip t-start" x="302" y="100">pozitif</text>
      <path class="l-tip" d="M284 117 L244 141" marker-end="url(#vcb14-aht)" />

      <circle class="dot" cx="170" cy="96" r="6" />
      <text class="t-xs t-warn t-end" x="160" y="86">zor negatif</text>
      <path class="l-danger" d="M164 90 L132 62" marker-end="url(#vcb14-ahd)" />

      <circle class="dot" cx="60" cy="250" r="6" />
      <text class="t-xs t-muted t-start" x="72" y="250">kolay negatif</text>
      <circle class="dot" cx="400" cy="262" r="6" />
      <text class="t-xs t-muted t-end" x="390" y="262">kolay negatif</text>

      <rect class="n-tip" x="440" y="30" width="264" height="66" rx="6" />
      <text class="t-sm t-b t-on-tip" x="572" y="50">pozitif: yaklaştır</text>
      <text class="t-xs t-on-tip" x="572" y="72">"kargonuz iki iş günü içinde gelir"</text>
      <rect class="n-warn" x="440" y="112" width="264" height="80" rx="6" />
      <text class="t-sm t-b t-on-warn" x="572" y="132">zor negatif: uzaklaştır</text>
      <text class="t-xs t-on-warn" x="572" y="154">"kargo ücreti ne kadar"</text>
      <text class="t-xs t-on-warn" x="572" y="172">aynı sözcükler, başka soru</text>
      <rect class="n" x="440" y="208" width="264" height="66" rx="6" />
      <text class="t-sm t-b" x="572" y="228">kolay negatifler</text>
      <text class="t-xs t-muted" x="572" y="250">zaten uzakta, az şey öğretir</text>
    </svg>
  </DiagramFrame>
</template>
