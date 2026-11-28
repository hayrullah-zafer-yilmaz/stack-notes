<template>
  <DiagramFrame caption="Sayfadaki sıkıştırıcının yaptığı iş, kaba token tahminiyle. 91 token'lık prompt'tan yaklaşık 25 token'lık dolgu ifadesi ve boşluk, yaklaşık 15 token'lık tekrar eden cümle atılır. Geriye kalan 51 token, talimatların hepsini taşır. Çubukların uzunluğu token sayısıyla orantılıdır.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="peg5-title peg5-desc">
      <title id="peg5-title">Prompt sıkıştırmadan önce ve sonra token sayısı</title>
      <desc id="peg5-desc">Üstteki çubuk sıkıştırmadan önceki 91 token'lık prompt'tur ve üç parçadan oluşur: korunan talimatlar 51 token, dolgu ifadeleri ve boşluk yaklaşık 25 token, tekrar eden cümleler yaklaşık 15 token. Alttaki çubuk sıkıştırmadan sonraki 51 token'lık prompt'tur ve yalnızca korunan talimatları içerir.</desc>

      <text class="t-sm t-b t-start" x="20" y="62">Önce</text>
      <text class="t-xs t-muted t-start" x="20" y="80">91 token</text>
      <rect class="n-accent" x="120" y="45" width="306" height="50" rx="4" />
      <text class="t-xs t-b t-on-accent" x="273" y="62">korunan talimatlar</text>
      <text class="t-xs t-on-accent" x="273" y="80">51 token</text>
      <rect class="n-warn" x="426" y="45" width="150" height="50" rx="4" />
      <text class="t-xs t-b t-on-warn" x="501" y="62">dolgu + boşluk</text>
      <text class="t-xs t-on-warn" x="501" y="80">~25 token</text>
      <rect class="n-danger" x="576" y="45" width="90" height="50" rx="4" />
      <text class="t-xs t-b t-on-danger" x="621" y="62">tekrar</text>
      <text class="t-xs t-on-danger" x="621" y="80">~15 token</text>

      <path class="l l-thin l-dash" d="M426 100 V140" />

      <text class="t-sm t-b t-start" x="20" y="162">Sonra</text>
      <text class="t-xs t-muted t-start" x="20" y="180">51 token</text>
      <rect class="n-accent" x="120" y="145" width="306" height="50" rx="4" />
      <text class="t-xs t-b t-on-accent" x="273" y="162">korunan talimatlar</text>
      <text class="t-xs t-on-accent" x="273" y="180">51 token</text>
      <text class="t-sm t-tip t-start" x="440" y="162">%44 daha kısa</text>
      <text class="t-xs t-muted t-start" x="440" y="180">talimatların hepsi yerinde</text>
    </svg>
  </DiagramFrame>
</template>
