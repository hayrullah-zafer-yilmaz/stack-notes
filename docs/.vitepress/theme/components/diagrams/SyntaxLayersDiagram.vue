<template>
  <DiagramFrame caption="Motor kaynak metni önce token'lara, sonra AST'ye çevirir; bu iki adım sözdizimiyle ilgilidir ve kod çalışmadan önce yapılır. Burada bulunan her hata SyntaxError'dır ve dosyanın hiçbir satırı çalışmaz. Kodun ne yaptığı (anlam) ancak yürütme aşamasında ortaya çıkar; bu aşamadaki hatalar hatalı satıra gelindiğinde fırlatılır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="a1-title a1-desc">
      <title id="a1-title">Sözdizimi ve anlam katmanları</title>
      <desc id="a1-desc">Soldan sağa dört kutu: kaynak metin, sözcük analizi, sözdizimi analizi ve yürütme. Sözcük ve sözdizimi analizi "sözdizimi" başlığı altında, yürütme "anlam" başlığı altında toplanır. Altta, ilk iki analiz adımına bağlı kırmızı bir kutu SyntaxError hatalarının çalıştırmadan önce oluştuğunu; yürütmeye bağlı turuncu kutu çalışma zamanı hatalarının oluştuğunu ve öncesindeki satırların çalışmış olduğunu söyler.</desc>
      <defs>
        <marker id="a1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-accent" x="365" y="14">sözdizimi: kurallara uygun mu?</text>
      <path class="l-accent l-thin" d="M205 26 H525" />
      <text class="t-sm t-b t-tip" x="635" y="14">anlam: ne yapıyor?</text>
      <path class="l-tip l-thin" d="M565 26 H705" />

      <rect class="n-plain" x="20" y="36" width="150" height="96" rx="6" />
      <text class="t-b" x="95" y="58">Kaynak metin</text>
      <text class="t-sm t-muted" x="95" y="82">karakter dizisi</text>
      <text class="t-sm t-mono" x="95" y="106">let x = 1;</text>

      <rect class="n" x="200" y="36" width="150" height="96" rx="6" />
      <text class="t-b" x="275" y="58">Sözcük analizi</text>
      <text class="t-sm t-muted" x="275" y="82">lexer, tokenizer</text>
      <text class="t-sm" x="275" y="106">→ token dizisi</text>

      <rect class="n-accent" x="380" y="36" width="150" height="96" rx="6" />
      <text class="t-b t-on-accent" x="455" y="58">Sözdizimi analizi</text>
      <text class="t-sm t-on-accent" x="455" y="82">parser</text>
      <text class="t-sm t-on-accent" x="455" y="106">→ AST + erken hatalar</text>

      <rect class="n-tip" x="560" y="36" width="150" height="96" rx="6" />
      <text class="t-b t-on-tip" x="635" y="58">Yürütme</text>
      <text class="t-sm t-on-tip" x="635" y="82">anlam (semantics)</text>
      <text class="t-sm t-on-tip" x="635" y="106">→ değerler, etkiler</text>

      <path class="l" d="M170 84 H196" marker-end="url(#a1-ah)" />
      <path class="l" d="M350 84 H376" marker-end="url(#a1-ah)" />
      <path class="l" d="M530 84 H556" marker-end="url(#a1-ah)" />

      <path class="l-danger l-dash" d="M275 132 V166" />
      <path class="l-danger l-dash" d="M455 132 V166" />
      <path class="l-warn l-dash" d="M635 132 V166" />

      <rect class="n-danger" x="200" y="166" width="330" height="90" rx="6" />
      <text class="t-b t-on-danger" x="365" y="186">SyntaxError</text>
      <text class="t-sm t-on-danger" x="365" y="210">çalıştırmadan önce, ayrıştırmada oluşur</text>
      <text class="t-sm t-on-danger" x="365" y="232">dosyanın hiçbir satırı çalışmaz</text>

      <rect class="n-warn" x="560" y="166" width="150" height="90" rx="6" />
      <text class="t-b t-on-warn" x="635" y="186">Çalışma zamanı</text>
      <text class="t-sm t-on-warn" x="635" y="206">TypeError,</text>
      <text class="t-sm t-on-warn" x="635" y="222">ReferenceError…</text>
      <text class="t-xs t-on-warn" x="635" y="242">öncesi çalışmış olur</text>
    </svg>
  </DiagramFrame>
</template>
