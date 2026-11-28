<template>
  <DiagramFrame caption="Çok satırlı yorum, lexer'ın gördüğü ilk */ dizisinde biter. İç içe bir yorumun kapanışı, bir glob desenindeki **/ ya da yoruma alınmış bir regex'teki */ yorumu erken kapatır; geride kalan karakterler kod olarak okunur ve SyntaxError verir.">
    <svg viewBox="0 0 720 296" role="img" aria-labelledby="c6-title c6-desc">
      <title id="c6-title">Çok satırlı yorum ilk */ dizisinde biter</title>
      <desc id="c6-desc">Üç satır gösterilir. Birincisi: "/* dış /* iç */ kalan */". Yazarın niyeti bütün satırın yorum olmasıdır, ama yorum "iç */" kısmında biter ve "kalan */" kod olarak okunur. İkincisi: "/* Dosyalar: src/**/*.js */". Yorum "src/**/" kısmında biter, "*.js */" kod olarak kalır. Üçüncüsü: "/* const r = /a*/; */". Yorum "/a*/" kısmında biter, "; */" kod olarak kalır.</desc>

      <text class="t-sm t-b t-start" x="20" y="16">İç içe yorum: içteki */ dıştaki yorumu da kapatır</text>
      <text class="t-xs t-muted" x="160" y="34">yazarın niyeti: hepsi yorum</text>
      <path class="l l-thin l-dash" d="M20 48 V42 H300 V48" />
      <rect class="n-warn" x="20" y="54" width="170" height="34" rx="4" />
      <text class="t-mono t-on-warn" x="105" y="71">/* dış /* iç */</text>
      <rect class="n-danger" x="190" y="54" width="110" height="34" rx="4" />
      <text class="t-mono t-on-danger" x="245" y="71">kalan */</text>
      <text class="t-xs t-warn" x="105" y="100">yorum</text>
      <text class="t-xs t-danger" x="245" y="100">kod → SyntaxError</text>
      <text class="t-sm t-start" x="330" y="64">Lexer açık yorumları saymaz; ilk */</text>
      <text class="t-sm t-start" x="330" y="80">dizisinde yorumu kapatır.</text>

      <text class="t-sm t-b t-start" x="20" y="126">Glob deseni: **/ içindeki */ yorumu kapatır</text>
      <rect class="n-warn" x="20" y="142" width="200" height="34" rx="4" />
      <text class="t-mono t-on-warn" x="120" y="159">/* Dosyalar: src/**/</text>
      <rect class="n-danger" x="220" y="142" width="100" height="34" rx="4" />
      <text class="t-mono t-on-danger" x="270" y="159">*.js */</text>
      <text class="t-xs t-warn" x="120" y="188">yorum</text>
      <text class="t-xs t-danger" x="270" y="188">kod</text>
      <text class="t-sm t-start" x="340" y="152">Çözüm: deseni // yorumuyla yazın</text>
      <text class="t-sm t-start" x="340" y="168">ya da diziyi bölün: src/**\/*.js</text>

      <text class="t-sm t-b t-start" x="20" y="214">Yoruma alınan regex: /a*/ içindeki */ yorumu bitirir</text>
      <rect class="n-warn" x="20" y="230" width="180" height="34" rx="4" />
      <text class="t-mono t-on-warn" x="110" y="247">/* const r = /a*/</text>
      <rect class="n-danger" x="200" y="230" width="70" height="34" rx="4" />
      <text class="t-mono t-on-danger" x="235" y="247">; */</text>
      <text class="t-xs t-warn" x="110" y="276">yorum</text>
      <text class="t-xs t-danger" x="235" y="276">kod</text>
      <text class="t-sm t-start" x="340" y="240">Çözüm: kodu kapatmak için her satırın</text>
      <text class="t-sm t-start" x="340" y="256">başına // koyun</text>
    </svg>
  </DiagramFrame>
</template>
