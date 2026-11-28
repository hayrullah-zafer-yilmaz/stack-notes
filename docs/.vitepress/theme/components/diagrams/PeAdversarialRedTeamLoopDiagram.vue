<template>
  <DiagramFrame caption="Kırmızı takım çalışması bir döngüdür. Önce neyin, hangi katmanda test edileceği belirlenir. İnsanlar ve otomatik araçlar saldırı dener, her bulgu tekrar üretilebilecek biçimde kaydedilir. Düzeltmeler uygulanır ve bulunan her örnek kalıcı bir teste dönüşür. Model, prompt ya da araç değiştikçe döngü yeniden başlar.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="peh9-title peh9-desc">
      <title id="peh9-title">Kırmızı takım döngüsü</title>
      <desc id="peh9-desc">Dört kutu bir döngü oluşturur. Bir: kapsam, neyin hangi katmanda test edileceği. İki: saldırı denemeleri, insan ekip ve otomatik üretici. Üç: kayıt, girdi, çıktı, tarih ve tekrar üretme kimliği. Dört: düzeltme ve test, bulunan örneğin test kümesine eklenmesi. Ortada her sürümde yeniden yazar.</desc>
      <defs>
        <marker id="peh9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="40" y="24" width="280" height="64" rx="6" />
      <text class="t-sm t-b t-on-accent" x="180" y="46">1. Kapsam</text>
      <text class="t-xs t-on-accent" x="180" y="68">neyi, hangi katmanda test edeceksiniz?</text>

      <path class="l" d="M320 56 H398" marker-end="url(#peh9-ah)" />

      <rect class="n-danger" x="400" y="24" width="280" height="64" rx="6" />
      <text class="t-sm t-b t-on-danger" x="540" y="46">2. Saldırı denemeleri</text>
      <text class="t-xs t-on-danger" x="540" y="68">insan ekip + otomatik üretici</text>

      <path class="l" d="M540 88 V160" marker-end="url(#peh9-ah)" />

      <rect class="n-info" x="400" y="164" width="280" height="64" rx="6" />
      <text class="t-sm t-b t-on-info" x="540" y="186">3. Kayıt</text>
      <text class="t-xs t-on-info" x="540" y="208">girdi, çıktı, tarih, tekrar üretme kimliği</text>

      <path class="l" d="M400 196 H322" marker-end="url(#peh9-ah)" />

      <rect class="n-tip" x="40" y="164" width="280" height="64" rx="6" />
      <text class="t-sm t-b t-on-tip" x="180" y="186">4. Düzeltme ve test</text>
      <text class="t-xs t-on-tip" x="180" y="208">bulunan örneği test kümesine ekleyin</text>

      <path class="l" d="M180 164 V92" marker-end="url(#peh9-ah)" />

      <text class="t-sm t-muted" x="360" y="126">her sürümde yeniden</text>
    </svg>
  </DiagramFrame>
</template>
