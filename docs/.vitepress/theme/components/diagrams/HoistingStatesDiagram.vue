<template>
  <DiagramFrame caption="Hazırlık aşaması bittiğinde, ilk satır çalışmadan önce üç adın durumu. selamla hazır bir fonksiyondur, sayac undefined değerini taşır, ad ise oluşturulmuş ama başlatılmamıştır. Bu yüzden ilk üç satır sırasıyla 'function', undefined ve ReferenceError verir. Alttaki çizelge, ad için geçici ölü bölgenin (TDZ) kapsamın başından let satırı çalışana kadar sürdüğünü gösterir.">
    <svg viewBox="0 0 720 360" role="img" aria-labelledby="f11-title f11-desc">
      <title id="f11-title">Yukarı taşıma: hazırlıktan sonra bağların durumu</title>
      <desc id="f11-desc">Solda altı satırlık kod: üç console.log satırı, ardından var sayac, let ad ve function selamla bildirimleri. Sağda ilk üç satırın sonuçları: 'function', undefined ve ReferenceError. Son üç satırdan sağa giden oklar bağların durumunu gösterir: sayac undefined, ad başlatılmamış (TDZ), selamla hazır fonksiyon. Altta yatay bir çizelgede ad için kırmızı TDZ bölümü let satırına kadar sürer, ardından yeşil kullanılabilir bölüm başlar.</desc>
      <defs>
        <marker id="f11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="16">Kod</text>
      <text class="t-sm t-b t-start" x="400" y="16">Hazırlık bittiğinde, 1. satırdan önce</text>

      <rect class="n" x="20" y="30" width="340" height="208" rx="8" />

      <text class="t-xs t-muted" x="38" y="52">1</text>
      <text class="t-sm t-mono t-start" x="54" y="52">console.log(typeof selamla)</text>
      <text class="t-xs t-muted" x="38" y="84">2</text>
      <text class="t-sm t-mono t-start" x="54" y="84">console.log(sayac)</text>
      <text class="t-xs t-muted" x="38" y="116">3</text>
      <text class="t-sm t-mono t-start" x="54" y="116">console.log(ad)</text>

      <rect class="n-warn" x="30" y="134" width="320" height="28" rx="4" />
      <text class="t-xs t-on-warn" x="38" y="148">4</text>
      <text class="t-sm t-mono t-start t-on-warn" x="54" y="148">var sayac = 1</text>

      <rect class="n-danger" x="30" y="168" width="320" height="28" rx="4" />
      <text class="t-xs t-on-danger" x="38" y="182">5</text>
      <text class="t-sm t-mono t-start t-on-danger" x="54" y="182">let ad = 'Ada'</text>

      <rect class="n-tip" x="30" y="202" width="320" height="28" rx="4" />
      <text class="t-xs t-on-tip" x="38" y="216">6</text>
      <text class="t-sm t-mono t-start t-on-tip" x="54" y="216">function selamla() { … }</text>

      <text class="t-sm t-mono t-start" x="400" y="52">→ 'function'</text>
      <text class="t-sm t-mono t-start" x="400" y="84">→ undefined</text>
      <text class="t-sm t-mono t-b t-start t-danger" x="400" y="116">✗ ReferenceError</text>

      <path class="l l-thin" d="M354 148 H396" marker-end="url(#f11-ah)" />
      <rect class="n-warn" x="400" y="134" width="300" height="28" rx="4" />
      <text class="t-sm t-mono t-b t-start t-on-warn" x="412" y="148">sayac</text>
      <text class="t-xs t-end t-on-warn" x="688" y="148">undefined ile başlatıldı</text>

      <path class="l l-thin" d="M354 182 H396" marker-end="url(#f11-ah)" />
      <rect class="n-danger" x="400" y="168" width="300" height="28" rx="4" />
      <text class="t-sm t-mono t-b t-start t-on-danger" x="412" y="182">ad</text>
      <text class="t-xs t-end t-on-danger" x="688" y="182">oluşturuldu, başlatılmadı (TDZ)</text>

      <path class="l l-thin" d="M354 216 H396" marker-end="url(#f11-ah)" />
      <rect class="n-tip" x="400" y="202" width="300" height="28" rx="4" />
      <text class="t-sm t-mono t-b t-start t-on-tip" x="412" y="216">selamla</text>
      <text class="t-xs t-end t-on-tip" x="688" y="216">hazır fonksiyon</text>

      <text class="t-sm t-b t-start" x="20" y="272">ad için zaman çizelgesi</text>
      <rect class="n-danger" x="20" y="286" width="420" height="34" rx="4" />
      <text class="t-xs t-b t-on-danger" x="230" y="303">TDZ: ad var ama okunamaz ve yazılamaz</text>
      <rect class="n-tip" x="440" y="286" width="260" height="34" rx="4" />
      <text class="t-xs t-b t-on-tip" x="570" y="303">kullanılabilir</text>
      <path class="l-axis" d="M440 280 V326" />
      <text class="t-xs t-muted t-start" x="20" y="340">kapsam başlar (hazırlık)</text>
      <text class="t-xs t-mono t-muted" x="440" y="340">let ad = 'Ada' çalıştı</text>
    </svg>
  </DiagramFrame>
</template>
