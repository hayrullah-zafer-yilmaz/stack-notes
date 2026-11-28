<template>
  <DiagramFrame caption="Tek kod, iki nesne. Artir metodunun kodu sınıfta bir kez yazılır. mutfak.Artir() çağrısında this mutfak nesnesidir ve mutfağın alanı artar; salon.Artir() çağrısında this salondur. Hangi nesnenin değişeceğini, çağrıda noktanın solundaki nesne belirler.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="ope2-title ope2-desc">
      <title id="ope2-title">Aynı Artir metodunun iki farklı nesne için çalışması</title>
      <desc id="ope2-desc">Solda iki çağrı kutusu: mutfak.Artir() ile this eşittir mutfak, salon.Artir() ile this eşittir salon. Ortada tek bir kod kutusu: Sayac.Artir ve this._deger++. Sağda iki nesne: mutfak nesnesinde _deger 2, salon nesnesinde _deger 1. Çağrılar ortadaki koda, kod da çağrıya göre ilgili nesneye bağlanır.</desc>
      <defs>
        <marker id="ope2-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="ope2-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="44" width="190" height="60" rx="6" />
      <text class="t-mono t-b t-on-accent" x="115" y="64">mutfak.Artir()</text>
      <text class="t-xs t-mono t-on-accent" x="115" y="86">this = mutfak</text>

      <rect class="n-info" x="20" y="176" width="190" height="60" rx="6" />
      <text class="t-mono t-b t-on-info" x="115" y="196">salon.Artir()</text>
      <text class="t-xs t-mono t-on-info" x="115" y="218">this = salon</text>

      <rect class="n-strong" x="264" y="96" width="196" height="88" rx="8" />
      <text class="t-sm t-b" x="362" y="118">Sayac.Artir()</text>
      <text class="t-xs t-muted" x="362" y="138">sınıfta tek kopya kod</text>
      <text class="t-sm t-mono" x="362" y="162">this._deger++</text>

      <path class="l-accent" d="M210 74 H236 V124 H260" marker-end="url(#ope2-aha)" />
      <path class="l-info" d="M210 206 H236 V156 H260" marker-end="url(#ope2-ahi)" />
      <path class="l-accent" d="M460 124 H486 V74 H512" marker-end="url(#ope2-aha)" />
      <path class="l-info" d="M460 156 H486 V206 H512" marker-end="url(#ope2-ahi)" />

      <rect class="n" x="516" y="30" width="184" height="88" rx="8" />
      <text class="t-sm t-mono t-b" x="608" y="50">mutfak</text>
      <text class="t-sm t-mono" x="608" y="74">_ad = Mutfak</text>
      <text class="t-sm t-mono t-accent" x="608" y="96">_deger = 2</text>

      <rect class="n" x="516" y="162" width="184" height="88" rx="8" />
      <text class="t-sm t-mono t-b" x="608" y="182">salon</text>
      <text class="t-sm t-mono" x="608" y="206">_ad = Salon</text>
      <text class="t-sm t-mono t-info" x="608" y="228">_deger = 1</text>
    </svg>
  </DiagramFrame>
</template>
