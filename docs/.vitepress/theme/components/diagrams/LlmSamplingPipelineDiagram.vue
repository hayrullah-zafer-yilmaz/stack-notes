<template>
  <DiagramFrame caption="Bir token seçmenin adımları. Model her aday için bir logit verir. Sıcaklık logitleri böler, softmax olasılığa çevirir, top-k ya da top-p düşük olasılıklı adayları keser, kalanlar yeniden ölçeklenir ve aralarından rastgele biri seçilir. Açgözlü kod çözme bu yolu kısaltır: rastgelelik kullanmadan en olası token'ı alır.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="lmg1-title lmg1-desc">
      <title id="lmg1-title">Logitlerden seçilen token'a giden kod çözme hattı</title>
      <desc id="lmg1-desc">Üstte soldan sağa altı kutu: Logitler, Sıcaklık, Softmax, Kesme, Ölçekle, Örnekle. Örnekle kutusundan aşağıya, Seçilen token kutusuna bir ok iner. Softmax kutusundan aşağıya kesikli bir ok Açgözlü kod çözme kutusuna, oradan da Seçilen token kutusuna gider.</desc>
      <defs>
        <marker id="lmg1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmg1-ah-info" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmg1-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted t-start" x="10" y="16">örnekleme yolu</text>
      <rect class="n" x="10" y="30" width="100" height="60" rx="6" />
      <text class="t-b" x="60" y="51">Logitler</text>
      <text class="t-xs t-muted" x="60" y="71">ham puanlar</text>
      <rect class="n" x="130" y="30" width="100" height="60" rx="6" />
      <text class="t-b" x="180" y="51">Sıcaklık</text>
      <text class="t-xs t-muted" x="180" y="71">logit ÷ T</text>
      <path class="l" d="M110 60 H126" marker-end="url(#lmg1-ah)" />
      <rect class="n" x="250" y="30" width="100" height="60" rx="6" />
      <text class="t-b" x="300" y="51">Softmax</text>
      <text class="t-xs t-muted" x="300" y="71">olasılıklar</text>
      <path class="l" d="M230 60 H246" marker-end="url(#lmg1-ah)" />
      <rect class="n" x="370" y="30" width="100" height="60" rx="6" />
      <text class="t-b" x="420" y="51">Kesme</text>
      <text class="t-xs t-muted" x="420" y="71">top-k, top-p</text>
      <path class="l" d="M350 60 H366" marker-end="url(#lmg1-ah)" />
      <rect class="n" x="490" y="30" width="100" height="60" rx="6" />
      <text class="t-b" x="540" y="51">Ölçekle</text>
      <text class="t-xs t-muted" x="540" y="71">toplam yine 1</text>
      <path class="l" d="M470 60 H486" marker-end="url(#lmg1-ah)" />
      <rect class="n-accent" x="610" y="30" width="100" height="60" rx="6" />
      <text class="t-b t-on-accent" x="660" y="51">Örnekle</text>
      <text class="t-xs t-on-accent" x="660" y="71">rastgele seç</text>
      <path class="l" d="M590 60 H606" marker-end="url(#lmg1-ah)" />
      <rect class="n-info" x="200" y="170" width="200" height="50" rx="6" />
      <text class="t-b t-on-info" x="300" y="187">Açgözlü kod çözme</text>
      <text class="t-xs t-on-info" x="300" y="206">kesme ve rastgelelik yok</text>
      <path class="l-info l-dash" d="M300 90 V166" marker-end="url(#lmg1-ah-info)" />
      <text class="t-xs t-info t-start" x="312" y="128">en büyüğü al</text>
      <rect class="n-tip" x="560" y="170" width="150" height="50" rx="6" />
      <text class="t-b t-on-tip" x="635" y="187">Seçilen token</text>
      <text class="t-xs t-on-tip" x="635" y="206">metne eklenir</text>
      <path class="l-accent" d="M660 90 V166" marker-end="url(#lmg1-ah-accent)" />
      <path class="l-info l-dash" d="M400 195 H556" marker-end="url(#lmg1-ah-info)" />
      <text class="t-xs t-info" x="478" y="182">T → 0 ile aynı</text>
    </svg>
  </DiagramFrame>
</template>
