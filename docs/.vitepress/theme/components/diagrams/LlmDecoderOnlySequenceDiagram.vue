<template>
  <DiagramFrame caption="Yalnızca kod çözücü bir modelde istem ve cevap tek bir token dizisidir. Her konum bir sonraki token'ı tahmin eder: hedef satırı, girdi satırının bir sola kaydırılmış halidir. Eğitimde yedi konumun hepsi aynı anda tahmin yapar ve hepsinden ders çıkar. Kullanımda yalnızca son konumun tahmini alınır, dizinin sonuna eklenir ve işlem tekrarlanır.">
    <svg viewBox="0 0 720 236" role="img" aria-labelledby="lmj9-title lmj9-desc">
      <title id="lmj9-title">Tek dizide istem ve cevap, her konumda sonraki token hedefi</title>
      <desc id="lmj9-desc">Üst satırda girdi token'ları: Soru, Türkiye'nin, başkenti, neresi, Cevap (istem) ve Ankara, nokta (cevap). Her kutudan aşağı bir ok iner. Alt satırda hedefler: bir sonraki token, en sonda son işareti.</desc>
      <defs>
        <marker id="lmj9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-info" d="M112 40 V32 H536 V40" />
      <text class="t-xs t-info" x="324" y="22">istem (prompt)</text>
      <path class="l-tip" d="M542 40 V32 H708 V40" />
      <text class="t-xs t-tip" x="625" y="22">modelin yazdığı cevap</text>
      <text class="t-sm t-b t-end" x="100" y="63">girdi</text>
      <text class="t-sm t-b t-end" x="100" y="141">hedef</text>
      <rect class="n-info" x="112" y="46" width="80" height="34" rx="5" />
      <text class="t-xs t-b t-on-info" x="152" y="63">Soru:</text>
      <path class="l" d="M152 80 V120" marker-end="url(#lmj9-ah)" />
      <rect class="n-info" x="198" y="46" width="80" height="34" rx="5" />
      <text class="t-xs t-b t-on-info" x="238" y="63">Türkiye'nin</text>
      <path class="l" d="M238 80 V120" marker-end="url(#lmj9-ah)" />
      <rect class="n-info" x="284" y="46" width="80" height="34" rx="5" />
      <text class="t-xs t-b t-on-info" x="324" y="63">başkenti</text>
      <path class="l" d="M324 80 V120" marker-end="url(#lmj9-ah)" />
      <rect class="n-info" x="370" y="46" width="80" height="34" rx="5" />
      <text class="t-xs t-b t-on-info" x="410" y="63">neresi?</text>
      <path class="l" d="M410 80 V120" marker-end="url(#lmj9-ah)" />
      <rect class="n-info" x="456" y="46" width="80" height="34" rx="5" />
      <text class="t-xs t-b t-on-info" x="496" y="63">Cevap:</text>
      <path class="l" d="M496 80 V120" marker-end="url(#lmj9-ah)" />
      <rect class="n-tip" x="542" y="46" width="80" height="34" rx="5" />
      <text class="t-xs t-b t-on-tip" x="582" y="63">Ankara</text>
      <path class="l" d="M582 80 V120" marker-end="url(#lmj9-ah)" />
      <rect class="n-tip" x="628" y="46" width="80" height="34" rx="5" />
      <text class="t-xs t-b t-on-tip" x="668" y="63">.</text>
      <path class="l" d="M668 80 V120" marker-end="url(#lmj9-ah)" />
      <rect class="n-plain" x="112" y="124" width="80" height="34" rx="5" />
      <text class="t-xs" x="152" y="141">Türkiye'nin</text>
      <rect class="n-plain" x="198" y="124" width="80" height="34" rx="5" />
      <text class="t-xs" x="238" y="141">başkenti</text>
      <rect class="n-plain" x="284" y="124" width="80" height="34" rx="5" />
      <text class="t-xs" x="324" y="141">neresi?</text>
      <rect class="n-plain" x="370" y="124" width="80" height="34" rx="5" />
      <text class="t-xs" x="410" y="141">Cevap:</text>
      <rect class="n-plain" x="456" y="124" width="80" height="34" rx="5" />
      <text class="t-xs" x="496" y="141">Ankara</text>
      <rect class="n-plain" x="542" y="124" width="80" height="34" rx="5" />
      <text class="t-xs" x="582" y="141">.</text>
      <rect class="n-plain" x="628" y="124" width="80" height="34" rx="5" />
      <text class="t-xs" x="668" y="141">&lt;son&gt;</text>
      <text class="t-xs t-muted t-start" x="112" y="188">Eğitimde: yedi konumun hepsi aynı anda tahmin yapar; her biri kayba katkı verir.</text>
      <text class="t-xs t-muted t-start" x="112" y="210">Kullanımda: yalnızca son konumun tahmini alınır, dizinin sonuna eklenir, döngü sürer.</text>
    </svg>
  </DiagramFrame>
</template>
