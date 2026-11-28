<template>
  <DiagramFrame caption="Bir RAG cevabında dört metin vardır: soru, getirilen bağlam, cevap ve test kümesindeki etiketler. Her ölçü bu metinlerden ikisini karşılaştırır. Mavi kesik çizgili ölçüler etiket istemez ve canlı trafikte de çalışabilir; turuncu olanlar referans cevap ya da ilgili parça etiketleri ister ve yalnızca test kümesinde hesaplanır.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="r13a-title r13a-desc">
      <title id="r13a-title">RAG hattında ne nerede ölçülür?</title>
      <desc id="r13a-desc">Üstte soldan sağa soru, getirici, bağlam, LLM ve cevap kutuları. Soru ile cevap arasında cevap ilgisi, soru ile bağlam arasında bağlam ilgisi, bağlam ile cevap arasında dayanaklılık ve atıf doğruluğu ölçülür. Altta test kümesinden gelen ilgili parçalar ve referans cevap kutuları var; bağlam ilgili parçalarla getirme ölçüleri, cevap referans cevapla doğruluk ölçüsü üzerinden karşılaştırılır.</desc>
      <defs>
        <marker id="r13a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-info l-dash" d="M75 52 V28 H645 V52" />
      <text class="t-xs t-b t-info" x="360" y="18">cevap ilgisi: soru ↔ cevap</text>

      <rect class="n" x="20" y="52" width="110" height="50" rx="8" />
      <text class="t-sm t-b" x="75" y="70">Soru</text>
      <text class="t-xs t-muted" x="75" y="88">kullanıcıdan</text>

      <path class="l" d="M130 77 H156" marker-end="url(#r13a-ah)" />

      <rect class="n-info" x="160" y="52" width="110" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="215" y="70">Getirici</text>
      <text class="t-xs t-on-info" x="215" y="88">arama</text>

      <path class="l" d="M270 77 H296" marker-end="url(#r13a-ah)" />

      <rect class="n" x="300" y="52" width="120" height="50" rx="8" />
      <text class="t-sm t-b" x="360" y="70">Bağlam</text>
      <text class="t-xs t-muted" x="360" y="88">ilk k parça</text>

      <path class="l" d="M420 77 H446" marker-end="url(#r13a-ah)" />

      <rect class="n-accent" x="450" y="52" width="110" height="50" rx="8" />
      <text class="t-sm t-b t-on-accent" x="505" y="70">LLM</text>
      <text class="t-xs t-on-accent" x="505" y="88">üretim</text>

      <path class="l" d="M560 77 H586" marker-end="url(#r13a-ah)" />

      <rect class="n" x="590" y="52" width="110" height="50" rx="8" />
      <text class="t-sm t-b" x="645" y="70">Cevap</text>
      <text class="t-xs t-muted" x="645" y="88">atıflı metin</text>

      <path class="l-info l-dash" d="M75 102 V130 H320 V102" />
      <text class="t-xs t-b t-info" x="197" y="146">bağlam ilgisi</text>
      <text class="t-xs t-muted" x="197" y="162">soru ↔ bağlam</text>

      <path class="l-info l-dash" d="M400 102 V180 H625 V102" />
      <text class="t-xs t-b t-info" x="512" y="196">dayanaklılık, atıf doğruluğu</text>
      <text class="t-xs t-muted" x="512" y="212">bağlam ↔ cevap</text>

      <path class="l-warn l-dash" d="M360 102 V250" />
      <text class="t-xs t-b t-warn t-start" x="368" y="232">recall@k, MRR, nDCG</text>

      <path class="l-warn l-dash" d="M665 102 V250" />
      <text class="t-xs t-b t-warn t-end" x="657" y="232">cevap doğruluğu</text>

      <rect class="n-ghost" x="290" y="250" width="140" height="50" rx="8" />
      <text class="t-sm t-b" x="360" y="268">İlgili parçalar</text>
      <text class="t-xs t-warn" x="360" y="286">test kümesi etiketi</text>

      <rect class="n-ghost" x="580" y="250" width="130" height="50" rx="8" />
      <text class="t-sm t-b" x="645" y="268">Referans cevap</text>
      <text class="t-xs t-warn" x="645" y="286">test kümesi etiketi</text>

      <text class="t-xs t-muted t-start" x="20" y="262">mavi: etiket gerekmez</text>
      <text class="t-xs t-muted t-start" x="20" y="280">turuncu: etiket gerekir</text>
    </svg>
  </DiagramFrame>
</template>
