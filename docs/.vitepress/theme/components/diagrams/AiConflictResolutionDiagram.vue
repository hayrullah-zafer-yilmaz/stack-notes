<template>
  <DiagramFrame caption="Aynı çatışma kümesi, seçilen stratejiye göre farklı bir kuralın ateşlenmesine yol açar. Kural sırası listede önce gelen K2'yi, özgüllük daha çok koşulu olan K3'ü seçer. Öncelik stratejisinde karar, kurallara elle verilen puanlara bağlıdır. Tekrar engeli ise bütün stratejilerle birlikte çalışır.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="yzb9-title yzb9-desc">
      <title id="yzb9-title">Çatışma çözümü stratejileri</title>
      <desc id="yzb9-desc">Solda iki kurallı bir çatışma kümesi: K2, eğer ısıtma gerekli ise normal mod; K3, eğer ısıtma gerekli ve evde kimse yok ise eko mod. Sağda üç strateji ve sonuçları: kural sırası K2'yi seçer, kombi normal modda çalışır; özgüllük K3'ü seçer, kombi eko modda çalışır; öncelik puanı yüksek olanı seçer, örneğin K3'ün puanı 10 ise K3. Altta tekrar engeli notu: aynı kural aynı olgularla ikinci kez ateşlenmez.</desc>
      <defs>
        <marker id="yzb9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="40" width="220" height="196" rx="6" />
      <text class="t-b t-on-info" x="130" y="62">Çatışma kümesi</text>
      <rect class="n-plain" x="34" y="80" width="192" height="62" rx="4" />
      <text class="t-sm t-b" x="130" y="98">K2</text>
      <text class="t-xs" x="130" y="116">EĞER ısıtma gerekli</text>
      <text class="t-xs" x="130" y="131">İSE normal mod</text>
      <rect class="n-plain" x="34" y="154" width="192" height="70" rx="4" />
      <text class="t-sm t-b" x="130" y="170">K3</text>
      <text class="t-xs" x="130" y="187">EĞER ısıtma gerekli</text>
      <text class="t-xs" x="130" y="201">ve evde kimse yok</text>
      <text class="t-xs" x="130" y="215">İSE eko mod</text>

      <path class="l" d="M240 138 L286 58" marker-end="url(#yzb9-ah)" />
      <path class="l" d="M240 138 H286" marker-end="url(#yzb9-ah)" />
      <path class="l" d="M240 138 L286 218" marker-end="url(#yzb9-ah)" />

      <rect class="n" x="290" y="30" width="230" height="56" rx="6" />
      <text class="t-sm t-b" x="405" y="49">Kural sırası</text>
      <text class="t-xs t-muted" x="405" y="68">listede önce gelen kazanır</text>

      <rect class="n" x="290" y="110" width="230" height="56" rx="6" />
      <text class="t-sm t-b" x="405" y="129">Özgüllük (specificity)</text>
      <text class="t-xs t-muted" x="405" y="148">daha çok koşullu kural kazanır</text>

      <rect class="n" x="290" y="190" width="230" height="56" rx="6" />
      <text class="t-sm t-b" x="405" y="209">Öncelik (salience)</text>
      <text class="t-xs t-muted" x="405" y="228">elle verilen puan kazanır</text>

      <path class="l" d="M520 58 H546" marker-end="url(#yzb9-ah)" />
      <path class="l" d="M520 138 H546" marker-end="url(#yzb9-ah)" />
      <path class="l" d="M520 218 H546" marker-end="url(#yzb9-ah)" />

      <rect class="n-warn" x="550" y="30" width="150" height="56" rx="6" />
      <text class="t-sm t-b t-on-warn" x="625" y="49">K2</text>
      <text class="t-xs t-on-warn" x="625" y="68">kombi normal modda</text>

      <rect class="n-tip" x="550" y="110" width="150" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="625" y="129">K3</text>
      <text class="t-xs t-on-tip" x="625" y="148">kombi eko modda</text>

      <rect class="n-strong" x="550" y="190" width="150" height="56" rx="6" />
      <text class="t-sm t-b" x="625" y="209">Puanı yüksek olan</text>
      <text class="t-xs t-muted" x="625" y="228">K3: 10, K2: 0 ise K3</text>

      <rect class="n-ghost" x="20" y="262" width="680" height="36" rx="6" />
      <text class="t-xs" x="360" y="280">Tekrar engeli (refraction): aynı kural aynı olgularla ikinci kez ateşlenmez.</text>
    </svg>
  </DiagramFrame>
</template>
