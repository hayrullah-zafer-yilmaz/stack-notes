<template>
  <DiagramFrame caption="Aynı soru üç yerde: Alt sınıf üzerinden çağrılan sınıf düzeyindeki bir metot alt sınıfı tanır mı? Python'un sınıf metodu tanır, çünkü cls her çağrıda çağrının yapıldığı sınıftır. Python'un statik metodu tanımaz, çünkü sınıf adı kodun içine yazılmıştır. C#'ın statik metodu da tanımaz: Derleyici çağrıyı taban sınıfın metoduna bağlar ve içerideki Tur() çağrısı her zaman Rapor.Tur() olur.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="c308b-title c308b-desc">
      <title id="c308b-title">Alt sınıf üzerinden çağrılan sınıf metodu ve statik metotlar</title>
      <desc id="c308b-desc">Üç satır var. Birinci satır Python sınıf metodu: OdaSicakligi.fahrenheitten(71.6) çağrısında cls OdaSicakligi olur ve sonuç OdaSicakligi nesnesidir, konforlu_mu metodu vardır. İkinci satır Python statik metodu: OdaSicakligi.fahrenheitten_statik(71.6) çağrısında kodda Sicaklik adı sabittir ve sonuç Sicaklik nesnesidir, konforlu_mu yoktur. Üçüncü satır C# statik metodu: SatisRaporu.Baslik() çağrısını derleyici Rapor.Baslik()'e bağlar, içerideki çağrı Rapor.Tur() olur ve sonuç Genel raporudur.</desc>
      <defs>
        <marker id="c308b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-start" x="16" y="18">Python, @classmethod</text>
      <rect class="n-strong" x="16" y="30" width="200" height="52" rx="6" />
      <text class="t-xs t-mono" x="116" y="49">OdaSicakligi</text>
      <text class="t-xs t-mono" x="116" y="66">.fahrenheitten(71.6)</text>
      <rect class="n" x="246" y="30" width="200" height="52" rx="6" />
      <text class="t-xs t-mono t-b" x="346" y="49">cls = OdaSicakligi</text>
      <text class="t-xs t-muted" x="346" y="66">çağrıdaki sınıf gelir</text>
      <rect class="n-tip" x="476" y="30" width="228" height="52" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="590" y="49">OdaSicakligi(22.0 °C)</text>
      <text class="t-xs t-on-tip" x="590" y="66">konforlu_mu() var</text>
      <path class="l" d="M216 56 H244" marker-end="url(#c308b-ah)" />
      <path class="l" d="M446 56 H474" marker-end="url(#c308b-ah)" />

      <text class="t-xs t-b t-start" x="16" y="112">Python, @staticmethod</text>
      <rect class="n-strong" x="16" y="124" width="200" height="52" rx="6" />
      <text class="t-xs t-mono" x="116" y="143">OdaSicakligi</text>
      <text class="t-xs t-mono" x="116" y="160">.fahrenheitten_statik(71.6)</text>
      <rect class="n" x="246" y="124" width="200" height="52" rx="6" />
      <text class="t-xs t-b" x="346" y="143">kodda sabit sınıf adı</text>
      <text class="t-xs t-mono t-muted" x="346" y="160">Sicaklik(...)</text>
      <rect class="n-warn" x="476" y="124" width="228" height="52" rx="6" />
      <text class="t-xs t-mono t-on-warn" x="590" y="143">Sicaklik(22.0 °C)</text>
      <text class="t-xs t-on-warn" x="590" y="160">konforlu_mu() yok</text>
      <path class="l" d="M216 150 H244" marker-end="url(#c308b-ah)" />
      <path class="l" d="M446 150 H474" marker-end="url(#c308b-ah)" />

      <text class="t-xs t-b t-start" x="16" y="206">C#, static</text>
      <rect class="n-strong" x="16" y="218" width="200" height="52" rx="6" />
      <text class="t-xs t-mono" x="116" y="244">SatisRaporu.Baslik()</text>
      <rect class="n" x="246" y="218" width="200" height="52" rx="6" />
      <text class="t-xs t-b" x="346" y="237">derleyici bağlar</text>
      <text class="t-xs t-mono t-muted" x="346" y="254">Rapor.Baslik(), Rapor.Tur()</text>
      <rect class="n-warn" x="476" y="218" width="228" height="52" rx="6" />
      <text class="t-xs t-mono t-on-warn" x="590" y="237">== Genel raporu ==</text>
      <text class="t-xs t-on-warn" x="590" y="254">SatisRaporu.Tur() kullanılmaz</text>
      <path class="l" d="M216 244 H244" marker-end="url(#c308b-ah)" />
      <path class="l" d="M446 244 H474" marker-end="url(#c308b-ah)" />
    </svg>
  </DiagramFrame>
</template>
