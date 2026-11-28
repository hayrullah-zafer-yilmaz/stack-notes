<template>
  <DiagramFrame caption="İki rastgele hiperdüzlem (iki boyutta iki doğru) düzlemi dört bölgeye ayırır. Her vektör, her doğrunun hangi tarafında olduğunu gösteren bir bit alır; iki bit birlikte vektörün kovasını belirler. Sorgu yalnızca kendi kovasındaki vektörlerle karşılaştırılır. Sınırın hemen öbür yanında kalan gerçek bir komşu kaçırılabilir; farklı hiperdüzlemlerle kurulan ek tablolar bu riski azaltır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcd9-title vcd9-desc">
      <title id="vcd9-title">Rastgele hiperdüzlemlerle konuma duyarlı karma</title>
      <desc id="vcd9-desc">Solda iki doğrunun dört bölgeye ayırdığı bir düzlem. Bölgeler 11, 01, 10 ve 00 kodlarıyla etiketli. Dokuz nokta ve bir sorgu var; sorgu 11 bölgesinde, aynı bölgede üç nokta vurgulu. Sağda kova tablosu: 11 kovasında 1, 2 ve 3 numaralı vektörler, 01'de 4 ve 5, 10'da 6 ve 7, 00'da 8 ve 9. Altta not: sorgu yalnızca 3 vektörle karşılaştırılır.</desc>

      <path class="n-accent" d="M200 160 L360 117 L360 20 L250 20 Z" />
      <path class="l" d="M40 203 L360 117" />
      <path class="l" d="M150 300 L250 20" />
      <text class="t-xs t-b t-muted t-start" x="364" y="120">h1</text>
      <text class="t-xs t-b t-muted t-start" x="256" y="22">h2</text>

      <text class="t-lg t-mono t-on-accent" x="330" y="45">11</text>
      <text class="t-lg t-mono t-muted" x="70" y="40">01</text>
      <text class="t-lg t-mono t-muted" x="340" y="270">10</text>
      <text class="t-lg t-mono t-muted" x="60" y="285">00</text>

      <circle class="dot-accent" cx="262" cy="58" r="5" />
      <text class="t-xs t-start" x="270" y="58">#1</text>
      <circle class="dot-accent" cx="330" cy="100" r="5" />
      <text class="t-xs t-start" x="338" y="100">#2</text>
      <circle class="dot-accent" cx="270" cy="115" r="5" />
      <text class="t-xs t-start" x="278" y="115">#3</text>
      <circle class="dot" cx="90" cy="70" r="5" />
      <text class="t-xs t-start" x="98" y="70">#4</text>
      <circle class="dot" cx="150" cy="130" r="5" />
      <text class="t-xs t-start" x="158" y="130">#5</text>
      <circle class="dot" cx="260" cy="200" r="5" />
      <text class="t-xs t-start" x="268" y="200">#6</text>
      <circle class="dot" cx="330" cy="180" r="5" />
      <text class="t-xs t-start" x="338" y="180">#7</text>
      <circle class="dot" cx="90" cy="250" r="5" />
      <text class="t-xs t-start" x="98" y="250">#8</text>
      <circle class="dot" cx="140" cy="220" r="5" />
      <text class="t-xs t-start" x="148" y="220">#9</text>

      <rect class="n-warn" x="299" y="64" width="12" height="12" rx="2" />
      <text class="t-xs t-b t-warn t-end" x="294" y="80">sorgu</text>

      <text class="t-sm t-b" x="555" y="24">Kovalar (2 bit, 1 tablo)</text>
      <rect class="n-accent" x="420" y="40" width="270" height="34" rx="6" />
      <text class="t-sm t-mono t-on-accent t-start" x="434" y="57">11 → #1 #2 #3</text>
      <text class="t-xs t-on-accent t-end" x="680" y="57">sorgunun kovası</text>
      <rect class="n" x="420" y="80" width="270" height="30" rx="6" />
      <text class="t-sm t-mono t-start" x="434" y="95">01 → #4 #5</text>
      <rect class="n" x="420" y="116" width="270" height="30" rx="6" />
      <text class="t-sm t-mono t-start" x="434" y="131">10 → #6 #7</text>
      <rect class="n" x="420" y="152" width="270" height="30" rx="6" />
      <text class="t-sm t-mono t-start" x="434" y="167">00 → #8 #9</text>

      <rect class="n-tip" x="420" y="200" width="270" height="80" rx="8" />
      <text class="t-xs t-b t-on-tip" x="555" y="220">Sorgu yalnızca 3 vektörle</text>
      <text class="t-xs t-b t-on-tip" x="555" y="236">tam olarak karşılaştırılır</text>
      <text class="t-xs t-on-tip" x="555" y="258">sınırın öbür yanındaki bir komşu</text>
      <text class="t-xs t-on-tip" x="555" y="272">kaçabilir: ek tablolar yardım eder</text>
    </svg>
  </DiagramFrame>
</template>
