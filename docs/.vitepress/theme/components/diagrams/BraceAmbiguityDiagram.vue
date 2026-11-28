<template>
  <DiagramFrame caption="Ayrıştırıcı bir { gördüğünde önce bulunduğu konuma bakar. Deyim beklenen yerde { her zaman blok başlatır; ifade beklenen yerde nesne değişmezi başlatır. Ok fonksiyonunda => işaretinden hemen sonra gelen { de gövde bloğu sayılır; nesne döndürmek için nesneyi parantez içine almak gerekir.">
    <svg viewBox="0 0 720 380" role="img" aria-labelledby="e2-title e2-desc">
      <title id="e2-title">Süslü parantez: blok mu, nesne mi?</title>
      <desc id="e2-desc">Üstte "Ayrıştırıcı bir süslü parantez gördü" kutusu iki dala ayrılır. Sol dal, deyim başı: blok deyimi; içi ayrı deyimler olarak okunur, a etiket, 1 ifade deyimi olur, nesne oluşmaz. Sağ dal, ifade konumu: nesne değişmezi; içi özellik ve değer çiftleri olarak okunur. Altta ok fonksiyonu örnekleri: süslü parantezle başlayan gövde undefined döndürür, parantez içine alınmış nesne ise nesneyi döndürür.</desc>
      <defs>
        <marker id="e2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="180" y="16" width="360" height="56" rx="6" />
      <text class="t-b" x="360" y="36">Ayrıştırıcı bir { gördü</text>
      <text class="t-sm t-muted" x="360" y="56">Şu an bir deyim mi bekleniyor, bir ifade mi?</text>

      <path class="l" d="M270 72 V94 H180 V112" marker-end="url(#e2-ah)" />
      <path class="l" d="M450 72 V94 H540 V112" marker-end="url(#e2-ah)" />
      <text class="t-xs t-muted t-end" x="262" y="86">deyim başı</text>
      <text class="t-xs t-muted t-start" x="458" y="86">ifade konumu</text>

      <rect class="n-info" x="20" y="116" width="320" height="56" rx="6" />
      <text class="t-b t-on-info" x="180" y="136">Blok deyimi (Block)</text>
      <text class="t-sm t-on-info" x="180" y="156">içi ayrı ayrı deyimler olarak okunur</text>

      <rect class="n-tip" x="380" y="116" width="320" height="56" rx="6" />
      <text class="t-b t-on-tip" x="540" y="136">Nesne değişmezi (Object literal)</text>
      <text class="t-sm t-on-tip" x="540" y="156">içi özellik: değer çiftleri olarak okunur</text>

      <rect class="n-plain" x="20" y="186" width="320" height="76" rx="6" />
      <text class="t-sm t-mono" x="180" y="206">{ a: 1 }</text>
      <text class="t-sm" x="180" y="228">a → etiket (label), 1 → ifade deyimi</text>
      <text class="t-xs t-muted" x="180" y="248">sonuç: hiçbir nesne oluşmaz</text>

      <rect class="n-plain" x="380" y="186" width="320" height="76" rx="6" />
      <text class="t-sm t-mono" x="540" y="206">const o = { a: 1 }</text>
      <text class="t-sm" x="540" y="228">a → özellik adı, 1 → özelliğin değeri</text>
      <text class="t-xs t-muted" x="540" y="248">sonuç: a özellikli bir nesne</text>

      <text class="t-sm t-b" x="360" y="286">Aynı kural ok fonksiyonu gövdesinde de geçerlidir</text>

      <rect class="n-danger" x="20" y="300" width="320" height="60" rx="6" />
      <text class="t-sm t-mono t-on-danger" x="180" y="320">() => { a: 1 }</text>
      <text class="t-sm t-on-danger" x="180" y="342">gövde blok sayılır → undefined döner</text>

      <rect class="n-tip" x="380" y="300" width="320" height="60" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="540" y="320">() => ({ a: 1 })</text>
      <text class="t-sm t-on-tip" x="540" y="342">parantez ifade konumu açar → nesne döner</text>
    </svg>
  </DiagramFrame>
</template>
