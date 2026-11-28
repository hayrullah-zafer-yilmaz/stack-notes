<template>
  <DiagramFrame caption="LightRAG'de iki düzeyli getirme. Bir LLM sorudan iki ayrı anahtar sözcük listesi çıkarır. Yerel (düşük düzey) anahtar sözcükler vektör deposunda varlıklarla eşleşir ve bulunan varlıklar bir adım komşularıyla genişletilir. Genel (yüksek düzey) anahtar sözcükler ilişkilerin tema anahtarlarıyla eşleşir ve bulunan ilişkilere uç düğümleri eklenir. local kipi yalnızca üst dalı, global kipi yalnızca alt dalı, hybrid ikisini birlikte kullanır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r10p-title r10p-desc">
      <title id="r10p-title">LightRAG: yerel ve genel anahtar sözcüklerle iki düzeyli getirme</title>
      <desc id="r10p-desc">Soldan sağa: soru; LLM ile anahtar sözcük çıkarma. Buradan iki dal ayrılır. Üst dal: yerel anahtar sözcükler, örneğin Elif Kaya; varlık vektörlerinde ad ile eşleşme; bir adım komşularla genişletme. Alt dal: genel anahtar sözcükler, örneğin esnek çalışma; ilişki vektörlerinde temalarla eşleşme; ilişkilerin uç düğümlerini ekleme. İki dal sağdaki bağlam kutusunda birleşir; bağlamda varlık ve ilişki profilleri ile kaynak parçalar vardır ve LLM'e gider.</desc>
      <defs>
        <marker id="r10p-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="8" y="110" width="72" height="50" rx="8" />
      <text class="t-sm t-b" x="44" y="139">Soru</text>
      <path class="l" d="M80 135 H96" marker-end="url(#r10p-ah)" />

      <rect class="n-warn" x="98" y="100" width="120" height="70" rx="8" />
      <text class="t-sm t-b t-on-warn" x="158" y="124">LLM</text>
      <text class="t-xs t-on-warn" x="158" y="142">anahtar sözcük</text>
      <text class="t-xs t-on-warn" x="158" y="157">çıkarma</text>
      <path class="l" d="M218 125 H228 V58 H238" marker-end="url(#r10p-ah)" />
      <path class="l" d="M218 145 H228 V212 H238" marker-end="url(#r10p-ah)" />

      <rect class="n-info" x="240" y="30" width="110" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="295" y="52">Yerel</text>
      <text class="t-xs t-on-info" x="295" y="71">Elif Kaya</text>
      <path class="l" d="M350 58 H368" marker-end="url(#r10p-ah)" />
      <rect class="n-info" x="370" y="30" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="430" y="52">Varlıklar</text>
      <text class="t-xs t-on-info" x="430" y="71">ad ile eşleşme</text>
      <path class="l" d="M490 58 H508" marker-end="url(#r10p-ah)" />
      <rect class="n-info" x="510" y="30" width="100" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="560" y="52">+ komşular</text>
      <text class="t-xs t-on-info" x="560" y="71">1 adım</text>
      <path class="l" d="M610 58 H628" marker-end="url(#r10p-ah)" />

      <text class="t-xs t-muted" x="425" y="110">local kipi bu dalı kullanır (düşük düzey)</text>
      <text class="t-xs t-muted" x="425" y="168">global kipi bu dalı kullanır (yüksek düzey)</text>

      <rect class="n-accent" x="240" y="184" width="110" height="56" rx="8" />
      <text class="t-sm t-b t-on-accent" x="295" y="206">Genel</text>
      <text class="t-xs t-on-accent" x="295" y="225">esnek çalışma</text>
      <path class="l" d="M350 212 H368" marker-end="url(#r10p-ah)" />
      <rect class="n-accent" x="370" y="184" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-accent" x="430" y="206">İlişkiler</text>
      <text class="t-xs t-on-accent" x="430" y="225">temalarla eşleşme</text>
      <path class="l" d="M490 212 H508" marker-end="url(#r10p-ah)" />
      <rect class="n-accent" x="510" y="184" width="100" height="56" rx="8" />
      <text class="t-sm t-b t-on-accent" x="560" y="206">+ uç düğümler</text>
      <text class="t-xs t-on-accent" x="560" y="225">iki ucu</text>
      <path class="l" d="M610 212 H628" marker-end="url(#r10p-ah)" />

      <rect class="n-tip" x="630" y="20" width="82" height="230" rx="8" />
      <text class="t-sm t-b t-on-tip" x="671" y="104">Bağlam</text>
      <text class="t-xs t-on-tip" x="671" y="126">varlık</text>
      <text class="t-xs t-on-tip" x="671" y="141">ilişki</text>
      <text class="t-xs t-on-tip" x="671" y="156">kaynak</text>
      <text class="t-xs t-on-tip" x="671" y="171">parçalar</text>
      <text class="t-xs t-b t-on-tip" x="671" y="194">→ LLM</text>

      <text class="t-xs t-muted" x="360" y="274">hybrid iki dalı birleştirir; mix (varsayılan) buna parçalarda vektör aramasını da ekler.</text>
    </svg>
  </DiagramFrame>
</template>
