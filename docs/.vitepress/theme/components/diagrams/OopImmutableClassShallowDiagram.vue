<template>
  <DiagramFrame caption="Solda sığ değişmezlik: Takim nesnesinin alanı salt okunur, ama gösterdiği liste çağıranın listesidir. Çağıran listeye eleman eklediğinde takım da değişir. Sağda düzeltilmiş hali: Yapıcı listeyi kapıda değişmez bir koleksiyona kopyalar; çağıranın listesi ile takımın oyuncuları artık ayrı nesnelerdir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="c320b-title c320b-desc">
      <title id="c320b-title">Sığ değişmezlik ve kapıda kopyalama</title>
      <desc id="c320b-desc">Sol panelde oyuncular değişkeni ve Takim nesnesinin Oyuncular özelliği aynı List nesnesini gösteriyor; oyuncular.Add çağrısı bu listeyi değiştiriyor. Sağ panelde oyuncular değişkeni kendi List nesnesini, Takim nesnesi ise ayrı bir ImmutableList nesnesini gösteriyor.</desc>
      <defs>
        <marker id="c320b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c320b-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c320b-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="330" height="270" rx="10" />
      <rect class="n-ghost" x="370" y="10" width="330" height="270" rx="10" />
      <text class="t-sm t-b t-danger" x="185" y="34">Sığ: listeyi olduğu gibi saklar</text>
      <text class="t-sm t-b t-tip" x="535" y="34">Kapıda kopyalar</text>

      <rect class="n" x="36" y="56" width="130" height="40" rx="6" />
      <text class="t-xs t-mono" x="101" y="80">oyuncular</text>
      <rect class="n-strong" x="196" y="50" width="140" height="52" rx="6" />
      <text class="t-xs t-b" x="266" y="70">Takim nesnesi</text>
      <text class="t-xs t-mono" x="266" y="88">Oyuncular</text>

      <path class="l-danger" d="M101 96 L170 170" marker-end="url(#c320b-ahd)" />
      <path class="l-danger" d="M266 102 L200 170" marker-end="url(#c320b-ahd)" />

      <rect class="n-danger" x="100" y="174" width="170" height="56" rx="8" />
      <text class="t-xs t-b t-on-danger" x="185" y="196">tek List&lt;string&gt;</text>
      <text class="t-xs t-on-danger" x="185" y="216">Ayşe, Mert, Davetsiz</text>
      <text class="t-xs t-mono t-danger" x="185" y="258">oyuncular.Add("Davetsiz")</text>

      <rect class="n" x="386" y="56" width="130" height="40" rx="6" />
      <text class="t-xs t-mono" x="451" y="80">oyuncular</text>
      <rect class="n-strong" x="546" y="50" width="140" height="52" rx="6" />
      <text class="t-xs t-b" x="616" y="70">Takim nesnesi</text>
      <text class="t-xs t-mono" x="616" y="88">Oyuncular</text>

      <path class="l" d="M451 96 V170" marker-end="url(#c320b-ah)" />
      <path class="l-tip" d="M616 102 V170" marker-end="url(#c320b-aht)" />

      <rect class="n" x="386" y="174" width="130" height="56" rx="8" />
      <text class="t-xs t-b" x="451" y="196">List&lt;string&gt;</text>
      <text class="t-xs" x="451" y="216">Ayşe, Mert, Davetsiz</text>
      <rect class="n-tip" x="546" y="174" width="140" height="56" rx="8" />
      <text class="t-xs t-b t-on-tip" x="616" y="196">ImmutableList</text>
      <text class="t-xs t-on-tip" x="616" y="216">Ayşe, Mert</text>
      <text class="t-xs t-muted" x="535" y="258">yapıcıda ToImmutableList()</text>
    </svg>
  </DiagramFrame>
</template>
