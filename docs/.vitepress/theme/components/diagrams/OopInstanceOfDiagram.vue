<template>
  <DiagramFrame caption="Örneğidir ilişkisi. ayse ve can, Oyuncu sınıfının örnekleridir. mert, Oyuncu'dan türeyen Kaleci sınıfının örneğidir; her kaleci bir oyuncu olduğu için mert dolaylı olarak Oyuncu'nun da örneğidir. Bu yüzden mert is Oyuncu sorusu true döner.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="opd6-title opd6-desc">
      <title id="opd6-title">Sınıflar, örnekler ve örneğidir ilişkisi</title>
      <desc id="opd6-desc">Solda iki sınıf var: üstte Oyuncu, altta Oyuncu'dan türeyen Kaleci. Kaleci'den Oyuncu'ya türer etiketli bir ok çıkıyor. Sağda üç örnek var. ayse ve can kutularından Oyuncu sınıfına örneğidir okları gidiyor. mert kutusundan Kaleci sınıfına düz bir ok, Oyuncu sınıfına ise kesikli bir ok gidiyor.</desc>
      <defs>
        <marker id="opd6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="30" width="200" height="80" rx="8" />
      <text class="t-sm t-b t-mono" x="120" y="58">class Oyuncu</text>
      <text class="t-xs t-muted" x="120" y="84">Ad</text>

      <rect class="n-ghost" x="20" y="184" width="200" height="80" rx="8" />
      <text class="t-sm t-b t-mono" x="120" y="212">class Kaleci</text>
      <text class="t-xs t-muted" x="120" y="238">Oyuncu'dan türer</text>

      <path class="l" d="M120 184 V114" marker-end="url(#opd6-ah)" />
      <text class="t-xs t-muted t-start" x="130" y="148">türer</text>

      <rect class="n-accent" x="440" y="20" width="260" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="570" y="40">ayse</text>
      <text class="t-xs t-on-accent" x="570" y="60">Oyuncu örneği</text>

      <rect class="n-accent" x="440" y="96" width="260" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="570" y="116">can</text>
      <text class="t-xs t-on-accent" x="570" y="136">Oyuncu örneği</text>

      <rect class="n-info" x="440" y="206" width="260" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="570" y="226">mert</text>
      <text class="t-xs t-on-info" x="570" y="246">Kaleci örneği</text>

      <path class="l" d="M440 48 C340 48 320 58 224 62" marker-end="url(#opd6-ah)" />
      <path class="l" d="M440 124 C340 124 320 80 224 76" marker-end="url(#opd6-ah)" />
      <text class="t-xs t-muted" x="330" y="38">örneğidir</text>

      <path class="l" d="M440 234 H224" marker-end="url(#opd6-ah)" />
      <text class="t-xs t-muted" x="330" y="224">örneğidir</text>

      <path class="l l-dash" d="M570 206 V172 H260 V100 H224" marker-end="url(#opd6-ah)" />
      <text class="t-xs t-muted" x="420" y="186">dolaylı olarak da örneğidir</text>
    </svg>
  </DiagramFrame>
</template>
