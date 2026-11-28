<template>
  <DiagramFrame caption="Tek örnekli prompt'ta tek bir fatura ve onun JSON karşılığı, birçok kuralı aynı anda ve dolaylı olarak gösterir: alan adları, tarihin ISO biçimi, Türkçe sayı yazımının ondalık noktaya çevrilmesi ve TL'nin TRY koduyla yazılması. Model yeni faturada bu kalıbı tekrarlar. Örnekte görünmeyen durumlar (eksik alan, başka para birimi) için ise tahmin yürütmek zorunda kalır.">
    <svg viewBox="0 0 720 360" role="img" aria-labelledby="lme5-title lme5-desc">
      <title id="lme5-title">Tek örnekle biçim öğretmek: fatura metninden JSON</title>
      <desc id="lme5-desc">Üst satırda örnek fatura metni bir okla örnek JSON çıktısına bağlanır. Alt satırda yeni fatura metni bir okla modelin ürettiği JSON'a bağlanır. Aradaki not, tek örneğin alan adlarını, ISO tarih biçimini ve sayı dönüşümünü dolaylı olarak öğrettiğini söyler.</desc>
      <defs>
        <marker id="lme5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lme5-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="20" width="270" height="130" rx="6" />
      <text class="t-sm t-b t-start" x="34" y="40">Örnek fatura (prompt'ta)</text>
      <text class="t-xs t-mono t-start" x="34" y="66">Fatura No: TR-2024-00871</text>
      <text class="t-xs t-mono t-start" x="34" y="84">Tarih: 14.03.2024</text>
      <text class="t-xs t-mono t-start" x="34" y="102">Satıcı: Ege Kırtasiye Ltd. Şti.</text>
      <text class="t-xs t-mono t-start" x="34" y="120">Toplam (KDV dahil): 1.249,90 TL</text>

      <path class="l" d="M290 85 H326" marker-end="url(#lme5-ah)" />

      <rect class="n-accent" x="330" y="20" width="370" height="130" rx="6" />
      <text class="t-sm t-b t-start t-on-accent" x="344" y="40">Örnek JSON (prompt'ta)</text>
      <text class="t-xs t-mono t-start t-on-accent" x="344" y="62">{"fatura_no": "TR-2024-00871",</text>
      <text class="t-xs t-mono t-start t-on-accent" x="344" y="78"> "tarih": "2024-03-14",</text>
      <text class="t-xs t-mono t-start t-on-accent" x="344" y="94"> "satici": "Ege Kırtasiye Ltd. Şti.",</text>
      <text class="t-xs t-mono t-start t-on-accent" x="344" y="110"> "toplam": 1249.9,</text>
      <text class="t-xs t-mono t-start t-on-accent" x="344" y="126"> "para_birimi": "TRY"}</text>

      <text class="t-sm t-muted" x="360" y="175">tek örnek dolaylı olarak öğretir: alan adları, ISO tarih, 1.249,90 → 1249.9, TL → TRY</text>

      <rect class="n" x="20" y="200" width="270" height="130" rx="6" />
      <text class="t-sm t-b t-start" x="34" y="220">Yeni fatura (sorgu)</text>
      <text class="t-xs t-mono t-start" x="34" y="246">FATURA NO: 2025/A-1182</text>
      <text class="t-xs t-mono t-start" x="34" y="264">Düzenleme tarihi: 2 Ocak 2025</text>
      <text class="t-xs t-mono t-start" x="34" y="282">Satıcı: Karadeniz Elektronik A.Ş.</text>
      <text class="t-xs t-mono t-start" x="34" y="300">Genel Toplam: 18.400,00 TL</text>

      <path class="l-tip" d="M290 265 H326" marker-end="url(#lme5-ah-tip)" />

      <rect class="n-tip" x="330" y="200" width="370" height="130" rx="6" />
      <text class="t-sm t-b t-start t-on-tip" x="344" y="220">Modelin cevabı (beklenen)</text>
      <text class="t-xs t-mono t-start t-on-tip" x="344" y="242">{"fatura_no": "2025/A-1182",</text>
      <text class="t-xs t-mono t-start t-on-tip" x="344" y="258"> "tarih": "2025-01-02",</text>
      <text class="t-xs t-mono t-start t-on-tip" x="344" y="274"> "satici": "Karadeniz Elektronik A.Ş.",</text>
      <text class="t-xs t-mono t-start t-on-tip" x="344" y="290"> "toplam": 18400.0,</text>
      <text class="t-xs t-mono t-start t-on-tip" x="344" y="306"> "para_birimi": "TRY"}</text>
    </svg>
  </DiagramFrame>
</template>
