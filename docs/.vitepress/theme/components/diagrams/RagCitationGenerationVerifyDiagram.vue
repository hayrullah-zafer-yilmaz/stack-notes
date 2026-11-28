<template>
  <DiagramFrame caption="Atıfları kodla doğrulama hattı. Cevap cümlelere, kimliklere ve alıntılara ayrılır. Her atıf üç denetimden geçer: kimlik bu isteğin bağlamında var mı, alıntı o parçada (normalleştirildikten sonra) birebir geçiyor mu, cümle alıntıyla destekleniyor mu. İlk iki denetim kesin sonuç verir; üçüncüsü bir yaklaşımdır ve bir NLI modeli ya da LLM değerlendiricisiyle güçlendirilir. Geçemeyen cümleler ya cevaptan çıkarılır ya da modelden düzeltme istenir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r03e-title r03e-desc">
      <title id="r03e-title">Atıf doğrulama hattı</title>
      <desc id="r03e-desc">Soldan sağa: model cevabı, ayrıştırma, kimlik bağlamda mı denetimi, alıntı parçada mı denetimi, destek var mı denetimi ve geçerli atıf kutusu. Üç denetim kutusunun her birinden aşağıya bir hayır oku iner: geçersiz kimlik, alıntı yok ve zayıf destek kutularına. Bu üç kutu en alttaki çıkar ya da yeniden iste kutusunda birleşir.</desc>
      <defs>
        <marker id="r03e-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="30" width="100" height="56" rx="8" />
      <text class="t-sm t-b" x="60" y="50">Model</text>
      <text class="t-xs t-muted" x="60" y="68">cevabı</text>

      <path class="l" d="M110 58 H126" marker-end="url(#r03e-ah)" />
      <rect class="n-info" x="130" y="30" width="100" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="180" y="50">Ayrıştır</text>
      <text class="t-xs t-on-info" x="180" y="68">cümle, kimlik</text>

      <path class="l" d="M230 58 H246" marker-end="url(#r03e-ah)" />
      <rect class="n-warn" x="250" y="30" width="110" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="305" y="50">Kimlik</text>
      <text class="t-xs t-on-warn" x="305" y="68">bağlamda mı?</text>

      <path class="l" d="M360 58 H376" marker-end="url(#r03e-ah)" />
      <rect class="n-warn" x="380" y="30" width="110" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="435" y="50">Alıntı</text>
      <text class="t-xs t-on-warn" x="435" y="68">parçada mı?</text>

      <path class="l" d="M490 58 H506" marker-end="url(#r03e-ah)" />
      <rect class="n-warn" x="510" y="30" width="100" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="560" y="50">Destek</text>
      <text class="t-xs t-on-warn" x="560" y="68">var mı?</text>

      <path class="l" d="M610 58 H626" marker-end="url(#r03e-ah)" />
      <rect class="n-tip" x="630" y="30" width="80" height="56" rx="8" />
      <text class="t-sm t-b t-on-tip" x="670" y="50">Geçerli</text>
      <text class="t-xs t-on-tip" x="670" y="68">atıf</text>

      <text class="t-xs t-tip" x="368" y="20">evet</text>
      <text class="t-xs t-tip" x="498" y="20">evet</text>
      <text class="t-xs t-tip" x="618" y="20">evet</text>

      <path class="l" d="M305 86 V126" marker-end="url(#r03e-ah)" />
      <path class="l" d="M435 86 V126" marker-end="url(#r03e-ah)" />
      <path class="l" d="M560 86 V126" marker-end="url(#r03e-ah)" />
      <text class="t-xs t-danger t-start" x="311" y="106">hayır</text>
      <text class="t-xs t-danger t-start" x="441" y="106">hayır</text>
      <text class="t-xs t-danger t-start" x="566" y="106">hayır</text>

      <rect class="n-danger" x="250" y="130" width="110" height="40" rx="8" />
      <text class="t-sm t-on-danger" x="305" y="150">geçersiz kimlik</text>
      <rect class="n-danger" x="380" y="130" width="110" height="40" rx="8" />
      <text class="t-sm t-on-danger" x="435" y="150">alıntı yok</text>
      <rect class="n-danger" x="510" y="130" width="100" height="40" rx="8" />
      <text class="t-sm t-on-danger" x="560" y="150">zayıf destek</text>

      <path class="l l-thin" d="M305 170 V196 H430" />
      <path class="l l-thin" d="M560 170 V196 H440" />
      <path class="l" d="M435 170 V206" marker-end="url(#r03e-ah)" />
      <rect class="n-strong" x="345" y="210" width="180" height="44" rx="8" />
      <text class="t-sm t-b" x="435" y="226">Cümleyi çıkar</text>
      <text class="t-xs t-muted" x="435" y="243">ya da düzeltme iste</text>

    </svg>
  </DiagramFrame>
</template>
