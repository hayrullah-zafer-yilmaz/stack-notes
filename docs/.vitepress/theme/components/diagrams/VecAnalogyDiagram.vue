<template>
  <DiagramFrame caption="Benzetme aritmetiği iki boyutta. Yatay eksen kraliyet, dikey eksen erkeklik. “erkek”ten “kadın”a giden fark ile “kral”dan “kraliçe”ye giden fark aynı yöndedir; dört nokta bir paralelkenarın köşeleri gibi durur. kral - erkek + kadın hesabı, kraliçenin konumuna varır. Noktalar sayfadaki elle seçilmiş vektörlerin ilk iki boyutudur; gerçek vektörlerde ilişki yaklaşıktır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vca17-title vca17-desc">
      <title id="vca17-title">kral - erkek + kadın ≈ kraliçe</title>
      <desc id="vca17-desc">İki eksenli bir çizim: yatay kraliyet, dikey erkeklik. Sol üstte erkek, sol altta kadın, sağ üstte kral, sağ altta kraliçe noktaları var. Erkekten kadına ve kraldan kraliçeye inen iki ok paraleldir ve ikisinin yanında aynı fark yazar. Ayrıca erkekten krala ve kadından kraliçeye giden iki kesikli ok da paraleldir ve kraliyet farkı olarak etiketlenmiştir.</desc>
      <defs>
        <marker id="vca17-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vca17-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vca17-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-axis" d="M80 260 H520" marker-end="url(#vca17-aha)" />
      <path class="l-axis" d="M80 260 V24" marker-end="url(#vca17-aha)" />
      <text class="t-sm t-b t-end" x="520" y="282">kraliyet</text>
      <text class="t-sm t-b t-end" x="70" y="30">erkeklik</text>

      <path class="l-accent" d="M100 62 V218" marker-end="url(#vca17-ah)" />
      <path class="l-accent" d="M460 62 V218" marker-end="url(#vca17-ah)" />
      <path class="l-info l-dash" d="M112 50 H446" marker-end="url(#vca17-ahi)" />
      <path class="l-info l-dash" d="M112 230 H446" marker-end="url(#vca17-ahi)" />

      <circle class="dot" cx="100" cy="50" r="7" />
      <text class="t-sm t-b t-start" x="112" y="34">erkek</text>
      <circle class="dot" cx="100" cy="230" r="7" />
      <text class="t-sm t-b t-start" x="112" y="248">kadın</text>
      <circle class="dot" cx="460" cy="50" r="7" />
      <text class="t-sm t-b t-end" x="448" y="34">kral</text>
      <circle class="dot-accent" cx="460" cy="230" r="7" />
      <text class="t-sm t-b t-end" x="448" y="248">kraliçe</text>

      <text class="t-xs t-accent t-start" x="470" y="140">kadın - erkek</text>
      <text class="t-xs t-accent t-start" x="470" y="156">(erkeklik −0,8)</text>
      <text class="t-xs t-info" x="280" y="66">kraliyet farkı</text>

      <rect class="n" x="560" y="90" width="150" height="100" rx="8" />
      <text class="t-xs t-b" x="635" y="108">hesap</text>
      <text class="t-xs t-mono" x="635" y="130">kral    [0,95 0,90]</text>
      <text class="t-xs t-mono" x="635" y="148">− erkek [0,05 0,90]</text>
      <text class="t-xs t-mono" x="635" y="166">+ kadın [0,05 0,10]</text>
      <text class="t-xs t-mono t-accent" x="635" y="182">= [0,95 0,10]</text>
    </svg>
  </DiagramFrame>
</template>
