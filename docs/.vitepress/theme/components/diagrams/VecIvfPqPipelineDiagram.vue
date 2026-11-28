<template>
  <DiagramFrame caption="IVF-PQ'da ekleme ve arama. Ekleme sırasında kaba nicemleyici vektörün hücresini seçer; PQ vektörün kendisini değil, merkezden farkını (artık vektörü) kodlar ve kod o hücrenin listesine yazılır. Aramada sorgu nprobe hücreye bakar; her hücre için sorgunun o merkeze göre artığından bir ADC tablosu kurulur ve listedeki kodlar bu tabloyla puanlanır. İsteğe bağlı son adımda en iyi adaylar gerçek vektörlerle yeniden skorlanır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcg7-title vcg7-desc">
      <title id="vcg7-title">IVF-PQ: ekleme ve arama adımları</title>
      <desc id="vcg7-desc">Üst sırada ekleme adımları: vektör, en yakın merkez, artık vektör, PQ kodu, listeye yazma. Alt sırada arama adımları: sorgu, nprobe merkez, artık ve ADC tablosu, kodları puanlama, yeniden skorlama.</desc>
      <defs>
        <marker id="vcg7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>
      <text class="t-sm t-b t-start" x="20" y="22">Ekleme</text>
      <rect class="n" x="20" y="36" width="120" height="84" rx="6" />
      <text class="t-xs t-b" x="80" y="62">Vektör y</text>
      <text class="t-xs" x="80" y="78">örneğin 768 boyut</text>
      <text class="t-xs" x="80" y="94">3.072 bayt</text>
      <rect class="n-info" x="162" y="36" width="120" height="84" rx="6" />
      <text class="t-xs t-b t-on-info" x="222" y="62">Kaba nicemleyici</text>
      <text class="t-xs t-on-info" x="222" y="78">nlist merkezden</text>
      <text class="t-xs t-on-info" x="222" y="94">en yakını: c</text>
      <rect class="n" x="304" y="36" width="120" height="84" rx="6" />
      <text class="t-xs t-b" x="364" y="62">Artık vektör</text>
      <text class="t-xs" x="364" y="78">r = y − c</text>
      <text class="t-xs" x="364" y="94">merkezden fark</text>
      <rect class="n-accent" x="446" y="36" width="120" height="84" rx="6" />
      <text class="t-xs t-b t-on-accent" x="506" y="62">PQ kodu</text>
      <text class="t-xs t-on-accent" x="506" y="78">r, m alt vektöre</text>
      <text class="t-xs t-on-accent" x="506" y="94">bölünüp kodlanır</text>
      <rect class="n" x="588" y="36" width="120" height="84" rx="6" />
      <text class="t-xs t-b" x="648" y="62">c'nin listesi</text>
      <text class="t-xs" x="648" y="78">(kimlik, kod)</text>
      <text class="t-xs" x="648" y="94">m + 8 bayt</text>
      <text class="t-sm t-b t-start" x="20" y="162">Arama</text>
      <rect class="n" x="20" y="176" width="120" height="96" rx="6" />
      <text class="t-xs t-b" x="80" y="208">Sorgu x</text>
      <text class="t-xs" x="80" y="224">tam vektör</text>
      <text class="t-xs" x="80" y="240">(sıkıştırılmaz)</text>
      <rect class="n-info" x="162" y="176" width="120" height="96" rx="6" />
      <text class="t-xs t-b t-on-info" x="222" y="208">nprobe merkez</text>
      <text class="t-xs t-on-info" x="222" y="224">sorguya en</text>
      <text class="t-xs t-on-info" x="222" y="240">yakın hücreler</text>
      <rect class="n" x="304" y="176" width="120" height="96" rx="6" />
      <text class="t-xs t-b" x="364" y="208">Her hücre için</text>
      <text class="t-xs" x="364" y="224">artık x − c</text>
      <text class="t-xs" x="364" y="240">ve ADC tablosu</text>
      <rect class="n-accent" x="446" y="176" width="120" height="96" rx="6" />
      <text class="t-xs t-b t-on-accent" x="506" y="208">Kodları puanla</text>
      <text class="t-xs t-on-accent" x="506" y="224">kod başına</text>
      <text class="t-xs t-on-accent" x="506" y="240">m tablo okuması</text>
      <rect class="n-tip" x="588" y="176" width="120" height="96" rx="6" />
      <text class="t-xs t-b t-on-tip" x="648" y="200">En iyi adaylar</text>
      <text class="t-xs t-on-tip" x="648" y="216">isteğe bağlı:</text>
      <text class="t-xs t-on-tip" x="648" y="232">gerçek vektörle</text>
      <text class="t-xs t-on-tip" x="648" y="248">yeniden skorla</text>
      <path class="l" d="M142 78 H158" marker-end="url(#vcg7-ah)" />
      <path class="l" d="M284 78 H300" marker-end="url(#vcg7-ah)" />
      <path class="l" d="M426 78 H442" marker-end="url(#vcg7-ah)" />
      <path class="l" d="M568 78 H584" marker-end="url(#vcg7-ah)" />
      <path class="l" d="M142 224 H158" marker-end="url(#vcg7-ah)" />
      <path class="l" d="M284 224 H300" marker-end="url(#vcg7-ah)" />
      <path class="l" d="M426 224 H442" marker-end="url(#vcg7-ah)" />
      <path class="l" d="M568 224 H584" marker-end="url(#vcg7-ah)" />
    </svg>
  </DiagramFrame>
</template>
