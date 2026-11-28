<template>
  <DiagramFrame caption="Basit RAG'in üç adımı. İndeksleme bir kez, çevrim dışı yapılır: belgeler metne çevrilir, sabit boyda parçalara bölünür, her parça bir vektöre çevrilip indekse yazılır. Her soruda soru aynı yöntemle vektöre çevrilir, indeksten en benzer k parça getirilir, parçalar soruyla birlikte prompt'a konur ve LLM cevabı üretir. Arada hiçbir denetim ya da iyileştirme adımı yoktur.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r09m-title r09m-desc">
      <title id="r09m-title">Basit RAG hattı: indeksleme, getirme ve üretim</title>
      <desc id="r09m-desc">Üst sırada indeksleme: belgeler, parçalama, vektöre çevirme ve indeks. Alt sırada her soruda çalışan adımlar: soru, vektöre çevirme, en benzer k parçayı getirme, prompt kurma, LLM ve cevap. İndeksten getirme adımına bir ok iner. Alt sıranın altında ilk üç kutu getirme, son üç kutu üretim olarak işaretlenmiştir.</desc>
      <defs>
        <marker id="r09m-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-start" x="110" y="26">1. İndeksleme: bir kez, çevrim dışı</text>

      <rect class="n" x="110" y="40" width="120" height="56" rx="8" />
      <text class="t-sm t-b" x="170" y="60">Belgeler</text>
      <text class="t-xs t-muted" x="170" y="80">PDF, HTML, Word</text>
      <path class="l" d="M230 68 H266" marker-end="url(#r09m-ah)" />

      <rect class="n" x="270" y="40" width="120" height="56" rx="8" />
      <text class="t-sm t-b" x="330" y="60">Parçala</text>
      <text class="t-xs t-muted" x="330" y="80">sabit boy</text>
      <path class="l" d="M390 68 H426" marker-end="url(#r09m-ah)" />

      <rect class="n" x="430" y="40" width="120" height="56" rx="8" />
      <text class="t-sm t-b" x="490" y="60">Vektöre çevir</text>
      <text class="t-xs t-muted" x="490" y="80">embedding modeli</text>
      <path class="l" d="M550 68 H586" marker-end="url(#r09m-ah)" />

      <rect class="n-info" x="590" y="40" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="650" y="60">İndeks</text>
      <text class="t-xs t-on-info" x="650" y="80">vektör veritabanı</text>

      <path class="l l-dash" d="M650 96 V132 H380 V166" marker-end="url(#r09m-ah)" />

      <text class="t-xs t-b t-start" x="110" y="150">2. Getirme ve 3. Üretim: her soruda</text>

      <rect class="n-accent" x="110" y="170" width="65" height="56" rx="8" />
      <text class="t-sm t-b t-on-accent" x="142.5" y="198">Soru</text>
      <path class="l" d="M175 198 H196" marker-end="url(#r09m-ah)" />

      <rect class="n" x="200" y="170" width="105" height="56" rx="8" />
      <text class="t-sm t-b" x="252.5" y="190">Vektöre çevir</text>
      <text class="t-xs t-muted" x="252.5" y="210">aynı model</text>
      <path class="l" d="M305 198 H326" marker-end="url(#r09m-ah)" />

      <rect class="n" x="330" y="170" width="100" height="56" rx="8" />
      <text class="t-sm t-b" x="380" y="190">En benzer k</text>
      <text class="t-xs t-muted" x="380" y="210">parça</text>
      <path class="l" d="M430 198 H451" marker-end="url(#r09m-ah)" />

      <rect class="n" x="455" y="170" width="100" height="56" rx="8" />
      <text class="t-sm t-b" x="505" y="190">Prompt</text>
      <text class="t-xs t-muted" x="505" y="210">soru + parçalar</text>
      <path class="l" d="M555 198 H576" marker-end="url(#r09m-ah)" />

      <rect class="n" x="580" y="170" width="55" height="56" rx="8" />
      <text class="t-sm t-b" x="607.5" y="198">LLM</text>
      <path class="l" d="M635 198 H651" marker-end="url(#r09m-ah)" />

      <rect class="n-tip" x="655" y="170" width="55" height="56" rx="8" />
      <text class="t-sm t-b t-on-tip" x="682.5" y="198">Cevap</text>

      <path class="l l-thin" d="M110 244 V250 H430 V244" />
      <text class="t-xs t-info" x="270" y="266">getirme</text>
      <path class="l l-thin" d="M455 244 V250 H710 V244" />
      <text class="t-xs t-info" x="582.5" y="266">üretim</text>
    </svg>
  </DiagramFrame>
</template>
