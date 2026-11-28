<template>
  <DiagramFrame caption="Görüntü anlayan bir LLM'in yaygın yapısı (LLaVA gibi modellerde). Görüntü önce bir görüntü kodlayıcıdan geçer ve parçalara karşılık gelen vektörlere dönüşür. Küçük bir bağdaştırıcı bu vektörleri LLM'in gömme vektörleriyle aynı boyuta getirir. Görsel token'lar metin token'larıyla tek bir diziye dizilir ve LLM cevabı her zamanki gibi token token üretir.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="lmb12-title lmb12-desc">
      <title id="lmb12-title">Çok modlu bir LLM'de görüntü ve metnin birleşmesi</title>
      <desc id="lmb12-desc">Üst şeritte görüntü, görüntü kodlayıcıya (ör. CLIP ViT) ve oradan bağdaştırıcıya gider. Alt şeritte metin, tokenizer'dan geçer. İki şerit tek bir dizide birleşir, dizi LLM'e girer ve LLM metin olarak cevap üretir.</desc>
      <defs>
        <marker id="lmb12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="40" width="100" height="56" rx="6" />
      <text class="t-b" x="70" y="60">Görüntü</text>
      <text class="t-xs t-muted" x="70" y="80">fiş fotoğrafı</text>
      <rect class="n-info" x="145" y="40" width="150" height="56" rx="6" />
      <text class="t-b t-on-info" x="220" y="60">Görüntü kodlayıcı</text>
      <text class="t-xs t-on-info" x="220" y="80">ör. CLIP ViT</text>
      <rect class="n-info" x="320" y="40" width="130" height="56" rx="6" />
      <text class="t-b t-on-info" x="385" y="60">Bağdaştırıcı</text>
      <text class="t-xs t-on-info" x="385" y="80">doğrusal katman</text>

      <rect class="n" x="20" y="150" width="100" height="56" rx="6" />
      <text class="t-b" x="70" y="170">Metin</text>
      <text class="t-xs t-muted" x="70" y="190">toplam kaç?</text>
      <rect class="n" x="145" y="150" width="150" height="56" rx="6" />
      <text class="t-b" x="220" y="170">Tokenizer</text>
      <text class="t-xs t-muted" x="220" y="190">metni parçalar</text>

      <rect class="n-accent" x="475" y="95" width="100" height="56" rx="6" />
      <text class="t-b t-on-accent" x="525" y="115">Tek dizi</text>
      <text class="t-xs t-on-accent" x="525" y="135">görsel + metin</text>

      <rect class="n-accent" x="600" y="95" width="100" height="56" rx="6" />
      <text class="t-b t-on-accent" x="650" y="115">LLM</text>
      <text class="t-xs t-on-accent" x="650" y="135">kod çözücü</text>

      <rect class="n-tip" x="600" y="196" width="100" height="50" rx="6" />
      <text class="t-b t-on-tip" x="650" y="214">Cevap</text>
      <text class="t-xs t-on-tip" x="650" y="232">metin olarak</text>

      <path class="l" d="M120 68 H141" marker-end="url(#lmb12-ah)" />
      <path class="l" d="M295 68 H316" marker-end="url(#lmb12-ah)" />
      <path class="l" d="M450 68 H525 V91" marker-end="url(#lmb12-ah)" />
      <path class="l" d="M120 178 H141" marker-end="url(#lmb12-ah)" />
      <path class="l" d="M295 178 H525 V155" marker-end="url(#lmb12-ah)" />
      <path class="l" d="M575 123 H596" marker-end="url(#lmb12-ah)" />
      <path class="l" d="M650 151 V192" marker-end="url(#lmb12-ah)" />
      <text class="t-xs t-muted" x="410" y="166">metin token'ları</text>
      <text class="t-xs t-muted" x="505" y="56">görsel token'lar</text>

      <text class="t-xs t-muted" x="360" y="264">Görsel token'lar, metin token'larıyla aynı uzunlukta vektörlere çevrilir; LLM ikisini aynı dizide işler.</text>
    </svg>
  </DiagramFrame>
</template>
