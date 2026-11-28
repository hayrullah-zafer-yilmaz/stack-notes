<template>
  <DiagramFrame caption="Prompt'a giren üç tür metin ve güven düzeyleri. Geliştiricinin talimatı güvenilir, kullanıcının sorusu yarı güvenilir, getirilen belgeler, web sonuçları ve araç çıktıları güvenilmezdir. Üçü de sonunda tek bir token dizisi olarak modele girer; aralarındaki ayrımı yalnızca mesaj rolleri, etiketler ve talimatlar işaretler. Model bu işaretlere uymayı eğitimle öğrenmiştir, ama bu bir eğilimdir, kesin bir sınır değildir.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="r01o-title r01o-desc">
      <title id="r01o-title">Talimat ve veri: güven düzeyleri tek bir diziye karışır</title>
      <desc id="r01o-desc">Solda alt alta üç kutu: güvenilir geliştirici talimatı, yarı güvenilir kullanıcı sorusu, güvenilmez getirilen belgeler. Üçünden çıkan oklar ortadaki tek token dizisi kutusunda birleşir ve oradan modele gider. Altta bir not: ayrım yalnızca işaretlerle yapılır.</desc>
      <defs>
        <marker id="r01o-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-tip" x="10" y="16" width="250" height="44" rx="8" />
      <text class="t-sm t-b t-on-tip" x="135" y="32">Geliştirici talimatı</text>
      <text class="t-xs t-on-tip" x="135" y="48">güvenilir: sistem mesajı</text>

      <rect class="n-info" x="10" y="76" width="250" height="44" rx="8" />
      <text class="t-sm t-b t-on-info" x="135" y="92">Kullanıcının sorusu</text>
      <text class="t-xs t-on-info" x="135" y="108">yarı güvenilir: kullanıcı mesajı</text>

      <rect class="n-danger" x="10" y="136" width="250" height="44" rx="8" />
      <text class="t-sm t-b t-on-danger" x="135" y="152">Getirilen belgeler</text>
      <text class="t-xs t-on-danger" x="135" y="168">güvenilmez: belge, web, araç</text>

      <path class="l" d="M260 38 H300 V92 H336" />
      <path class="l" d="M260 98 H336" marker-end="url(#r01o-ah)" />
      <path class="l" d="M260 158 H300 V104 H336" />

      <rect class="n-strong" x="340" y="72" width="190" height="52" rx="8" />
      <text class="t-sm t-b" x="435" y="92">Tek token dizisi</text>
      <text class="t-xs t-muted" x="435" y="110">roller ve etiketler işaret</text>

      <path class="l" d="M530 98 H576" marker-end="url(#r01o-ah)" />

      <rect class="n-accent" x="580" y="72" width="130" height="52" rx="8" />
      <text class="t-sm t-b t-on-accent" x="645" y="98">Model</text>

      <text class="t-xs t-muted" x="360" y="212">ayrım bir eğilimdir, kesin bir sınır değil: asıl önlemler prompt'un dışında</text>
    </svg>
  </DiagramFrame>
</template>
