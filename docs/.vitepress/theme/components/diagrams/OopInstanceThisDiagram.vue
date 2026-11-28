<template>
  <DiagramFrame caption="Metodun kodu sınıfta bir kez bulunur; veriler her örnekte ayrıdır. ayse.PuanEkle(10) çağrısında aynı kod this olarak ayse ile, mert.PuanEkle(3) çağrısında mert ile çalışır. Metot hangi örneğin _puan alanını değiştireceğini this sayesinde bilir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="opd7-title opd7-desc">
      <title id="opd7-title">Tek metot kodu, iki örnek ve this</title>
      <desc id="opd7-desc">Üstte Oyuncu sınıfının PuanEkle metodu kutusu var; metot kodu bir kez bulunur. Altta iki örnek kutusu var: ayse, puanı 15; mert, puanı 3. ayse kutusundan metoda ayse.PuanEkle(10) çağrısı çıkıyor ve yanında this eşittir ayse yazıyor. mert kutusundan metoda mert.PuanEkle(3) çağrısı çıkıyor ve yanında this eşittir mert yazıyor.</desc>
      <defs>
        <marker id="opd7-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opd7-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="190" y="16" width="340" height="88" rx="6" />
      <text class="t-xs t-muted" x="360" y="34">Oyuncu sınıfı: metot kodu bir kez</text>
      <text class="t-xs t-mono" x="360" y="60">void PuanEkle(int puan)</text>
      <text class="t-xs t-mono" x="360" y="82">{ this._puan += puan; }</text>

      <path class="l-accent" d="M180 196 V140 H300 V108" marker-end="url(#opd7-aha)" />
      <text class="t-xs t-mono t-end" x="172" y="166">ayse.PuanEkle(10)</text>
      <text class="t-xs t-accent t-start" x="190" y="166">this = ayse</text>

      <path class="l-info" d="M540 196 V140 H420 V108" marker-end="url(#opd7-ahi)" />
      <text class="t-xs t-mono t-start" x="548" y="166">mert.PuanEkle(3)</text>
      <text class="t-xs t-info t-end" x="530" y="166">this = mert</text>

      <rect class="n-accent" x="60" y="196" width="240" height="76" rx="6" />
      <text class="t-sm t-b t-on-accent" x="180" y="220">ayse örneği</text>
      <text class="t-xs t-mono t-on-accent" x="180" y="248">Ad = Ayşe, _puan = 15</text>

      <rect class="n-info" x="420" y="196" width="240" height="76" rx="6" />
      <text class="t-sm t-b t-on-info" x="540" y="220">mert örneği</text>
      <text class="t-xs t-mono t-on-info" x="540" y="248">Ad = Mert, _puan = 3</text>
    </svg>
  </DiagramFrame>
</template>
