<template>
  <DiagramFrame caption="Dikey ölçeklemede aynı sistemi daha büyük bir makineye taşırsınız: kod değişmez, ama satın alabileceğiniz en büyük makine bir sınırdır ve tek makine tek arıza noktasıdır. Yatay ölçeklemede iki ayrı kol vardır. Veriyi parçalara bölmek (sütunlar) kapasiteyi artırır; her parçanın kopyasını tutmak (satırlar) okuma verimini ve dayanıklılığı artırır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="vch2-title vch2-desc">
      <title id="vch2-title">Dikey ve yatay ölçekleme</title>
      <desc id="vch2-desc">Solda küçük bir makineden büyük bir makineye giden ok: dikey ölçekleme. Sağda iki sütun ve iki satırlık bir ızgara: sütunlar parça 1 ve parça 2, satırlar kopya 1 ve kopya 2. Sütunlar boyunca parçalama kapasiteyi, satırlar boyunca kopyalama okuma verimini artırır.</desc>
      <defs>
        <marker id="vch2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vch2-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="175" y="22">Dikey ölçekleme</text>
      <rect class="n" x="30" y="85" width="90" height="64" rx="6" />
      <text class="t-sm t-b" x="75" y="108">1 makine</text>
      <text class="t-xs t-muted" x="75" y="128">64 GB RAM</text>
      <path class="l" d="M124 117 H164" marker-end="url(#vch2-ah)" />
      <rect class="n-accent" x="170" y="48" width="150" height="138" rx="6" />
      <text class="t-sm t-b t-on-accent" x="245" y="104">1 büyük makine</text>
      <text class="t-xs t-on-accent" x="245" y="126">512 GB RAM</text>
      <text class="t-xs t-on-accent" x="245" y="144">daha çok çekirdek</text>
      <text class="t-xs t-tip" x="175" y="212">kolay: kod ve yapı değişmez</text>
      <text class="t-xs t-warn" x="175" y="230">sınır: alınabilecek en büyük makine</text>
      <text class="t-xs t-warn" x="175" y="248">tek makine, tek arıza noktası</text>

      <path class="l-thin l-dash" d="M355 16 V256" />

      <text class="t-b" x="545" y="22">Yatay ölçekleme</text>
      <text class="t-xs t-muted" x="485" y="54">parça 1</text>
      <text class="t-xs t-muted" x="615" y="54">parça 2</text>
      <text class="t-xs t-muted t-end" x="420" y="95">kopya 1</text>
      <text class="t-xs t-muted t-end" x="420" y="160">kopya 2</text>
      <rect class="n-info" x="430" y="70" width="110" height="50" rx="6" />
      <text class="t-sm t-on-info" x="485" y="88">P1</text>
      <text class="t-xs t-on-info" x="485" y="106">verinin yarısı</text>
      <rect class="n-tip" x="560" y="70" width="110" height="50" rx="6" />
      <text class="t-sm t-on-tip" x="615" y="88">P2</text>
      <text class="t-xs t-on-tip" x="615" y="106">öbür yarısı</text>
      <rect class="n-info" x="430" y="135" width="110" height="50" rx="6" />
      <text class="t-sm t-on-info" x="485" y="153">P1 kopyası</text>
      <text class="t-xs t-on-info" x="485" y="171">aynı veri</text>
      <rect class="n-tip" x="560" y="135" width="110" height="50" rx="6" />
      <text class="t-sm t-on-tip" x="615" y="153">P2 kopyası</text>
      <text class="t-xs t-on-tip" x="615" y="171">aynı veri</text>
      <path class="l-accent" d="M440 200 H660" marker-start="url(#vch2-aha)" marker-end="url(#vch2-aha)" />
      <path class="l-accent" d="M688 76 V180" marker-start="url(#vch2-aha)" marker-end="url(#vch2-aha)" />
      <text class="t-xs t-accent" x="550" y="220">parçalama → kapasite (bellek, disk)</text>
      <text class="t-xs t-accent" x="550" y="240">kopyalama → okuma verimi, dayanıklılık</text>
    </svg>
  </DiagramFrame>
</template>
