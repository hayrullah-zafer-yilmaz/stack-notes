<template>
  <DiagramFrame caption="Eş geçim sayımı. Solda derlemden altı cümle: hedef sözcük vurgulu, pencere içindeki komşuları mavi. Sağda kedi ve köpek için sayım vektörlerinin bir kısmı. Yeşil sütunlar iki sözcüğün ortak komşularıdır, turuncu sütunlar yalnızca birinde geçer. Ortak komşu çok olduğu için iki vektör aynı yöne bakar.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vcb8-title vcb8-desc">
      <title id="vcb8-title">Bağlam pencerelerinden eş geçim vektörlerine</title>
      <desc id="vcb8-desc">Solda altı kısa cümle alt alta: kedi süt içti, köpek su içti, kedi bahçede uyudu, köpek bahçede uyudu, kedi mama yedi, köpek mama yedi. Her cümlede ilk sözcük vurgulu. Bir ok sağdaki tabloya gider. Tablonun sütunları süt, su, içti, bahçede, uyudu, mama, yedi, tatlı; satırları kedi ve köpek. Kedi satırında süt 1, su 0; köpek satırında süt 0, su 1; diğer altı sütun ikisinde de 1'dir ve vurgulanmıştır. Altta altı ortak komşu ve kosinüs 0,86 yazılıdır.</desc>
      <defs>
        <marker id="vcb8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="24" y="24">derlemden cümleler</text>
      <rect class="n-accent" x="24" y="44" width="50" height="24" rx="4" />
      <text class="t-xs t-b t-on-accent" x="49" y="56">kedi</text>
      <rect class="n-info" x="80" y="44" width="42" height="24" rx="4" />
      <text class="t-xs t-on-info" x="101" y="56">süt</text>
      <rect class="n-info" x="128" y="44" width="50" height="24" rx="4" />
      <text class="t-xs t-on-info" x="153" y="56">içti</text>
      <rect class="n-accent" x="24" y="78" width="58" height="24" rx="4" />
      <text class="t-xs t-b t-on-accent" x="53" y="90">köpek</text>
      <rect class="n-info" x="88" y="78" width="34" height="24" rx="4" />
      <text class="t-xs t-on-info" x="105" y="90">su</text>
      <rect class="n-info" x="128" y="78" width="50" height="24" rx="4" />
      <text class="t-xs t-on-info" x="153" y="90">içti</text>
      <rect class="n-accent" x="24" y="112" width="50" height="24" rx="4" />
      <text class="t-xs t-b t-on-accent" x="49" y="124">kedi</text>
      <rect class="n-info" x="80" y="112" width="74" height="24" rx="4" />
      <text class="t-xs t-on-info" x="117" y="124">bahçede</text>
      <rect class="n-info" x="160" y="112" width="58" height="24" rx="4" />
      <text class="t-xs t-on-info" x="189" y="124">uyudu</text>
      <rect class="n-accent" x="24" y="146" width="58" height="24" rx="4" />
      <text class="t-xs t-b t-on-accent" x="53" y="158">köpek</text>
      <rect class="n-info" x="88" y="146" width="74" height="24" rx="4" />
      <text class="t-xs t-on-info" x="125" y="158">bahçede</text>
      <rect class="n-info" x="168" y="146" width="58" height="24" rx="4" />
      <text class="t-xs t-on-info" x="197" y="158">uyudu</text>
      <rect class="n-accent" x="24" y="180" width="50" height="24" rx="4" />
      <text class="t-xs t-b t-on-accent" x="49" y="192">kedi</text>
      <rect class="n-info" x="80" y="180" width="50" height="24" rx="4" />
      <text class="t-xs t-on-info" x="105" y="192">mama</text>
      <rect class="n-info" x="136" y="180" width="50" height="24" rx="4" />
      <text class="t-xs t-on-info" x="161" y="192">yedi</text>
      <rect class="n-accent" x="24" y="214" width="58" height="24" rx="4" />
      <text class="t-xs t-b t-on-accent" x="53" y="226">köpek</text>
      <rect class="n-info" x="88" y="214" width="50" height="24" rx="4" />
      <text class="t-xs t-on-info" x="113" y="226">mama</text>
      <rect class="n-info" x="144" y="214" width="50" height="24" rx="4" />
      <text class="t-xs t-on-info" x="169" y="226">yedi</text>

      <path class="l" d="M250 140 H300" marker-end="url(#vcb8-ah)" />
      <text class="t-xs t-muted" x="275" y="124">komşuları</text>
      <text class="t-xs t-muted" x="275" y="158">say</text>

      <text class="t-sm t-b" x="528" y="64">sayım vektörlerinden bir kesit</text>
      <text class="t-xs" x="378" y="96">süt</text>
      <text class="t-xs" x="420" y="96">su</text>
      <text class="t-xs" x="464" y="96">içti</text>
      <text class="t-xs" x="506" y="96">bahçede</text>
      <text class="t-xs" x="550" y="96">uyudu</text>
      <text class="t-xs" x="592" y="96">mama</text>
      <text class="t-xs" x="636" y="96">yedi</text>
      <text class="t-xs" x="678" y="96">tatlı</text>
      <text class="t-sm t-b t-end" x="348" y="128">kedi</text>
      <rect class="n-warn" x="356" y="112" width="43" height="32" />
      <rect class="n" x="399" y="112" width="43" height="32" />
      <rect class="n-tip" x="442" y="112" width="43" height="32" />
      <rect class="n-tip" x="485" y="112" width="43" height="32" />
      <rect class="n-tip" x="528" y="112" width="43" height="32" />
      <rect class="n-tip" x="571" y="112" width="43" height="32" />
      <rect class="n-tip" x="614" y="112" width="43" height="32" />
      <rect class="n-tip" x="657" y="112" width="43" height="32" />
      <text class="t-sm t-mono t-on-warn" x="378" y="128">1</text>
      <text class="t-sm t-mono t-muted" x="420" y="128">0</text>
      <text class="t-sm t-mono t-on-tip" x="464" y="128">1</text>
      <text class="t-sm t-mono t-on-tip" x="506" y="128">1</text>
      <text class="t-sm t-mono t-on-tip" x="550" y="128">1</text>
      <text class="t-sm t-mono t-on-tip" x="592" y="128">1</text>
      <text class="t-sm t-mono t-on-tip" x="636" y="128">1</text>
      <text class="t-sm t-mono t-on-tip" x="678" y="128">1</text>
      <text class="t-sm t-b t-end" x="348" y="160">köpek</text>
      <rect class="n" x="356" y="144" width="43" height="32" />
      <rect class="n-warn" x="399" y="144" width="43" height="32" />
      <rect class="n-tip" x="442" y="144" width="43" height="32" />
      <rect class="n-tip" x="485" y="144" width="43" height="32" />
      <rect class="n-tip" x="528" y="144" width="43" height="32" />
      <rect class="n-tip" x="571" y="144" width="43" height="32" />
      <rect class="n-tip" x="614" y="144" width="43" height="32" />
      <rect class="n-tip" x="657" y="144" width="43" height="32" />
      <text class="t-sm t-mono t-muted" x="378" y="160">0</text>
      <text class="t-sm t-mono t-on-warn" x="420" y="160">1</text>
      <text class="t-sm t-mono t-on-tip" x="464" y="160">1</text>
      <text class="t-sm t-mono t-on-tip" x="506" y="160">1</text>
      <text class="t-sm t-mono t-on-tip" x="550" y="160">1</text>
      <text class="t-sm t-mono t-on-tip" x="592" y="160">1</text>
      <text class="t-sm t-mono t-on-tip" x="636" y="160">1</text>
      <text class="t-sm t-mono t-on-tip" x="678" y="160">1</text>

      <rect class="n-accent" x="356" y="196" width="344" height="52" rx="6" />
      <text class="t-sm t-b t-on-accent" x="528" y="214">6 ortak komşu, 1'er farklı komşu</text>
      <text class="t-xs t-mono t-on-accent" x="528" y="234">kosinüs(kedi, köpek) = 6 / 7 ≈ 0,86</text>
    </svg>
  </DiagramFrame>
</template>
