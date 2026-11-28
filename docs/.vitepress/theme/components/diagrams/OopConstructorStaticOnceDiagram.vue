<template>
  <DiagramFrame caption="Statik yapıcı bir kez, örnek yapıcısı her new için çalışır. Doviz sınıfı ilk kez kullanılırken önce statik yapıcı kur tablosunu hazırlar, hemen ardından ilk nesnenin örnek yapıcısı çalışır. İkinci new yalnızca örnek yapıcısını tetikler.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="ope4-title ope4-desc">
      <title id="ope4-title">Doviz sınıfında statik yapıcı ile örnek yapıcılarının zaman çizelgesi</title>
      <desc id="ope4-desc">Soldan sağa bir zaman ekseni üzerinde dört kutu: Program başladı; statik yapıcı, yalnızca bir kez; örnek yapıcısı USD; örnek yapıcısı EUR. Statik yapıcı ve USD kutularının üstünde ilk new Doviz ayracı, EUR kutusunun üstünde ikinci new Doviz ayracı var.</desc>
      <defs>
        <marker id="ope4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l" d="M170 70 V62 H490 V70" />
      <text class="t-sm t-mono" x="330" y="44">ilk new Doviz(USD, 100m)</text>
      <path class="l" d="M530 70 V62 H700 V70" />
      <text class="t-sm t-mono" x="615" y="44">new Doviz(EUR, 50m)</text>

      <rect class="n" x="20" y="84" width="130" height="64" rx="6" />
      <text class="t-sm" x="85" y="116">Program başladı</text>

      <rect class="n-accent" x="170" y="84" width="150" height="64" rx="6" />
      <text class="t-sm t-b t-on-accent" x="245" y="106">statik yapıcı</text>
      <text class="t-xs t-on-accent" x="245" y="128">yalnızca bir kez</text>

      <rect class="n-info" x="340" y="84" width="150" height="64" rx="6" />
      <text class="t-sm t-b t-on-info" x="415" y="106">örnek yapıcısı</text>
      <text class="t-xs t-mono t-on-info" x="415" y="128">USD</text>

      <rect class="n-info" x="530" y="84" width="170" height="64" rx="6" />
      <text class="t-sm t-b t-on-info" x="615" y="106">örnek yapıcısı</text>
      <text class="t-xs t-mono t-on-info" x="615" y="128">EUR</text>

      <path class="l-axis" d="M20 176 H696" marker-end="url(#ope4-ah)" />
      <text class="t-xs t-muted t-end" x="700" y="196">zaman</text>
      <text class="t-xs t-muted" x="245" y="200">kur tablosu hazırlanır</text>
      <text class="t-xs t-muted" x="615" y="218">statik yapıcı yeniden çalışmaz</text>
    </svg>
  </DiagramFrame>
</template>
