<template>
  <DiagramFrame caption="Grup içi negatiflerle karşıtlık eğitimi. Bir eğitim grubunda her sorgu cümlesinin (S) gerçek eşi (E) aynı satırdaki köşegen hücresidir; gruptaki diğer bütün eşler o sorgu için negatiftir. Her satırda benzerlik puanları softmax ile olasılığa çevrilir ve eğitim, köşegendeki olasılığı yükseltmeye çalışır. Grup büyüdükçe her sorgu daha çok negatifle yarışır.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="vca21-title vca21-desc">
      <title id="vca21-title">Grup içi negatifler: benzerlik matrisi</title>
      <desc id="vca21-desc">Üç satır ve üç sütunluk bir matris. Satırlar S1, S2, S3 sorgu cümleleri, sütunlar E1, E2, E3 eş cümleleri. Köşegendeki üç hücre doğru eş olarak vurgulanmış, diğer altı hücre negatif yazar. Sağda bir açıklama: her satırda softmax uygulanır, doğru eşin olasılığı yükseltilir, negatiflerinki düşürülür. Solda bir eğitim grubunun 1.024 çiftten oluşabileceği notu var.</desc>
      <defs>
        <marker id="vca21-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="385" y="24">kosinüs × ölçek, sonra satır satır softmax</text>
      <rect class="n-tip" x="250" y="70" width="84" height="50" rx="4" />
      <text class="t-xs t-on-tip t-b" x="292" y="95">doğru eş</text>
      <rect class="n" x="340" y="70" width="84" height="50" rx="4" />
      <text class="t-xs t-muted" x="382" y="95">negatif</text>
      <rect class="n" x="430" y="70" width="84" height="50" rx="4" />
      <text class="t-xs t-muted" x="472" y="95">negatif</text>
      <rect class="n" x="250" y="126" width="84" height="50" rx="4" />
      <text class="t-xs t-muted" x="292" y="151">negatif</text>
      <rect class="n-tip" x="340" y="126" width="84" height="50" rx="4" />
      <text class="t-xs t-on-tip t-b" x="382" y="151">doğru eş</text>
      <rect class="n" x="430" y="126" width="84" height="50" rx="4" />
      <text class="t-xs t-muted" x="472" y="151">negatif</text>
      <rect class="n" x="250" y="182" width="84" height="50" rx="4" />
      <text class="t-xs t-muted" x="292" y="207">negatif</text>
      <rect class="n" x="340" y="182" width="84" height="50" rx="4" />
      <text class="t-xs t-muted" x="382" y="207">negatif</text>
      <rect class="n-tip" x="430" y="182" width="84" height="50" rx="4" />
      <text class="t-xs t-on-tip t-b" x="472" y="207">doğru eş</text>
      <text class="t-sm t-b t-mono" x="292" y="56">E1</text>
      <text class="t-sm t-b t-mono" x="382" y="56">E2</text>
      <text class="t-sm t-b t-mono" x="472" y="56">E3</text>
      <text class="t-sm t-b t-mono t-end" x="238" y="95">S1</text>
      <text class="t-sm t-b t-mono t-end" x="238" y="151">S2</text>
      <text class="t-sm t-b t-mono t-end" x="238" y="207">S3</text>

      <rect class="n" x="20" y="80" width="170" height="130" rx="8" />
      <text class="t-xs t-b" x="105" y="100">bir eğitim grubu</text>
      <text class="t-xs" x="105" y="124">(S1, E1)</text>
      <text class="t-xs" x="105" y="142">(S2, E2)</text>
      <text class="t-xs" x="105" y="160">(S3, E3)</text>
      <text class="t-xs t-muted" x="105" y="186">gerçekte örneğin</text>
      <text class="t-xs t-muted" x="105" y="200">1.024 çift</text>

      <path class="l" d="M524 151 H548" marker-end="url(#vca21-ah)" />
      <rect class="n-info" x="552" y="80" width="150" height="142" rx="8" />
      <text class="t-xs t-b t-on-info" x="627" y="100">eğitim hedefi</text>
      <text class="t-xs t-on-info" x="627" y="124">köşegen olasılığı ↑</text>
      <text class="t-xs t-on-info" x="627" y="144">negatifler ↓</text>
      <text class="t-xs t-on-info" x="627" y="172">kayıp =</text>
      <text class="t-xs t-mono t-on-info" x="627" y="190">−log p(doğru eş)</text>

      <text class="t-xs t-muted" x="385" y="256">ayrı negatif örnek toplamaya gerek yok: gruptaki diğer eşler negatif sayılır</text>
    </svg>
  </DiagramFrame>
</template>
