<template>
  <DiagramFrame caption="PRF'de sorgu kayması, örnekteki Altyapı sorusu. İlk arama doğru parçayı birinci buldu, ama geri bildirim için ilk iki parça alındı. Eklenen üç terimin üçü de ikinci sıradaki nöbet parçasından geldi ve ikinci aramada nöbet parçası birinci oldu.">
    <svg viewBox="0 0 720 210" role="img" aria-labelledby="r07k-title r07k-desc">
      <title id="r07k-title">İki parçalı geri bildirimle sorgunun başka konuya kayması</title>
      <desc id="r07k-desc">Dört kutu soldan sağa. Soru: Altyapı ekibinin yöneticisi kim. İlk arama, ilk iki parça: birinci ekip 1, doğru; ikinci nobet 1. Eklenen terimler: sonu, nöbet, cumar, hepsi nobet 1'den. İkinci arama: birinci nobet 1, yanlış; ikinci ekip 1.</desc>
      <defs>
        <marker id="r07k-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="r07k-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="15" y="40" width="140" height="110" rx="8" />
      <text class="t-xs t-muted" x="85" y="70">soru</text>
      <text class="t-xs" x="85" y="95">Altyapı ekibinin</text>
      <text class="t-xs" x="85" y="113">yöneticisi kim?</text>

      <path class="l" d="M155 95 H181" marker-end="url(#r07k-ah)" />
      <rect class="n" x="185" y="40" width="150" height="110" rx="8" />
      <text class="t-xs t-b" x="260" y="60">ilk arama, ilk 2</text>
      <rect class="n-tip" x="197" y="76" width="126" height="26" rx="5" />
      <text class="t-xs t-mono t-on-tip" x="260" y="89">1. ekip#1 ✓</text>
      <rect class="n-warn" x="197" y="110" width="126" height="26" rx="5" />
      <text class="t-xs t-mono t-on-warn" x="260" y="123">2. nobet#1</text>

      <path class="l-warn" d="M323 123 H361" marker-end="url(#r07k-ahw)" />
      <rect class="n-warn" x="365" y="40" width="160" height="110" rx="8" />
      <text class="t-xs t-b t-on-warn" x="445" y="66">eklenen terimler</text>
      <text class="t-sm t-mono t-on-warn" x="445" y="95">sonu nöbet cumar</text>
      <text class="t-xs t-on-warn" x="445" y="124">hepsi nobet#1'den</text>

      <path class="l" d="M525 95 H551" marker-end="url(#r07k-ah)" />
      <rect class="n" x="555" y="40" width="150" height="110" rx="8" />
      <text class="t-xs t-b" x="630" y="60">ikinci arama</text>
      <rect class="n-danger" x="567" y="76" width="126" height="26" rx="5" />
      <text class="t-xs t-mono t-on-danger" x="630" y="89">1. nobet#1 ✗</text>
      <rect class="n" x="567" y="110" width="126" height="26" rx="5" />
      <text class="t-xs t-mono" x="630" y="123">2. ekip#1</text>

      <text class="t-xs t-muted" x="360" y="180">İkinci sıradaki parça başka bir konudaydı; onun terimleri sorguyu o konuya kaydırdı.</text>
      <text class="t-xs t-muted" x="360" y="198">Tek parçalı geri bildirimde aynı soru doğru kaldı (eklenenler: selin, aydın, veri).</text>
    </svg>
  </DiagramFrame>
</template>
