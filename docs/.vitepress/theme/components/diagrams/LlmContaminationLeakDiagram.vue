<template>
  <DiagramFrame caption="Bir kıyaslama testinin eğitim verisine sızma yolu. Yayımlanan sorular web'e kopyalanır, tarayıcılar bu sayfaları toplar ve filtreler onları ayırt edemezse eğitim verisine girer. Model soruları önceden görmüş olduğu için puanı gerçek yeteneğinden yüksek çıkar. En etkili önlem, eğitimden önce test sorularıyla örtüşen metni bulup atmaktır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lmn7-title lmn7-desc">
      <title id="lmn7-title">Veri kirlenmesinin yolu</title>
      <desc id="lmn7-desc">Üst sırada soldan sağa: test yayımlanır, web'e kopyalanır, tarayıcı toplar. Alt sırada sağdan sola: eğitim verisinde, model görür, puan şişer. En altta, eğitim verisi kutusuna yukarı doğru ok çizen bir önlem kutusu vardır: eğitim verisinde test n-gram'larını ara ve at.</desc>
      <defs>
        <marker id="lmn7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmn7-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="30" y="30" width="200" height="64" rx="6" />
      <text class="t-b" x="130" y="52">Test yayımlanır</text>
      <text class="t-xs t-muted" x="130" y="74">sorular ve cevaplar açık</text>

      <rect class="n" x="260" y="30" width="200" height="64" rx="6" />
      <text class="t-b" x="360" y="52">Web'e kopyalanır</text>
      <text class="t-xs t-muted" x="360" y="74">forum, blog, kod deposu</text>

      <rect class="n" x="490" y="30" width="200" height="64" rx="6" />
      <text class="t-b" x="590" y="52">Tarayıcı toplar</text>
      <text class="t-xs t-muted" x="590" y="74">ör. Common Crawl taraması</text>

      <path class="l" d="M230 62 H256" marker-end="url(#lmn7-ah)" />
      <path class="l" d="M460 62 H486" marker-end="url(#lmn7-ah)" />
      <path class="l" d="M590 94 V146" marker-end="url(#lmn7-ah)" />

      <rect class="n-warn" x="490" y="150" width="200" height="64" rx="6" />
      <text class="t-b t-on-warn" x="590" y="172">Eğitim verisinde</text>
      <text class="t-xs t-on-warn" x="590" y="194">filtrelerden sızar</text>

      <rect class="n-warn" x="260" y="150" width="200" height="64" rx="6" />
      <text class="t-b t-on-warn" x="360" y="172">Model görür</text>
      <text class="t-xs t-on-warn" x="360" y="194">soru ve cevabı ezberleyebilir</text>

      <rect class="n-danger" x="30" y="150" width="200" height="64" rx="6" />
      <text class="t-b t-on-danger" x="130" y="172">Puan şişer</text>
      <text class="t-xs t-on-danger" x="130" y="194">gerçek yetenek ölçülmez</text>

      <path class="l" d="M490 182 H464" marker-end="url(#lmn7-ah)" />
      <path class="l" d="M260 182 H234" marker-end="url(#lmn7-ah)" />

      <rect class="n-tip" x="250" y="246" width="440" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="470" y="266">Önlem: eğitim verisinde test n-gram'larını ara ve at</text>
      <path class="l-tip" d="M640 246 V218" marker-end="url(#lmn7-ah-tip)" />
    </svg>
  </DiagramFrame>
</template>
