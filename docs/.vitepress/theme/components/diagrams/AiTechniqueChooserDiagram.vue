<template>
  <DiagramFrame caption="Bu bölümdeki teknikler arasında ilk seçim için bir soru akışı. Sorular yukarıdan aşağı sorulur; ilk evet cevabı sağdaki tekniğe götürür. Gerçek problemler çoğu zaman birden çok tekniği birlikte gerektirir, bu yüzden akış kesin bir kural değil, bir başlangıç noktasıdır.">
    <svg viewBox="0 0 720 430" role="img" aria-labelledby="yzf8-title yzf8-desc">
      <title id="yzf8-title">Problem çözme tekniği seçmek için soru akışı</title>
      <desc id="yzf8-desc">Solda alt alta beş soru kutusu vardır. Her sorudan sağa giden evet oku bir teknik kutusuna, aşağı giden hayır oku bir sonraki soruya gider. Sorular ve teknikler sırayla: çok örnek varsa makine öğrenmesi; sonuç bir eylem dizisiyse arama ya da planlama; değer ataması aranıyorsa kısıt sağlama; belirsizlik ya da rakip varsa karar verme; bilgi eğer ise kuralları halindeyse kural tabanlı sistem. Beşinci sorudan hayır cevabı, problemi yeniden tanımlamayı öneren bir kutuya gider.</desc>
      <defs>
        <marker id="yzf8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzf8-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="20" width="380" height="44" rx="6" />
      <text class="t-sm" x="210" y="42">Kural yazılamıyor ama çok örnek mi var?</text>
      <rect class="n" x="20" y="90" width="380" height="44" rx="6" />
      <text class="t-sm" x="210" y="112">Sonuç uygulanacak bir eylem dizisi mi?</text>
      <rect class="n" x="20" y="160" width="380" height="44" rx="6" />
      <text class="t-sm" x="210" y="182">Kurallara uyan bir değer ataması mı aranıyor?</text>
      <rect class="n" x="20" y="230" width="380" height="44" rx="6" />
      <text class="t-sm" x="210" y="252">Sonuçlar belirsiz mi ya da bir rakip mi var?</text>
      <rect class="n" x="20" y="300" width="380" height="44" rx="6" />
      <text class="t-sm" x="210" y="322">Bilgi "eğer ... ise ..." kuralları halinde mi?</text>
      <rect class="n-warn" x="20" y="370" width="380" height="44" rx="6" />
      <text class="t-sm t-on-warn" x="210" y="392">Problemi yeniden tanımlayın ya da parçalara bölün</text>

      <path class="l" d="M210 64 V86" marker-end="url(#yzf8-ah)" />
      <path class="l" d="M210 134 V156" marker-end="url(#yzf8-ah)" />
      <path class="l" d="M210 204 V226" marker-end="url(#yzf8-ah)" />
      <path class="l" d="M210 274 V296" marker-end="url(#yzf8-ah)" />
      <path class="l" d="M210 344 V366" marker-end="url(#yzf8-ah)" />
      <text class="t-xs t-muted t-start" x="218" y="75">hayır</text>
      <text class="t-xs t-muted t-start" x="218" y="145">hayır</text>
      <text class="t-xs t-muted t-start" x="218" y="215">hayır</text>
      <text class="t-xs t-muted t-start" x="218" y="285">hayır</text>
      <text class="t-xs t-muted t-start" x="218" y="355">hayır</text>

      <path class="l-tip" d="M400 42 H476" marker-end="url(#yzf8-ah-tip)" />
      <path class="l-tip" d="M400 112 H476" marker-end="url(#yzf8-ah-tip)" />
      <path class="l-tip" d="M400 182 H476" marker-end="url(#yzf8-ah-tip)" />
      <path class="l-tip" d="M400 252 H476" marker-end="url(#yzf8-ah-tip)" />
      <path class="l-tip" d="M400 322 H476" marker-end="url(#yzf8-ah-tip)" />
      <text class="t-xs t-tip" x="438" y="32">evet</text>
      <text class="t-xs t-tip" x="438" y="102">evet</text>
      <text class="t-xs t-tip" x="438" y="172">evet</text>
      <text class="t-xs t-tip" x="438" y="242">evet</text>
      <text class="t-xs t-tip" x="438" y="312">evet</text>

      <rect class="n-tip" x="480" y="20" width="220" height="44" rx="6" />
      <text class="t-b t-on-tip" x="590" y="35">Makine öğrenmesi</text>
      <text class="t-xs t-on-tip" x="590" y="53">örneklerden model kur</text>
      <rect class="n-tip" x="480" y="90" width="220" height="44" rx="6" />
      <text class="t-b t-on-tip" x="590" y="105">Arama ya da planlama</text>
      <text class="t-xs t-on-tip" x="590" y="123">BFS, A*, STRIPS</text>
      <rect class="n-tip" x="480" y="160" width="220" height="44" rx="6" />
      <text class="t-b t-on-tip" x="590" y="175">Kısıt sağlama</text>
      <text class="t-xs t-on-tip" x="590" y="193">geri izleme, AC-3</text>
      <rect class="n-tip" x="480" y="230" width="220" height="44" rx="6" />
      <text class="t-b t-on-tip" x="590" y="245">Karar verme</text>
      <text class="t-xs t-on-tip" x="590" y="263">beklenen fayda, minimax</text>
      <rect class="n-tip" x="480" y="300" width="220" height="44" rx="6" />
      <text class="t-b t-on-tip" x="590" y="315">Kural tabanlı sistem</text>
      <text class="t-xs t-on-tip" x="590" y="333">ileri ve geri zincirleme</text>
    </svg>
  </DiagramFrame>
</template>
