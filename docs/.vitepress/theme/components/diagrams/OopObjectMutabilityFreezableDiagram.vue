<template>
  <DiagramFrame caption="Dondurulabilir bir nesnenin iki evresi. Değiştirilebilir evrede nesne tek bir yerde kurulur ve yazmalar kabul edilir. Dondur() çağrısı tek yönlüdür: Donmuş evrede okumalar her yerden yapılabilir, her yazma InvalidOperationException fırlatır ve nesne iş parçacıkları arasında paylaşılabilir. Değiştirmek isteyen kod donmamış yeni bir kopya alır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c410b-title c410b-desc">
      <title id="c410b-title">Dondurulabilir nesnenin evreleri</title>
      <desc id="c410b-desc">Soldaki yeşil kutu değiştirilebilir evreyi, sağdaki mavi kutu donmuş evreyi gösteriyor. Aralarındaki ok Dondur() etiketini taşıyor. Donmuş kutudan aşağı inen ok DegistirilebilirKopya() ile donmamış yeni bir nesneye gidiyor.</desc>
      <defs>
        <marker id="c410b-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c410b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-tip" x="20" y="40" width="230" height="130" rx="8" />
      <text class="t-sm t-b t-on-tip" x="135" y="66">Değiştirilebilir evre</text>
      <text class="t-xs t-mono t-on-tip" x="135" y="96">SayfaBoyutu = 100  ✓</text>
      <text class="t-xs t-mono t-on-tip" x="135" y="120">SutunEkle("Tarih")  ✓</text>
      <text class="t-xs t-on-tip" x="135" y="146">tek bir yerde kurulur</text>

      <path class="l-accent" d="M250 105 H330" marker-end="url(#c410b-aha)" />
      <text class="t-xs t-mono t-accent" x="290" y="95">Dondur()</text>
      <text class="t-xs t-muted" x="290" y="125">tek yön</text>

      <rect class="n-info" x="334" y="40" width="366" height="130" rx="8" />
      <text class="t-sm t-b t-on-info" x="517" y="66">Donmuş evre</text>
      <text class="t-xs t-on-info" x="517" y="96">okuma: her yerden  ✓</text>
      <text class="t-xs t-mono t-on-info" x="517" y="120">yazma: InvalidOperationException  ✗</text>
      <text class="t-xs t-on-info" x="517" y="146">iş parçacıkları arasında paylaşılabilir</text>

      <path class="l" d="M517 170 V214" marker-end="url(#c410b-ah)" />
      <text class="t-xs t-mono t-start" x="527" y="196">DegistirilebilirKopya()</text>

      <rect class="n-tip" x="380" y="218" width="274" height="56" rx="8" />
      <text class="t-xs t-b t-on-tip" x="517" y="242">yeni nesne: donmamış kopya</text>
      <text class="t-xs t-on-tip" x="517" y="262">asıl nesne donmuş kalır</text>

      <text class="t-xs t-muted t-start" x="20" y="242">.NET'te örnek: WPF Freezable</text>
      <text class="t-xs t-mono t-muted t-start" x="20" y="262">Freeze(), IsFrozen, Clone()</text>
    </svg>
  </DiagramFrame>
</template>
