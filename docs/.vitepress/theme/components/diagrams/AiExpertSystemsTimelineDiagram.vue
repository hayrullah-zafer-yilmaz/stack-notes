<template>
  <DiagramFrame caption="Uzman sistemlerin yükselişi ve düşüşü. Noktalar eşit aralıklıdır, zaman ölçeğini göstermez. 1960'larda DENDRAL ile başlayan çizgi 1980'lerde ticari bir patlamaya dönüşür. 1987'de Lisp makinesi pazarının çökmesi ve bakım maliyetleri, ikinci yapay zeka kışının habercisi olur.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="yzb11-title yzb11-desc">
      <title id="yzb11-title">Uzman sistemlerin zaman çizelgesi</title>
      <desc id="yzb11-desc">Soldan sağa sekiz durak: 1964 DENDRAL, 1970'lerin başı MYCIN, 1979 MYCIN değerlendirmesi, 1980 XCON'un kullanılmaya başlaması, 1981 Japonya'nın Beşinci Nesil projesi, 1985 CLIPS'in geliştirilmeye başlaması, 1986 XCON'un 80.000 siparişi işlemesi, 1987 Lisp makinesi pazarının çökmesi.</desc>

      <path class="l-axis" d="M30 130 H690" />

      <path class="l l-thin" d="M75 102 V124" />
      <circle class="dot" cx="75" cy="130" r="5" />
      <text class="t-sm t-b" x="75" y="46">1964</text>
      <text class="t-xs" x="75" y="70">DENDRAL</text>
      <text class="t-xs t-muted" x="75" y="86">molekül yapısı</text>

      <path class="l l-thin" d="M159 136 V158" />
      <circle class="dot" cx="159" cy="130" r="5" />
      <text class="t-sm t-b" x="159" y="176">1970'ler</text>
      <text class="t-xs" x="159" y="198">MYCIN</text>
      <text class="t-xs t-muted" x="159" y="214">kan enfeksiyonları</text>

      <path class="l l-thin" d="M243 102 V124" />
      <circle class="dot" cx="243" cy="130" r="5" />
      <text class="t-sm t-b" x="243" y="46">1979</text>
      <text class="t-xs" x="243" y="70">MYCIN sınanır</text>
      <text class="t-xs t-muted" x="243" y="86">uzmanlarla kıyas</text>

      <path class="l l-thin" d="M327 136 V158" />
      <circle class="dot" cx="327" cy="130" r="5" />
      <text class="t-sm t-b" x="327" y="176">1980</text>
      <text class="t-xs" x="327" y="198">XCON</text>
      <text class="t-xs t-muted" x="327" y="214">VAX yapılandırması</text>

      <path class="l l-thin" d="M411 102 V124" />
      <circle class="dot" cx="411" cy="130" r="5" />
      <text class="t-sm t-b" x="411" y="46">1981</text>
      <text class="t-xs" x="411" y="70">Beşinci Nesil</text>
      <text class="t-xs t-muted" x="411" y="86">projesi (Japonya)</text>

      <path class="l l-thin" d="M495 136 V158" />
      <circle class="dot" cx="495" cy="130" r="5" />
      <text class="t-sm t-b" x="495" y="176">1985</text>
      <text class="t-xs" x="495" y="198">CLIPS</text>
      <text class="t-xs t-muted" x="495" y="214">NASA</text>

      <path class="l l-thin" d="M579 102 V124" />
      <circle class="dot" cx="579" cy="130" r="5" />
      <text class="t-sm t-b" x="579" y="46">1986</text>
      <text class="t-xs" x="579" y="70">XCON: 80.000</text>
      <text class="t-xs t-muted" x="579" y="86">sipariş işlendi</text>

      <path class="l l-thin" d="M663 136 V158" />
      <circle class="dot-accent" cx="663" cy="130" r="5" />
      <text class="t-sm t-b" x="663" y="176">1987</text>
      <text class="t-xs" x="663" y="198">Lisp makinesi</text>
      <text class="t-xs t-muted" x="663" y="214">pazarı çöker</text>
    </svg>
  </DiagramFrame>
</template>
