<template>
  <DiagramFrame caption="Kaçış dizisi kaynak metinde birden çok karakter kaplar ama string değerinde tek bir karaktere dönüşür. Bu çeviriyi sözcük çözümleyici (lexer), kod daha çalışmadan, string değişmezini okurken yapar. Tırnaklar değerin parçası değildir; yalnızca string'in nerede başlayıp bittiğini gösterir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="e9-title e9-desc">
      <title id="e9-title">Kaçış dizisinin kaynak metinden string değerine çevrilmesi</title>
      <desc id="e9-desc">Üst satırda kaynak metnin altı karakteri: tek tırnak, A, ters eğik çizgi, n, B, tek tırnak. Ters eğik çizgi ve n vurgulanmıştır. Alt satırda string değerinin üç karakteri: A, U+000A satır sonu (LF) ve B. Ters eğik çizgi ve n birlikte tek bir LF karakterine dönüşür; tırnaklar değere girmez. En altta 'A\nB'.length değerinin 3 olduğu yazar.</desc>
      <defs>
        <marker id="e9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="e9-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="40">Kaynak metin</text>
      <rect class="n-ghost" x="170" y="18" width="60" height="44" rx="6" />
      <text class="t t-mono t-b t-muted" x="200" y="40">'</text>
      <rect class="n" x="238" y="18" width="60" height="44" rx="6" />
      <text class="t t-mono t-b" x="268" y="40">A</text>
      <rect class="n-accent" x="306" y="18" width="60" height="44" rx="6" />
      <text class="t t-mono t-b t-on-accent" x="336" y="40">\</text>
      <rect class="n-accent" x="374" y="18" width="60" height="44" rx="6" />
      <text class="t t-mono t-b t-on-accent" x="404" y="40">n</text>
      <rect class="n" x="442" y="18" width="60" height="44" rx="6" />
      <text class="t t-mono t-b" x="472" y="40">B</text>
      <rect class="n-ghost" x="510" y="18" width="60" height="44" rx="6" />
      <text class="t t-mono t-b t-muted" x="540" y="40">'</text>
      <text class="t-xs t-muted t-start" x="586" y="40">6 karakter</text>

      <text class="t-xs t-muted" x="200" y="80">sınır</text>
      <text class="t-xs t-muted" x="540" y="80">sınır</text>

      <path class="l" d="M268 62 V124" marker-end="url(#e9-ah)" />
      <path class="l-accent" d="M370 62 V124" marker-end="url(#e9-ah-accent)" />
      <path class="l" d="M472 62 V124" marker-end="url(#e9-ah)" />
      <text class="t-xs t-accent t-start" x="378" y="96">kaçış dizisi</text>

      <text class="t-sm t-b t-start" x="20" y="150">String değeri</text>
      <rect class="n" x="238" y="128" width="60" height="44" rx="6" />
      <text class="t t-mono t-b" x="268" y="150">A</text>
      <rect class="n-accent" x="306" y="128" width="128" height="44" rx="6" />
      <text class="t-sm t-mono t-b t-on-accent" x="370" y="143">U+000A</text>
      <text class="t-xs t-on-accent" x="370" y="161">satır sonu (LF)</text>
      <rect class="n" x="442" y="128" width="60" height="44" rx="6" />
      <text class="t t-mono t-b" x="472" y="150">B</text>
      <text class="t-xs t-muted t-start" x="586" y="150">3 karakter</text>

      <rect class="n-plain" x="20" y="200" width="680" height="70" rx="6" />
      <text class="t-sm t-mono" x="360" y="222">'A\nB'.length // → 3</text>
      <text class="t-xs t-muted" x="360" y="248">Ters eğik çizgi ile n birlikte tek bir satır sonu karakteri olur; tırnaklar değere girmez.</text>
    </svg>
  </DiagramFrame>
</template>
