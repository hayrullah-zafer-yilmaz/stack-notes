<template>
  <DiagramFrame caption="Anizotropi. Solda vektörler ortak bir yöne kaymış ve dar bir koninin içinde toplanmış; birbiriyle ilgisiz iki vektör bile küçük bir açı yapar ve yüksek kosinüs alır. Sağda aynı vektörlerden ortalama çıkarılmış: yönler dağılmış ve ilgisiz çiftlerin kosinüsü sıfıra yakın. Sayılar bu sayfadaki Python deneyinden.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcb16-title vcb16-desc">
      <title id="vcb16-title">Dar koni ve merkezlemeden sonraki dağılım</title>
      <desc id="vcb16-desc">Solda bir başlangıç noktasından çıkan dokuz ok, hepsi sağ üste doğru, dar bir koninin içinde. Altında ham vektörler ve ortalama kosinüs 0,918 yazar. Ortada sağa bakan bir ok ve ortalamayı çıkar notu. Sağda bir merkezden her yöne dağılan dokuz ok. Altında merkezlenmiş vektörler ve ortalama kosinüs eksi 0,008 yazar.</desc>
      <defs>
        <marker id="vcb16-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcb16-ahm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="190" y="28">ham vektörler</text>
      <path class="l-warn l-dash" d="M190 175 L264 80" />
      <path class="l-warn l-dash" d="M190 175 L296 119" />
      <path class="l-accent" d="M190 175 L253 104" marker-end="url(#vcb16-ah)" />
      <path class="l-accent" d="M190 175 L253 104" marker-end="url(#vcb16-ah)" />
      <path class="l-accent" d="M190 175 L271 125" marker-end="url(#vcb16-ah)" />
      <path class="l-accent" d="M190 175 L270 124" marker-end="url(#vcb16-ah)" />
      <path class="l-accent" d="M190 175 L256 107" marker-end="url(#vcb16-ah)" />
      <path class="l-accent" d="M190 175 L258 109" marker-end="url(#vcb16-ah)" />
      <path class="l-accent" d="M190 175 L259 110" marker-end="url(#vcb16-ah)" />
      <path class="l-accent" d="M190 175 L266 118" marker-end="url(#vcb16-ah)" />
      <path class="l-accent" d="M190 175 L261 112" marker-end="url(#vcb16-ah)" />
      <circle class="dot" cx="190" cy="175" r="4" />
      <text class="t-xs t-warn" x="190" y="214">dar koni</text>
      <rect class="n-warn" x="80" y="234" width="220" height="44" rx="6" />
      <text class="t-xs t-on-warn" x="190" y="248">ilgisiz çiftlerin ortalama kosinüsü</text>
      <text class="t-sm t-mono t-b t-on-warn" x="190" y="266">0,918</text>

      <path class="l" d="M330 160 H392" marker-end="url(#vcb16-ahm)" />
      <text class="t-xs t-muted" x="361" y="144">ortalamayı</text>
      <text class="t-xs t-muted" x="361" y="178">çıkar</text>

      <text class="t-sm t-b" x="530" y="28">merkezlenmiş vektörler</text>
      <path class="l-tip" d="M530 160 L625 156" marker-end="url(#vcb16-ah)" />
      <path class="l-tip" d="M530 160 L601 97" marker-end="url(#vcb16-ah)" />
      <path class="l-tip" d="M530 160 L558 69" marker-end="url(#vcb16-ah)" />
      <path class="l-tip" d="M530 160 L485 77" marker-end="url(#vcb16-ah)" />
      <path class="l-tip" d="M530 160 L442 124" marker-end="url(#vcb16-ah)" />
      <path class="l-tip" d="M530 160 L444 199" marker-end="url(#vcb16-ah)" />
      <path class="l-tip" d="M530 160 L497 249" marker-end="url(#vcb16-ah)" />
      <path class="l-tip" d="M530 160 L561 250" marker-end="url(#vcb16-ah)" />
      <path class="l-tip" d="M530 160 L604 220" marker-end="url(#vcb16-ah)" />
      <circle class="dot" cx="530" cy="160" r="4" />
      <rect class="n-tip" x="420" y="266" width="220" height="30" rx="6" />
      <text class="t-xs t-on-tip" x="530" y="281">ortalama kosinüs: −0,008</text>
    </svg>
  </DiagramFrame>
</template>
