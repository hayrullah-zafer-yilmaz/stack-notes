<template>
  <DiagramFrame caption="Paradigmaların aile ağacı. Buyurgan aile bilgisayara durumu nasıl değiştireceğini adım adım söyler; prosedürel ve nesne yönelimli programlama bu ailedendir. Bildirimsel aile istenen sonucu tarif eder ve adımları dile ya da motora bırakır; fonksiyonel, mantık ve sorgu dilleri bu ailededir. Her kutuda programın temel yapı taşı ve birkaç örnek dil var. Bugünkü dillerin çoğu birkaç aileyi birlikte sunar.">
    <svg viewBox="0 0 720 380" role="img" aria-labelledby="opa1-title opa1-desc">
      <title id="opa1-title">Programlama paradigmalarının aile ağacı</title>
      <desc id="opa1-desc">En üstte programlama paradigmaları kutusu iki kola ayrılır. Sol kol buyurgan programlamadır ve altında prosedürel ile nesne yönelimli programlama bulunur. Sağ kol bildirimsel programlamadır ve altında fonksiyonel, mantık ve sorgu dilleri bulunur. En altta çok paradigmalı dillerin birkaç aileyi birlikte sunduğu yazılıdır.</desc>
      <defs>
        <marker id="opa1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="230" y="14" width="260" height="44" rx="6" />
      <text class="t-b" x="360" y="36">Programlama paradigmaları</text>

      <path class="l" d="M360 58 V76 H185 V94" marker-end="url(#opa1-ah)" />
      <path class="l" d="M360 58 V76 H535 V94" marker-end="url(#opa1-ah)" />

      <rect class="n-info" x="20" y="98" width="330" height="58" rx="6" />
      <text class="t-b t-on-info" x="185" y="118">Buyurgan</text>
      <text class="t-xs t-on-info" x="185" y="140">durumu adım adım değiştiren komutlar</text>

      <rect class="n-tip" x="370" y="98" width="330" height="58" rx="6" />
      <text class="t-b t-on-tip" x="535" y="118">Bildirimsel</text>
      <text class="t-xs t-on-tip" x="535" y="140">istenen sonucun tarifi; adımları sistem seçer</text>

      <path class="l" d="M185 156 V176 H100 V194" marker-end="url(#opa1-ah)" />
      <path class="l" d="M185 156 V176 H270 V194" marker-end="url(#opa1-ah)" />
      <path class="l" d="M535 156 V176 H427 V194" marker-end="url(#opa1-ah)" />
      <path class="l" d="M535 156 V194" marker-end="url(#opa1-ah)" />
      <path class="l" d="M535 156 V176 H643 V194" marker-end="url(#opa1-ah)" />

      <rect class="n" x="20" y="198" width="160" height="96" rx="6" />
      <text class="t-sm t-b" x="100" y="218">Prosedürel</text>
      <text class="t-xs t-muted" x="100" y="240">yapı taşı</text>
      <text class="t-xs" x="100" y="256">prosedür</text>
      <text class="t-xs t-mono" x="100" y="278">C, Pascal, Fortran</text>

      <rect class="n-accent" x="190" y="198" width="160" height="96" rx="6" />
      <text class="t-sm t-b t-on-accent" x="270" y="218">Nesne yönelimli</text>
      <text class="t-xs t-on-accent" x="270" y="240">yapı taşı</text>
      <text class="t-xs t-on-accent" x="270" y="256">nesne</text>
      <text class="t-xs t-mono t-on-accent" x="270" y="278">Smalltalk, Java, C#</text>

      <rect class="n" x="375" y="198" width="104" height="96" rx="6" />
      <text class="t-sm t-b" x="427" y="218">Fonksiyonel</text>
      <text class="t-xs t-muted" x="427" y="240">yapı taşı</text>
      <text class="t-xs" x="427" y="256">fonksiyon</text>
      <text class="t-xs t-mono" x="427" y="278">Haskell, F#</text>

      <rect class="n" x="483" y="198" width="104" height="96" rx="6" />
      <text class="t-sm t-b" x="535" y="218">Mantık</text>
      <text class="t-xs t-muted" x="535" y="240">yapı taşı</text>
      <text class="t-xs" x="535" y="256">olgu ve kural</text>
      <text class="t-xs t-mono" x="535" y="278">Prolog</text>

      <rect class="n" x="591" y="198" width="104" height="96" rx="6" />
      <text class="t-sm t-b" x="643" y="218">Sorgu dilleri</text>
      <text class="t-xs t-muted" x="643" y="240">yapı taşı</text>
      <text class="t-xs" x="643" y="256">sorgu</text>
      <text class="t-xs t-mono" x="643" y="278">SQL</text>

      <rect class="n-ghost" x="20" y="318" width="680" height="46" rx="6" />
      <text class="t-sm" x="360" y="335">Çok paradigmalı diller birkaç aileyi birlikte sunar</text>
      <text class="t-xs t-mono t-muted" x="360" y="353">C#, JavaScript, Python</text>
    </svg>
  </DiagramFrame>
</template>
