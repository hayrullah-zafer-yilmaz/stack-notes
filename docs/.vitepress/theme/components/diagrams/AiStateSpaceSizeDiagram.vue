<template>
  <DiagramFrame caption="Durum uzaylarının büyüklüğü, logaritmik ölçekte. Çubuk her çizgi aralığında 10 milyar kat büyür. Küçük bulmacalar birkaç düzine durumdan oluşurken 8 bulmacası 181.440, Rubik küpü yaklaşık 43 kentilyon durum içerir. Satrançtaki yasal konumların sayısı için Tromp ve Österlund yaklaşık 4,8 × 10⁴⁴ tahmin eder.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="yze12-title yze12-desc">
      <title id="yze12-title">Bazı problemlerin durum uzayı büyüklükleri</title>
      <desc id="yze12-desc">Logaritmik ölçekli yatay çubuklar: nehir geçişi 10 güvenli durum, su testisi 16 durum, 8 bulmacası 181.440 durum, 15 bulmacası yaklaşık 10 üzeri 13, Rubik küpü yaklaşık 4,3 çarpı 10 üzeri 19, satranç yasal konumları yaklaşık 4,8 çarpı 10 üzeri 44.</desc>

      <path class="l l-thin l-dash" d="M220 24 V272" />
      <text class="t-xs t-muted" x="220" y="288">10⁰</text>
      <path class="l l-thin l-dash" d="M324 24 V272" />
      <text class="t-xs t-muted" x="324" y="288">10¹⁰</text>
      <path class="l l-thin l-dash" d="M429 24 V272" />
      <text class="t-xs t-muted" x="429" y="288">10²⁰</text>
      <path class="l l-thin l-dash" d="M533 24 V272" />
      <text class="t-xs t-muted" x="533" y="288">10³⁰</text>
      <path class="l l-thin l-dash" d="M638 24 V272" />
      <text class="t-xs t-muted" x="638" y="288">10⁴⁰</text>
      <path class="l-axis" d="M220 272 H690" />
      <text class="t-xs t-muted" x="455" y="312">durum sayısı (logaritmik ölçek)</text>

      <text class="t-sm t-b t-end" x="208" y="38">Nehir geçişi</text>
      <text class="t-xs t-muted t-end" x="208" y="54">10 güvenli durum</text>
      <rect class="n-accent" x="220" y="30" width="10" height="22" rx="3" />

      <text class="t-sm t-b t-end" x="208" y="78">Su testisi (3 L, 5 L)</text>
      <text class="t-xs t-muted t-end" x="208" y="94">16 durum</text>
      <rect class="n-accent" x="220" y="70" width="13" height="22" rx="3" />

      <text class="t-sm t-b t-end" x="208" y="118">8 bulmacası</text>
      <text class="t-xs t-muted t-end" x="208" y="134">181.440 durum</text>
      <rect class="n-accent" x="220" y="110" width="55" height="22" rx="3" />

      <text class="t-sm t-b t-end" x="208" y="158">15 bulmacası</text>
      <text class="t-xs t-muted t-end" x="208" y="174">yaklaşık 1,05 × 10¹³</text>
      <rect class="n-warn" x="220" y="150" width="136" height="22" rx="3" />

      <text class="t-sm t-b t-end" x="208" y="198">Rubik küpü</text>
      <text class="t-xs t-muted t-end" x="208" y="214">yaklaşık 4,3 × 10¹⁹</text>
      <rect class="n-warn" x="220" y="190" width="205" height="22" rx="3" />

      <text class="t-sm t-b t-end" x="208" y="238">Satranç (yasal konum)</text>
      <text class="t-xs t-muted t-end" x="208" y="254">yaklaşık 4,8 × 10⁴⁴</text>
      <rect class="n-danger" x="220" y="230" width="467" height="22" rx="3" />
    </svg>
  </DiagramFrame>
</template>
