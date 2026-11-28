<template>
  <DiagramFrame caption="Boyut sınırları yapıya saygı göstererek uygulanır. Sınırı aşan bölüm paragraf sınırından bölünür ve her kısım aynı yolu taşır. Aynı daldaki iki küçük parça birleşir ve yolu ortak ebeveyn olur. Farklı dallardaki küçük parçalar ise, ne kadar küçük olurlarsa olsunlar, birleştirilmez. Sayılar sayfadaki örnekten alındı: en çok 15, en az 8 sözcük.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r06b-title r06b-desc">
      <title id="r06b-title">Hiyerarşik parçalamada bölme ve birleştirme</title>
      <desc id="r06b-desc">Üç satır. Bölme satırında 23 sözcüklük 1.1 bölümü, paragraf sınırından 12 ve 11 sözcüklük iki kısma ayrılır. Birleştirme satırında 4 sözcüklük p3 ile 7 sözcüklük p4, aynı dalda oldukları için 14 sözcüklük tek parçaya birleşir. Dal sınırı satırında 6 sözcüklük p2 ile 4 sözcüklük p3 farklı dallarda olduğu için ayrı kalır.</desc>
      <defs>
        <marker id="r06b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="r06b-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="56">Bölme</text>
      <text class="t-xs t-muted t-start" x="20" y="74">uzun bölüm</text>
      <rect class="n-warn" x="130" y="38" width="210" height="48" rx="6" />
      <text class="t-xs t-b t-on-warn" x="235" y="54">1.1 Hak edilen süre</text>
      <text class="t-xs t-on-warn" x="235" y="72">23 sözcük &gt; 15 sınırı</text>
      <text class="t-xs" x="400" y="46">paragraf</text>
      <text class="t-xs" x="400" y="60">sınırından böl</text>
      <path class="l" d="M350 72 H452" marker-end="url(#r06b-ah)" />
      <rect class="n-tip" x="460" y="34" width="240" height="26" rx="6" />
      <text class="t-xs t-on-tip" x="580" y="47">p1.1 · 12 sözcük · kısım 1/2</text>
      <rect class="n-tip" x="460" y="64" width="240" height="26" rx="6" />
      <text class="t-xs t-on-tip" x="580" y="77">p1.2 · 11 sözcük · kısım 2/2</text>

      <path class="l l-thin l-dash" d="M20 104 H700" />

      <text class="t-sm t-b t-start" x="20" y="140">Birleştirme</text>
      <text class="t-xs t-muted t-start" x="20" y="158">aynı dal</text>
      <rect class="n" x="130" y="118" width="210" height="26" rx="6" />
      <text class="t-xs" x="235" y="131">p3 · 4 sözcük · düzey 2</text>
      <rect class="n" x="130" y="148" width="210" height="26" rx="6" />
      <text class="t-xs" x="235" y="161">p4 · 7 sözcük · düzey 3</text>
      <text class="t-xs" x="400" y="128">aynı dal:</text>
      <text class="t-xs" x="400" y="142">birleştir</text>
      <path class="l" d="M350 152 H452" marker-end="url(#r06b-ah)" />
      <rect class="n-tip" x="460" y="124" width="240" height="44" rx="6" />
      <text class="t-xs t-b t-on-tip" x="580" y="139">p3+p4 · 14 sözcük</text>
      <text class="t-xs t-on-tip" x="580" y="155">yol: … &gt; 2. Hastalık izni</text>

      <path class="l l-thin l-dash" d="M20 188 H700" />

      <text class="t-sm t-b t-start" x="20" y="222">Dal sınırı</text>
      <text class="t-xs t-muted t-start" x="20" y="240">farklı dallar</text>
      <rect class="n" x="130" y="200" width="210" height="26" rx="6" />
      <text class="t-xs" x="235" y="213">p2 · 6 sözcük · 1. Yıllık izin</text>
      <rect class="n" x="130" y="232" width="210" height="26" rx="6" />
      <text class="t-xs" x="235" y="245">p3 · 4 sözcük · 2. Hastalık izni</text>
      <path class="l-danger l-dash" d="M126 229 H344" />
      <text class="t-xs t-danger" x="400" y="210">farklı dal:</text>
      <text class="t-xs t-danger" x="400" y="224">birleştirme yok</text>
      <path class="l-danger" d="M350 236 H452" marker-end="url(#r06b-ahd)" />
      <rect class="n-plain" x="460" y="200" width="240" height="26" rx="6" />
      <text class="t-xs" x="580" y="213">p2 ayrı kalır</text>
      <rect class="n-plain" x="460" y="232" width="240" height="26" rx="6" />
      <text class="t-xs" x="580" y="245">p3 ayrı kalır</text>
    </svg>
  </DiagramFrame>
</template>
