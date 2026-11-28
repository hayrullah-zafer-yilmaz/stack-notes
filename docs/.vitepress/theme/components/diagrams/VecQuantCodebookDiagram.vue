<template>
  <DiagramFrame caption="Kod kitabıyla nicemleme. k-ortalamalar dört merkez buldu (vurgulu kareler, 0–3). Her nokta en yakın merkezin numarasıyla saklanır: iki ondalıklı sayı yerine 2 bitlik bir kod. Kesikli çizgiler her noktanın hangi merkezle temsil edildiğini, yani nicemleme hatasını gösterir. Merkez sayısı arttıkça hata küçülür ama kod kitabı büyür.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="vcd13-title vcd13-desc">
      <title id="vcd13-title">Kod kitabı ve k-ortalamalar ile vektör nicemleme</title>
      <desc id="vcd13-desc">Solda iki boyutlu bir düzlemde dört nokta bulutu ve her bulutun ortasında numaralı bir merkez; noktalardan merkezlerine kesikli çizgiler. Sağda kod kitabı tablosu: 0 numara 4,99 ve 4,55; 1 numara 3,94 ve 0,96; 2 numara 1,07 ve 1,00; 3 numara 2,49 ve 4,01. Altında bir örnek: 0,41 ve 0,43 noktası 2 koduyla saklanır. En altta merkez sayısına göre ortalama hata: 4 merkezde 0,655, 16 merkezde 0,345, 64 merkezde 0,145.</desc>

      <path class="l-axis" d="M40 290 H400" />
      <path class="l-axis" d="M40 290 V30" />
      <path class="l l-thin l-dash" d="M301.0 78.5 L329.4 85.2" />
      <circle class="dot" cx="301.0" cy="78.5" r="3" />
      <path class="l l-thin l-dash" d="M352.5 94.5 L329.4 85.2" />
      <circle class="dot" cx="352.5" cy="94.5" r="3" />
      <path class="l l-thin l-dash" d="M298.6 86.4 L329.4 85.2" />
      <circle class="dot" cx="298.6" cy="86.4" r="3" />
      <path class="l l-thin l-dash" d="M340.5 65.5 L329.4 85.2" />
      <circle class="dot" cx="340.5" cy="65.5" r="3" />
      <path class="l l-thin l-dash" d="M301.2 108.5 L329.4 85.2" />
      <circle class="dot" cx="301.2" cy="108.5" r="3" />
      <path class="l l-thin l-dash" d="M345.8 76.7 L329.4 85.2" />
      <circle class="dot" cx="345.8" cy="76.7" r="3" />
      <path class="l l-thin l-dash" d="M365.0 67.6 L329.4 85.2" />
      <circle class="dot" cx="365.0" cy="67.6" r="3" />
      <path class="l l-thin l-dash" d="M327.1 90.2 L329.4 85.2" />
      <circle class="dot" cx="327.1" cy="90.2" r="3" />
      <path class="l l-thin l-dash" d="M382.2 90.4 L329.4 85.2" />
      <circle class="dot" cx="382.2" cy="90.4" r="3" />
      <path class="l l-thin l-dash" d="M250.3 267.3 L268.5 246.8" />
      <circle class="dot" cx="250.3" cy="267.3" r="3" />
      <path class="l l-thin l-dash" d="M270.7 244.2 L268.5 246.8" />
      <circle class="dot" cx="270.7" cy="244.2" r="3" />
      <path class="l l-thin l-dash" d="M260.5 247.9 L268.5 246.8" />
      <circle class="dot" cx="260.5" cy="247.9" r="3" />
      <path class="l l-thin l-dash" d="M274.9 234.3 L268.5 246.8" />
      <circle class="dot" cx="274.9" cy="234.3" r="3" />
      <path class="l l-thin l-dash" d="M294.0 243.0 L268.5 246.8" />
      <circle class="dot" cx="294.0" cy="243.0" r="3" />
      <path class="l l-thin l-dash" d="M227.0 234.2 L268.5 246.8" />
      <circle class="dot" cx="227.0" cy="234.2" r="3" />
      <path class="l l-thin l-dash" d="M235.6 249.9 L268.5 246.8" />
      <circle class="dot" cx="235.6" cy="249.9" r="3" />
      <path class="l l-thin l-dash" d="M234.3 246.8 L268.5 246.8" />
      <circle class="dot" cx="234.3" cy="246.8" r="3" />
      <path class="l l-thin l-dash" d="M250.5 243.0 L268.5 246.8" />
      <circle class="dot" cx="250.5" cy="243.0" r="3" />
      <path class="l l-thin l-dash" d="M178.6 245.9 L102.1 245.0" />
      <circle class="dot" cx="178.6" cy="245.9" r="3" />
      <path class="l l-thin l-dash" d="M121.6 268.8 L102.1 245.0" />
      <circle class="dot" cx="121.6" cy="268.8" r="3" />
      <path class="l l-thin l-dash" d="M95.4 233.1 L102.1 245.0" />
      <circle class="dot" cx="95.4" cy="233.1" r="3" />
      <path class="l l-thin l-dash" d="M99.9 238.3 L102.1 245.0" />
      <circle class="dot" cx="99.9" cy="238.3" r="3" />
      <path class="l l-thin l-dash" d="M104.5 263.1 L102.1 245.0" />
      <circle class="dot" cx="104.5" cy="263.1" r="3" />
      <path class="l l-thin l-dash" d="M115.1 259.6 L102.1 245.0" />
      <circle class="dot" cx="115.1" cy="259.6" r="3" />
      <path class="l l-thin l-dash" d="M145.5 254.1 L102.1 245.0" />
      <circle class="dot" cx="145.5" cy="254.1" r="3" />
      <path class="l l-thin l-dash" d="M118.0 245.0 L102.1 245.0" />
      <circle class="dot" cx="118.0" cy="245.0" r="3" />
      <path class="l l-thin l-dash" d="M124.2 255.8 L102.1 245.0" />
      <circle class="dot" cx="124.2" cy="255.8" r="3" />
      <path class="l l-thin l-dash" d="M207.6 111.8 L184.4 109.6" />
      <circle class="dot" cx="207.6" cy="111.8" r="3" />
      <path class="l l-thin l-dash" d="M213.7 98.3 L184.4 109.6" />
      <circle class="dot" cx="213.7" cy="98.3" r="3" />
      <path class="l l-thin l-dash" d="M187.7 123.6 L184.4 109.6" />
      <circle class="dot" cx="187.7" cy="123.6" r="3" />
      <path class="l l-thin l-dash" d="M202.2 101.1 L184.4 109.6" />
      <circle class="dot" cx="202.2" cy="101.1" r="3" />
      <path class="l l-thin l-dash" d="M222.5 116.3 L184.4 109.6" />
      <circle class="dot" cx="222.5" cy="116.3" r="3" />
      <path class="l l-thin l-dash" d="M197.3 100.4 L184.4 109.6" />
      <circle class="dot" cx="197.3" cy="100.4" r="3" />
      <path class="l l-thin l-dash" d="M191.0 105.8 L184.4 109.6" />
      <circle class="dot" cx="191.0" cy="105.8" r="3" />
      <path class="l l-thin l-dash" d="M188.6 120.3 L184.4 109.6" />
      <circle class="dot" cx="188.6" cy="120.3" r="3" />
      <path class="l l-thin l-dash" d="M160.9 116.7 L184.4 109.6" />
      <circle class="dot" cx="160.9" cy="116.7" r="3" />
      <rect class="n-accent" x="320.4" y="76.2" width="18" height="18" rx="3" />
      <text class="t-xs t-b t-mono t-on-accent" x="329.4" y="85.2">0</text>
      <rect class="n-accent" x="259.5" y="237.8" width="18" height="18" rx="3" />
      <text class="t-xs t-b t-mono t-on-accent" x="268.5" y="246.8">1</text>
      <rect class="n-accent" x="93.1" y="236.0" width="18" height="18" rx="3" />
      <text class="t-xs t-b t-mono t-on-accent" x="102.1" y="245.0">2</text>
      <rect class="n-accent" x="175.4" y="100.6" width="18" height="18" rx="3" />
      <text class="t-xs t-b t-mono t-on-accent" x="184.4" y="109.6">3</text>

      <text class="t-sm t-b" x="560" y="24">Kod kitabı (k = 4)</text>
      <rect class="n" x="430" y="38" width="260" height="26" rx="4" />
      <text class="t-xs t-mono t-start" x="444" y="51">0 → (4,99; 4,55)</text>
      <rect class="n" x="430" y="68" width="260" height="26" rx="4" />
      <text class="t-xs t-mono t-start" x="444" y="81">1 → (3,94; 0,96)</text>
      <rect class="n-accent" x="430" y="98" width="260" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent t-start" x="444" y="111">2 → (1,07; 1,00)</text>
      <rect class="n" x="430" y="128" width="260" height="26" rx="4" />
      <text class="t-xs t-mono t-start" x="444" y="141">3 → (2,49; 4,01)</text>

      <rect class="n-tip" x="430" y="166" width="260" height="44" rx="6" />
      <text class="t-xs t-on-tip" x="560" y="180">nokta (0,41; 0,43) → kod 2</text>
      <text class="t-xs t-on-tip" x="560" y="198">2 ondalıklı sayı yerine 2 bit</text>

      <text class="t-xs t-b t-start" x="430" y="232">merkez sayısı ve ortalama hata</text>
      <text class="t-xs t-mono t-start" x="430" y="254">k = 4</text>
      <text class="t-xs t-mono t-start" x="500" y="254">2 bit</text>
      <text class="t-xs t-mono t-end" x="690" y="254">0,655</text>
      <text class="t-xs t-mono t-start" x="430" y="272">k = 16</text>
      <text class="t-xs t-mono t-start" x="500" y="272">4 bit</text>
      <text class="t-xs t-mono t-end" x="690" y="272">0,345</text>
      <text class="t-xs t-mono t-start" x="430" y="290">k = 64</text>
      <text class="t-xs t-mono t-start" x="500" y="290">6 bit</text>
      <text class="t-xs t-mono t-end" x="690" y="290">0,145</text>
    </svg>
  </DiagramFrame>
</template>
