<template>
  <DiagramFrame caption="Aynı { işareti, yazıldığı yere göre on farklı yapıyı başlatır. Üstteki yedi satırda kararı ayrıştırıcı (parser) verir; kesikli çizginin altındaki üç satırda süslü parantez bir şablon dizgisinin, düzenli ifadenin ya da string'in içindedir ve o değişmezin kendi kurallarına uyar.">
    <svg viewBox="0 0 720 440" role="img" aria-labelledby="e1-title e1-desc">
      <title id="e1-title">Süslü parantezin yazıldığı yere göre anlamları</title>
      <desc id="e1-desc">On satırlık bir tablo. Her satırda solda süslü parantezin bulunduğu konum, ortada bir kod örneği, sağda anlamı yer alır: deyim başında blok deyimi, ifade konumunda nesne değişmezi, fonksiyon başlığından sonra fonksiyon gövdesi, sınıf adından sonra sınıf gövdesi, switch başlığından sonra case bloğu, atamanın sol tarafında yapı bozma kalıbı, import ve export ardından içe ya da dışa aktarma listesi, şablon dizgisinde dolar işaretinin ardından yerine koyma, düzenli ifadede atomdan sonra niceleyici, ters eğik çizgi u kaçışından sonra kod noktası kaçışı.</desc>
      <defs>
        <marker id="e1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-muted t-start" x="20" y="24">Konum</text>
      <text class="t-sm t-b t-muted" x="365" y="24">Örnek</text>
      <text class="t-sm t-b t-muted" x="609" y="24">Anlamı</text>

      <text class="t-sm t-start" x="20" y="60">Deyim başında</text>
      <rect class="n-plain" x="240" y="44" width="250" height="32" rx="6" />
      <text class="t-sm t-mono" x="365" y="60">{ let x = 1 }</text>
      <path class="l" d="M490 60 H514" marker-end="url(#e1-ah)" />
      <rect class="n-info" x="518" y="44" width="182" height="32" rx="6" />
      <text class="t-sm t-b t-on-info" x="609" y="60">Blok deyimi</text>

      <text class="t-sm t-start" x="20" y="98">İfade konumunda</text>
      <rect class="n-plain" x="240" y="82" width="250" height="32" rx="6" />
      <text class="t-sm t-mono" x="365" y="98">const o = { a: 1 }</text>
      <path class="l" d="M490 98 H514" marker-end="url(#e1-ah)" />
      <rect class="n-tip" x="518" y="82" width="182" height="32" rx="6" />
      <text class="t-sm t-b t-on-tip" x="609" y="98">Nesne değişmezi</text>

      <text class="t-sm t-start" x="20" y="136">Fonksiyon başlığından sonra</text>
      <rect class="n-plain" x="240" y="120" width="250" height="32" rx="6" />
      <text class="t-sm t-mono" x="365" y="136">function f() { … }</text>
      <path class="l" d="M490 136 H514" marker-end="url(#e1-ah)" />
      <rect class="n" x="518" y="120" width="182" height="32" rx="6" />
      <text class="t-sm t-b" x="609" y="136">Fonksiyon gövdesi</text>

      <text class="t-sm t-start" x="20" y="174">Sınıf adından sonra</text>
      <rect class="n-plain" x="240" y="158" width="250" height="32" rx="6" />
      <text class="t-sm t-mono" x="365" y="174">class A { m() {} }</text>
      <path class="l" d="M490 174 H514" marker-end="url(#e1-ah)" />
      <rect class="n" x="518" y="158" width="182" height="32" rx="6" />
      <text class="t-sm t-b" x="609" y="174">Sınıf gövdesi</text>

      <text class="t-sm t-start" x="20" y="212">switch başlığından sonra</text>
      <rect class="n-plain" x="240" y="196" width="250" height="32" rx="6" />
      <text class="t-sm t-mono" x="365" y="212">switch (x) { case 1: }</text>
      <path class="l" d="M490 212 H514" marker-end="url(#e1-ah)" />
      <rect class="n" x="518" y="196" width="182" height="32" rx="6" />
      <text class="t-sm t-b" x="609" y="212">case bloğu</text>

      <text class="t-sm t-start" x="20" y="250">Atamanın sol tarafında</text>
      <rect class="n-plain" x="240" y="234" width="250" height="32" rx="6" />
      <text class="t-sm t-mono" x="365" y="250">const { a, b } = o</text>
      <path class="l" d="M490 250 H514" marker-end="url(#e1-ah)" />
      <rect class="n" x="518" y="234" width="182" height="32" rx="6" />
      <text class="t-sm t-b" x="609" y="250">Yapı bozma kalıbı</text>

      <text class="t-sm t-start" x="20" y="288">import / export ardından</text>
      <rect class="n-plain" x="240" y="272" width="250" height="32" rx="6" />
      <text class="t-sm t-mono" x="365" y="288">import { a } from './m.js'</text>
      <path class="l" d="M490 288 H514" marker-end="url(#e1-ah)" />
      <rect class="n" x="518" y="272" width="182" height="32" rx="6" />
      <text class="t-sm t-b" x="609" y="288">İçe/dışa aktarma listesi</text>

      <path class="l l-dash l-thin" d="M20 313 H700" />

      <text class="t-sm t-start" x="20" y="338">Şablon dizgisinde $ ardından</text>
      <rect class="n-plain" x="240" y="322" width="250" height="32" rx="6" />
      <text class="t-sm t-mono" x="365" y="338">`Merhaba ${ad}`</text>
      <path class="l" d="M490 338 H514" marker-end="url(#e1-ah)" />
      <rect class="n" x="518" y="322" width="182" height="32" rx="6" />
      <text class="t-sm t-b" x="609" y="338">Yerine koyma</text>

      <text class="t-sm t-start" x="20" y="376">Düzenli ifadede atomdan sonra</text>
      <rect class="n-plain" x="240" y="360" width="250" height="32" rx="6" />
      <text class="t-sm t-mono" x="365" y="376">/a{2,4}/</text>
      <path class="l" d="M490 376 H514" marker-end="url(#e1-ah)" />
      <rect class="n" x="518" y="360" width="182" height="32" rx="6" />
      <text class="t-sm t-b" x="609" y="376">Niceleyici</text>

      <text class="t-sm t-start" x="20" y="414">\u kaçışından sonra</text>
      <rect class="n-plain" x="240" y="398" width="250" height="32" rx="6" />
      <text class="t-sm t-mono" x="365" y="414">'\u{1F600}'</text>
      <path class="l" d="M490 414 H514" marker-end="url(#e1-ah)" />
      <rect class="n" x="518" y="398" width="182" height="32" rx="6" />
      <text class="t-sm t-b" x="609" y="414">Kod noktası kaçışı</text>
    </svg>
  </DiagramFrame>
</template>
