<template>
  <DiagramFrame caption="Az örnekli bir prompt'un parçaları. Talimat görevi söyler, örnekler biçimi ve izin verilen etiketleri gösterir, sorgu ise aynı kalıbın cevabı boş bırakılmış son satırıdır. Model bu boşluğu, örneklerdeki kalıba uyan bir devamla doldurur.">
    <svg viewBox="0 0 720 360" role="img" aria-labelledby="lme3-title lme3-desc">
      <title id="lme3-title">Az örnekli bir prompt'un anatomisi</title>
      <desc id="lme3-desc">Solda alt alta bir talimat kutusu, üç örnek kutusu ve bir sorgu kutusu vardır. Her örnek bir yorum satırı ve bir duygu satırından oluşur. Sorgunun duygu satırı boştur ve bir okla modelin ürettiği "Nötr" cevabına bağlanır. Sağdaki notlar her parçanın işini açıklar: talimat görevi söyler, örnekler biçimi ve etiket kümesini gösterir, son örnek cevabı kendi etiketine çekebilir.</desc>
      <defs>
        <marker id="lme3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lme3-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="20" width="410" height="44" rx="6" />
      <text class="t-sm t-start" x="36" y="42">Yorumun duygusunu Olumlu, Olumsuz ya da Nötr yaz.</text>

      <rect class="n" x="20" y="78" width="410" height="50" rx="6" />
      <text class="t-sm t-mono t-start" x="36" y="94">Yorum: Telefon iki günde geldi, pili çok iyi.</text>
      <text class="t-sm t-mono t-start t-b" x="36" y="114">Duygu: Olumlu</text>

      <rect class="n" x="20" y="138" width="410" height="50" rx="6" />
      <text class="t-sm t-mono t-start" x="36" y="154">Yorum: Fiyatına göre idare eder.</text>
      <text class="t-sm t-mono t-start t-b" x="36" y="174">Duygu: Nötr</text>

      <rect class="n" x="20" y="198" width="410" height="50" rx="6" />
      <text class="t-sm t-mono t-start" x="36" y="214">Yorum: Ekranda ölü piksel vardı.</text>
      <text class="t-sm t-mono t-start t-b" x="36" y="234">Duygu: Olumsuz</text>

      <rect class="n-info" x="20" y="268" width="300" height="70" rx="6" />
      <text class="t-sm t-mono t-start t-on-info" x="36" y="288">Yorum: Renk biraz farklı ama</text>
      <text class="t-sm t-mono t-start t-on-info" x="36" y="304">kumaşı kaliteli.</text>
      <text class="t-sm t-mono t-start t-b t-on-info" x="36" y="322">Duygu: ...</text>

      <path class="l-tip" d="M320 303 H346" marker-end="url(#lme3-ah-tip)" />
      <rect class="n-tip" x="350" y="281" width="80" height="44" rx="6" />
      <text class="t-b t-on-tip" x="390" y="303">Nötr</text>

      <path class="l-thin l" d="M440 42 H458" />
      <text class="t-sm t-b t-start" x="466" y="34">Talimat</text>
      <text class="t-sm t-muted t-start" x="466" y="52">görevi ve etiketleri söyler</text>

      <path class="l-thin l" d="M440 82 H450 V184 H440" />
      <path class="l-thin l" d="M450 133 H458" />
      <text class="t-sm t-b t-start" x="466" y="116">Örnekler</text>
      <text class="t-sm t-muted t-start" x="466" y="134">biçimi ve etiket kümesini</text>
      <text class="t-sm t-muted t-start" x="466" y="152">gösterir; denge önemli</text>

      <path class="l-thin l" d="M440 223 H458" />
      <text class="t-sm t-b t-start t-warn" x="466" y="206">Son örnek</text>
      <text class="t-sm t-muted t-start" x="466" y="224">cevabı kendi etiketine</text>
      <text class="t-sm t-muted t-start" x="466" y="242">çekebilir (yakınlık yanlılığı)</text>

      <path class="l-thin l" d="M440 303 H458" />
      <text class="t-sm t-b t-start" x="466" y="294">Sorgu ve cevap</text>
      <text class="t-sm t-muted t-start" x="466" y="312">model boş satırı tamamlar</text>
    </svg>
  </DiagramFrame>
</template>
