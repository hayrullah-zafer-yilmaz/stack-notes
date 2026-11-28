<template>
  <DiagramFrame caption="Muz, goril ve orman. İstenen tek şey KdvliTutar hesabıydı. Ama bu metot FaturaHesaplayici nesnesinin içinde ve o nesne yapıcısında bir veritabanı ve bir e-posta bağlantısı istiyor; onların da kendi bağımlılıkları var. Sağda aynı hesap saf bir fonksiyon olarak duruyor: yalnızca tutarı ve oranı alıyor, başka hiçbir şeye ihtiyaç duymuyor.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="opc2-title opc2-desc">
      <title id="opc2-title">Bir hesaplama için bütün bağımlılık ağacını kurmak</title>
      <desc id="opc2-desc">Solda iç içe üç bölge var. En içte muz olarak KdvliTutar metodu, onu saran goril olarak FaturaHesaplayici sınıfı, en dışta orman olarak Veritabani, EpostaGonderici, ağ bağlantısı ve sunucu ayarları. Sağda tek bir kutu: Fatura.KdvliTutar fonksiyonu, girdileri tutar ve oran, çıktısı KDV'li tutar.</desc>
      <defs>
        <marker id="opc2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-warn" x="20" y="20" width="440" height="280" rx="10" />
      <text class="t-b t-on-warn t-start" x="36" y="42">Orman: yapıcının istediği her şey</text>

      <rect class="n" x="36" y="62" width="130" height="40" rx="6" />
      <text class="t-sm t-mono" x="101" y="82">Veritabani</text>
      <rect class="n" x="176" y="62" width="150" height="40" rx="6" />
      <text class="t-sm t-mono" x="251" y="82">EpostaGonderici</text>
      <rect class="n" x="336" y="62" width="108" height="40" rx="6" />
      <text class="t-xs" x="390" y="82">sunucu ayarları</text>
      <rect class="n" x="36" y="250" width="130" height="36" rx="6" />
      <text class="t-xs" x="101" y="268">ağ bağlantısı</text>
      <rect class="n" x="314" y="250" width="130" height="36" rx="6" />
      <text class="t-xs" x="379" y="268">kimlik bilgileri</text>

      <rect class="n-strong" x="96" y="118" width="288" height="120" rx="8" />
      <text class="t-b t-start" x="112" y="138">Goril: FaturaHesaplayici</text>
      <text class="t-xs t-muted t-start" x="112" y="158">alanlar: veritabani, eposta</text>

      <rect class="n-tip" x="140" y="174" width="200" height="48" rx="6" />
      <text class="t-sm t-b t-on-tip" x="240" y="190">Muz: KdvliTutar</text>
      <text class="t-xs t-on-tip" x="240" y="208">tutar × (1 + oran)</text>

      <path class="l" d="M470 160 H520" marker-end="url(#opc2-ah)" />
      <text class="t-xs t-muted" x="495" y="146">ayır</text>

      <rect class="n-tip" x="528" y="110" width="172" height="100" rx="8" />
      <text class="t-sm t-b t-on-tip" x="614" y="132">Fatura.KdvliTutar</text>
      <text class="t-xs t-on-tip" x="614" y="156">girdi: tutar, oran</text>
      <text class="t-xs t-on-tip" x="614" y="174">çıktı: KDV'li tutar</text>
      <text class="t-xs t-on-tip" x="614" y="192">bağımlılık: yok</text>
    </svg>
  </DiagramFrame>
</template>
