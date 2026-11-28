<template>
  <DiagramFrame caption="Aynı üç örnek, üç farklı sıra, belirsiz bir sorgu. Bu oyuncak örnekte model sorgudan emin olamadığında son gördüğü örneğin etiketini tekrarlıyor; sonuçta cevap, sorgudan değil sıradan belirleniyor. Zhao ve arkadaşları (2021) gerçek modellerde de son örneklerin etiketine yönelme eğilimi gözledi ve buna yakınlık yanlılığı adını verdi. Açık bir sorguda ise sıra fark etmez.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="pec12-title pec12-desc">
      <title id="pec12-title">Örnek sırası ve yakınlık yanlılığı</title>
      <desc id="pec12-desc">Üç satır. Her satırda üç küçük örnek kutusu farklı sırayla dizilmiş: Kargo, Fatura, Diğer etiketli. Her satırın sonunda "Kargo ücreti iki kez alınmış" sorgusu için verilen cevap var ve cevap her satırda son örneğin etiketiyle aynı: Diğer, Kargo, Fatura.</desc>
      <defs>
        <marker id="pec12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="240" y="20">Örneklerin sırası</text>
      <text class="t-sm t-b" x="600" y="20">Cevap</text>
      <text class="t-xs t-muted" x="600" y="38">"Kargo ücreti iki kez alınmış."</text>

      <rect class="n" x="40" y="56" width="120" height="40" rx="6" />
      <text class="t-sm" x="100" y="76">Kargo</text>
      <rect class="n" x="180" y="56" width="120" height="40" rx="6" />
      <text class="t-sm" x="240" y="76">Fatura</text>
      <rect class="n-warn" x="320" y="56" width="120" height="40" rx="6" />
      <text class="t-sm t-b t-on-warn" x="380" y="76">Diğer</text>
      <path class="l" d="M440 76 H526" marker-end="url(#pec12-ah)" />
      <rect class="n-warn" x="530" y="56" width="140" height="40" rx="6" />
      <text class="t-sm t-b t-on-warn" x="600" y="76">Diğer</text>

      <rect class="n" x="40" y="116" width="120" height="40" rx="6" />
      <text class="t-sm" x="100" y="136">Diğer</text>
      <rect class="n" x="180" y="116" width="120" height="40" rx="6" />
      <text class="t-sm" x="240" y="136">Fatura</text>
      <rect class="n-warn" x="320" y="116" width="120" height="40" rx="6" />
      <text class="t-sm t-b t-on-warn" x="380" y="136">Kargo</text>
      <path class="l" d="M440 136 H526" marker-end="url(#pec12-ah)" />
      <rect class="n-warn" x="530" y="116" width="140" height="40" rx="6" />
      <text class="t-sm t-b t-on-warn" x="600" y="136">Kargo</text>

      <rect class="n" x="40" y="176" width="120" height="40" rx="6" />
      <text class="t-sm" x="100" y="196">Kargo</text>
      <rect class="n" x="180" y="176" width="120" height="40" rx="6" />
      <text class="t-sm" x="240" y="196">Diğer</text>
      <rect class="n-warn" x="320" y="176" width="120" height="40" rx="6" />
      <text class="t-sm t-b t-on-warn" x="380" y="196">Fatura</text>
      <path class="l" d="M440 196 H526" marker-end="url(#pec12-ah)" />
      <rect class="n-warn" x="530" y="176" width="140" height="40" rx="6" />
      <text class="t-sm t-b t-on-warn" x="600" y="196">Fatura</text>

      <text class="t-xs t-muted" x="380" y="240">son örnek</text>
      <path class="l-thin l-dash" d="M380 228 V218" />
    </svg>
  </DiagramFrame>
</template>
