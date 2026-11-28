<template>
  <DiagramFrame caption="“const toplam = fiyat * 2;” satırının ESTree biçimindeki soyut sözdizimi ağacı (AST). Noktalama işaretleri (=, ;) ağaçta düğüm olarak yer almaz; görevleri ağacın şeklini belirlemektir. fiyat * 2 ifadesi, bildirimin ilk değeri (init) olarak bildirimin altına yerleşir.">
    <svg viewBox="0 0 720 386" role="img" aria-labelledby="a3-title a3-desc">
      <title id="a3-title">Bir değişken bildiriminin AST'si</title>
      <desc id="a3-desc">En üstte Program düğümü, altında kind değeri const olan VariableDeclaration, onun altında VariableDeclarator vardır. VariableDeclarator iki dala ayrılır: id dalında name değeri toplam olan Identifier, init dalında operatörü yıldız olan BinaryExpression. BinaryExpression'ın left dalında name değeri fiyat olan Identifier, right dalında value değeri 2 olan Literal bulunur. Sol altta kaynak kod satırı gösterilir.</desc>

      <rect class="n-strong" x="290" y="16" width="140" height="36" rx="6" />
      <text class="t-b t-mono" x="360" y="34">Program</text>
      <path class="l" d="M360 52 V78" />

      <rect class="n-accent" x="240" y="78" width="240" height="50" rx="6" />
      <text class="t-b t-mono t-on-accent" x="360" y="96">VariableDeclaration</text>
      <text class="t-sm t-mono t-on-accent" x="360" y="116">kind: "const"</text>
      <path class="l" d="M360 128 V156" />
      <text class="t-xs t-muted t-start" x="368" y="142">declarations[0]</text>

      <rect class="n" x="260" y="156" width="200" height="36" rx="6" />
      <text class="t-b t-mono" x="360" y="174">VariableDeclarator</text>
      <path class="l" d="M360 192 L190 226" />
      <path class="l" d="M360 192 L510 226" />
      <text class="t-xs t-muted" x="262" y="200">id</text>
      <text class="t-xs t-muted" x="458" y="200">init</text>

      <rect class="n-info" x="95" y="226" width="190" height="50" rx="6" />
      <text class="t-b t-mono t-on-info" x="190" y="244">Identifier</text>
      <text class="t-sm t-mono t-on-info" x="190" y="264">name: "toplam"</text>

      <rect class="n" x="400" y="226" width="220" height="50" rx="6" />
      <text class="t-b t-mono" x="510" y="244">BinaryExpression</text>
      <text class="t-sm t-mono" x="510" y="264">operator: "*"</text>
      <path class="l" d="M510 276 L420 316" />
      <path class="l" d="M510 276 L610 316" />
      <text class="t-xs t-muted" x="452" y="290">left</text>
      <text class="t-xs t-muted" x="568" y="290">right</text>

      <rect class="n-info" x="335" y="316" width="170" height="50" rx="6" />
      <text class="t-b t-mono t-on-info" x="420" y="334">Identifier</text>
      <text class="t-sm t-mono t-on-info" x="420" y="354">name: "fiyat"</text>

      <rect class="n-tip" x="530" y="316" width="160" height="50" rx="6" />
      <text class="t-b t-mono t-on-tip" x="610" y="334">Literal</text>
      <text class="t-sm t-mono t-on-tip" x="610" y="354">value: 2</text>

      <rect class="n-ghost" x="20" y="316" width="290" height="50" rx="6" />
      <text class="t-xs t-muted" x="165" y="330">kaynak kod</text>
      <text class="t-sm t-mono" x="165" y="350">const toplam = fiyat * 2;</text>
    </svg>
  </DiagramFrame>
</template>
