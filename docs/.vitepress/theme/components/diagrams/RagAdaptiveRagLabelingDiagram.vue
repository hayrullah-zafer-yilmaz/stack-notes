<template>
  <DiagramFrame caption="Sınıflandırıcının eğitim etiketleri elle yazılmaz. Her eğitim sorusu üç stratejiyle de cevaplanır ve cevaplar doğru cevapla karşılaştırılır. Doğru cevap veren en basit strateji sorunun etiketi olur. Hiçbir strateji doğru cevap veremezse, sorunun geldiği veri kümesinin türüne bakılır: tek adımlı bir veri kümesinden geliyorsa B, çok adımlı bir veri kümesinden geliyorsa C.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="r10f-title r10f-desc">
      <title id="r10f-title">Uyarlanabilir RAG'de eğitim etiketlerinin otomatik toplanması</title>
      <desc id="r10f-desc">Solda eğitim sorusu kutusu. Üç ok üç strateji kutusuna gider: getirmesiz, tek adımlı, çok adımlı. Üç kutudan çıkan oklar cevap doğru mu kutusunda birleşir. Oradan etiket kuralı kutusuna geçilir; kural, doğru cevap veren en basit stratejinin etiketini, hiçbiri doğru değilse veri kümesinin türünü seçer.</desc>
      <defs>
        <marker id="r10f-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="14" y="95" width="112" height="50" rx="8" />
      <text class="t-sm t-b" x="70" y="114">Eğitim</text>
      <text class="t-sm t-b" x="70" y="130">sorusu</text>

      <path class="l" d="M126 112 L158 52" marker-end="url(#r10f-ah)" />
      <path class="l" d="M126 120 H158" marker-end="url(#r10f-ah)" />
      <path class="l" d="M126 128 L158 188" marker-end="url(#r10f-ah)" />

      <rect class="n-tip" x="160" y="32" width="150" height="40" rx="8" />
      <text class="t-xs t-b t-on-tip" x="235" y="52">getirmesiz</text>
      <rect class="n-info" x="160" y="100" width="150" height="40" rx="8" />
      <text class="t-xs t-b t-on-info" x="235" y="120">tek adımlı</text>
      <rect class="n-warn" x="160" y="168" width="150" height="40" rx="8" />
      <text class="t-xs t-b t-on-warn" x="235" y="188">çok adımlı</text>

      <path class="l" d="M310 52 L344 108" marker-end="url(#r10f-ah)" />
      <path class="l" d="M310 120 H344" marker-end="url(#r10f-ah)" />
      <path class="l" d="M310 188 L344 132" marker-end="url(#r10f-ah)" />

      <rect class="n-plain" x="346" y="82" width="126" height="76" rx="8" />
      <text class="t-sm t-b" x="409" y="104">Cevap doğru mu?</text>
      <text class="t-xs t-muted" x="409" y="126">altın cevapla</text>
      <text class="t-xs t-muted" x="409" y="142">karşılaştır</text>

      <path class="l" d="M472 120 H496" marker-end="url(#r10f-ah)" />

      <rect class="n-accent" x="498" y="30" width="208" height="180" rx="8" />
      <text class="t-sm t-b t-on-accent" x="602" y="52">Etiket kuralı</text>
      <text class="t-xs t-on-accent t-start" x="510" y="82">getirmesiz doğru → A</text>
      <text class="t-xs t-on-accent t-start" x="510" y="104">değilse tek adımlı doğru → B</text>
      <text class="t-xs t-on-accent t-start" x="510" y="126">değilse çok adımlı doğru → C</text>
      <text class="t-xs t-on-accent t-start" x="510" y="156">hiçbiri doğru değilse:</text>
      <text class="t-xs t-on-accent t-start" x="510" y="176">tek adımlı veri kümesi → B</text>
      <text class="t-xs t-on-accent t-start" x="510" y="196">çok adımlı veri kümesi → C</text>
    </svg>
  </DiagramFrame>
</template>
