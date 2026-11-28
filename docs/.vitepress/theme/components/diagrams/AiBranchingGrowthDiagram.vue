<template>
  <DiagramFrame caption="Dallanma faktörü b = 3 olan bir arama ağacı. Her düğümün üç çocuğu vardır, bu yüzden her yeni derinlikte düğüm sayısı üçe katlanır. Genişlik öncelikli arama bir derinliğe inmeden önce üstteki bütün katmanı üretir ve sınırda tutar.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yze3-title yze3-desc">
      <title id="yze3-title">Derinlikle üstel büyüyen arama ağacı</title>
      <desc id="yze3-desc">Kökte 1, birinci derinlikte 3, ikinci derinlikte 9, üçüncü derinlikte 27 düğüm bulunur. Toplam 40 düğümdür. Sağdaki sütun her katmandaki düğüm sayısını b üzeri d olarak verir.</desc>

      <path class="l l-thin" d="M299 40 L126 105" />
      <path class="l l-thin" d="M299 40 L299 105" />
      <path class="l l-thin" d="M299 40 L472 105" />
      <path class="l l-thin" d="M126 105 L69 170" />
      <path class="l l-thin" d="M126 105 L126 170" />
      <path class="l l-thin" d="M126 105 L184 170" />
      <path class="l l-thin" d="M299 105 L242 170" />
      <path class="l l-thin" d="M299 105 L299 170" />
      <path class="l l-thin" d="M299 105 L357 170" />
      <path class="l l-thin" d="M472 105 L414 170" />
      <path class="l l-thin" d="M472 105 L472 170" />
      <path class="l l-thin" d="M472 105 L530 170" />
      <path class="l l-thin" d="M69 170 L50 235" />
      <path class="l l-thin" d="M69 170 L69 235" />
      <path class="l l-thin" d="M69 170 L88 235" />
      <path class="l l-thin" d="M126 170 L107 235" />
      <path class="l l-thin" d="M126 170 L126 235" />
      <path class="l l-thin" d="M126 170 L146 235" />
      <path class="l l-thin" d="M184 170 L165 235" />
      <path class="l l-thin" d="M184 170 L184 235" />
      <path class="l l-thin" d="M184 170 L203 235" />
      <path class="l l-thin" d="M242 170 L222 235" />
      <path class="l l-thin" d="M242 170 L242 235" />
      <path class="l l-thin" d="M242 170 L261 235" />
      <path class="l l-thin" d="M299 170 L280 235" />
      <path class="l l-thin" d="M299 170 L299 235" />
      <path class="l l-thin" d="M299 170 L318 235" />
      <path class="l l-thin" d="M357 170 L338 235" />
      <path class="l l-thin" d="M357 170 L357 235" />
      <path class="l l-thin" d="M357 170 L376 235" />
      <path class="l l-thin" d="M414 170 L395 235" />
      <path class="l l-thin" d="M414 170 L414 235" />
      <path class="l l-thin" d="M414 170 L434 235" />
      <path class="l l-thin" d="M472 170 L453 235" />
      <path class="l l-thin" d="M472 170 L472 235" />
      <path class="l l-thin" d="M472 170 L491 235" />
      <path class="l l-thin" d="M530 170 L510 235" />
      <path class="l l-thin" d="M530 170 L530 235" />
      <path class="l l-thin" d="M530 170 L549 235" />

      <circle class="dot-accent" cx="299" cy="40" r="8" />
      <circle class="dot" cx="126" cy="105" r="7" />
      <circle class="dot" cx="299" cy="105" r="7" />
      <circle class="dot" cx="472" cy="105" r="7" />
      <circle class="dot" cx="69" cy="170" r="6" />
      <circle class="dot" cx="126" cy="170" r="6" />
      <circle class="dot" cx="184" cy="170" r="6" />
      <circle class="dot" cx="242" cy="170" r="6" />
      <circle class="dot" cx="299" cy="170" r="6" />
      <circle class="dot" cx="357" cy="170" r="6" />
      <circle class="dot" cx="414" cy="170" r="6" />
      <circle class="dot" cx="472" cy="170" r="6" />
      <circle class="dot" cx="530" cy="170" r="6" />
      <circle class="dot" cx="50" cy="235" r="5" />
      <circle class="dot" cx="69" cy="235" r="5" />
      <circle class="dot" cx="88" cy="235" r="5" />
      <circle class="dot" cx="107" cy="235" r="5" />
      <circle class="dot" cx="126" cy="235" r="5" />
      <circle class="dot" cx="146" cy="235" r="5" />
      <circle class="dot" cx="165" cy="235" r="5" />
      <circle class="dot" cx="184" cy="235" r="5" />
      <circle class="dot" cx="203" cy="235" r="5" />
      <circle class="dot" cx="222" cy="235" r="5" />
      <circle class="dot" cx="242" cy="235" r="5" />
      <circle class="dot" cx="261" cy="235" r="5" />
      <circle class="dot" cx="280" cy="235" r="5" />
      <circle class="dot" cx="299" cy="235" r="5" />
      <circle class="dot" cx="318" cy="235" r="5" />
      <circle class="dot" cx="338" cy="235" r="5" />
      <circle class="dot" cx="357" cy="235" r="5" />
      <circle class="dot" cx="376" cy="235" r="5" />
      <circle class="dot" cx="395" cy="235" r="5" />
      <circle class="dot" cx="414" cy="235" r="5" />
      <circle class="dot" cx="434" cy="235" r="5" />
      <circle class="dot" cx="453" cy="235" r="5" />
      <circle class="dot" cx="472" cy="235" r="5" />
      <circle class="dot" cx="491" cy="235" r="5" />
      <circle class="dot" cx="510" cy="235" r="5" />
      <circle class="dot" cx="530" cy="235" r="5" />
      <circle class="dot" cx="549" cy="235" r="5" />

      <path class="l l-thin l-dash" d="M580 20 V255" />
      <text class="t-xs t-muted t-start" x="596" y="40">derinlik 0</text>
      <text class="t-b t-end" x="700" y="40">1</text>
      <text class="t-xs t-muted t-end" x="672" y="40">b⁰ =</text>
      <text class="t-xs t-muted t-start" x="596" y="105">derinlik 1</text>
      <text class="t-b t-end" x="700" y="105">3</text>
      <text class="t-xs t-muted t-end" x="672" y="105">b¹ =</text>
      <text class="t-xs t-muted t-start" x="596" y="170">derinlik 2</text>
      <text class="t-b t-end" x="700" y="170">9</text>
      <text class="t-xs t-muted t-end" x="672" y="170">b² =</text>
      <text class="t-xs t-muted t-start" x="596" y="235">derinlik 3</text>
      <text class="t-b t-end" x="700" y="235">27</text>
      <text class="t-xs t-muted t-end" x="672" y="235">b³ =</text>
      <text class="t-sm" x="360" y="278">Toplam 1 + 3 + 9 + 27 = 40 düğüm. b = 10 olsaydı yalnızca derinlik 3 bile 1.000 düğüm olurdu.</text>
    </svg>
  </DiagramFrame>
</template>
