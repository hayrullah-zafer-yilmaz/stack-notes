<template>
  <DiagramFrame caption="Bir eğitim adımı. Model bir metin parçasının devamı için olasılıklar verir. Kayıp, doğru devama verilen olasılık küçükse büyüktür. Gradyan, her ağırlığın kaybı azaltmak için hangi yöne itilmesi gerektiğini söyler. Ağırlıklar biraz değişir ve döngü bir sonraki metin parçasıyla tekrarlanır.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="lmm2-title lmm2-desc">
      <title id="lmm2-title">Ön eğitimde tek bir eğitim adımı</title>
      <desc id="lmm2-desc">Dört kutu soldan sağa: girdi metni, modelin tahmin ettiği olasılıklar, kayıp ve gradyan adımı. Son kutudan ilk kutuya geri dönen bir ok, döngünün milyonlarca kez tekrarlandığını gösterir.</desc>
      <defs>
        <marker id="lmm2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmm2-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="30" width="150" height="100" rx="6" />
      <text class="t-sm t-b" x="95" y="50">1. Girdi</text>
      <text class="t-xs" x="95" y="74">Ankara Türkiye'nin</text>
      <text class="t-xs t-muted" x="95" y="94">metindeki devamı:</text>
      <text class="t-xs t-b" x="95" y="112">başkentidir</text>

      <rect class="n-info" x="196" y="30" width="150" height="100" rx="6" />
      <text class="t-sm t-b t-on-info" x="271" y="50">2. Tahmin</text>
      <text class="t-xs t-on-info" x="271" y="74">başkentidir 0.30</text>
      <text class="t-xs t-on-info" x="271" y="93">denizidir 0.49</text>
      <text class="t-xs t-on-info" x="271" y="112">dağıdır 0.22</text>

      <rect class="n-warn" x="372" y="30" width="150" height="100" rx="6" />
      <text class="t-sm t-b t-on-warn" x="447" y="50">3. Kayıp</text>
      <text class="t-xs t-on-warn" x="447" y="74">−log(0.30) ≈ 1.22</text>
      <text class="t-xs t-on-warn" x="447" y="93">doğru devama az</text>
      <text class="t-xs t-on-warn" x="447" y="112">olasılık verildi</text>

      <rect class="n-accent" x="548" y="30" width="150" height="100" rx="6" />
      <text class="t-sm t-b t-on-accent" x="623" y="50">4. Gradyan adımı</text>
      <text class="t-xs t-on-accent" x="623" y="74">her ağırlığı kaybı</text>
      <text class="t-xs t-on-accent" x="623" y="93">azaltan yöne</text>
      <text class="t-xs t-on-accent" x="623" y="112">biraz it</text>

      <path class="l" d="M170 80 H192" marker-end="url(#lmm2-ah)" />
      <path class="l" d="M346 80 H368" marker-end="url(#lmm2-ah)" />
      <path class="l" d="M522 80 H544" marker-end="url(#lmm2-ah)" />

      <path class="l-accent" d="M623 130 V176 H95 V134" marker-end="url(#lmm2-ah-accent)" />
      <text class="t-xs t-accent" x="359" y="192">bir sonraki metin parçasıyla tekrar: milyonlarca adım</text>

      <text class="t-xs t-muted" x="359" y="222">Sayılar sayfadaki Python örneğinin ilk adımından alınmıştır ve uydurmadır.</text>
    </svg>
  </DiagramFrame>
</template>
