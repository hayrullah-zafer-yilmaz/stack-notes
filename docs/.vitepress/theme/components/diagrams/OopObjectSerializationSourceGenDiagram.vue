<template>
  <DiagramFrame caption="Serileştiricinin bir türü tanımasının iki yolu. Yansıma yolunda tür, ilk Serialize çağrısında çalışma anında incelenir ve üst veri önbelleğe alınır; yerel AOT ayarı (tek dosyalı programlarda varsayılan) bu yolu kapatır ve çağrı InvalidOperationException fırlatır. Kaynak üretimi yolunda derleyici, [JsonSerializable] ile listelenen türler için kodu derleme anında yazar; çalışma anında keşfedilecek bir şey kalmaz.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c408c-title c408c-desc">
      <title id="c408c-title">Yansıma tabanlı ve kaynak üretimli serileştirme</title>
      <desc id="c408c-desc">Kesikli dikey bir çizgi derleme anını çalışma anından ayırıyor. Üst şeritte yansıma yolu: kodunuz derleme anında yalnızca Serialize çağrısı içerir, çalışma anında tür yansımayla incelenir ve üst veri önbelleğe alınır; altında PublishAot açıkken bu yolun kapalı olduğunu söyleyen kırmızı bir kutu var. Alt şeritte kaynak üretimi yolu: derleme anında üretici kodu yazar, çalışma anında hazır üst veri kullanılır.</desc>
      <defs>
        <marker id="c408c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c408c-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="130" y="22">Derleme anı</text>
      <text class="t-sm t-b" x="480" y="22">Çalışma anı</text>
      <path class="l l-thin l-dash" d="M250 34 V290" />

      <text class="t-sm t-b t-start" x="20" y="52">Yansıma (varsayılan)</text>
      <rect class="n" x="20" y="64" width="210" height="52" rx="6" />
      <text class="t-sm" x="125" y="82">Kodunuz</text>
      <text class="t-xs t-mono" x="125" y="102">JsonSerializer.Serialize(urun)</text>

      <rect class="n" x="270" y="64" width="190" height="52" rx="6" />
      <text class="t-sm" x="365" y="82">Türü yansımayla incele</text>
      <text class="t-xs t-muted" x="365" y="102">özellikler, yapıcılar</text>

      <rect class="n-tip" x="500" y="64" width="200" height="52" rx="6" />
      <text class="t-sm t-on-tip" x="600" y="82">Üst veri önbellekte</text>
      <text class="t-xs t-on-tip" x="600" y="102">sonraki çağrılar kullanır</text>

      <path class="l" d="M230 90 H266" marker-end="url(#c408c-ah)" />
      <path class="l" d="M460 90 H496" marker-end="url(#c408c-ah)" />

      <rect class="n-danger" x="270" y="128" width="430" height="34" rx="6" />
      <text class="t-xs t-on-danger" x="485" y="145">PublishAot=true: bu yol kapalı → InvalidOperationException</text>

      <text class="t-sm t-b t-start" x="20" y="196">Kaynak üretimi (.NET 6)</text>
      <rect class="n-accent" x="20" y="208" width="210" height="64" rx="6" />
      <text class="t-sm t-on-accent" x="125" y="226">Kaynak üreticisi</text>
      <text class="t-xs t-mono t-on-accent" x="125" y="244">[JsonSerializable]</text>
      <text class="t-xs t-on-accent" x="125" y="261">serileştirme kodunu yazar</text>

      <rect class="n-tip" x="270" y="208" width="430" height="64" rx="6" />
      <text class="t-sm t-on-tip" x="485" y="226">Hazır üst veri</text>
      <text class="t-xs t-mono t-on-tip" x="485" y="244">UrunBaglami.Default.Urun</text>
      <text class="t-xs t-on-tip" x="485" y="261">yansıma yok; yerel AOT ve kırpma ile uyumlu</text>

      <path class="l-tip" d="M230 240 H266" marker-end="url(#c408c-ah-tip)" />
    </svg>
  </DiagramFrame>
</template>
