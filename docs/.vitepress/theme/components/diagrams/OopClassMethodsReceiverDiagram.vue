<template>
  <DiagramFrame caption="Üç metot türünü ayıran şey, gizli ilk parametreye ne geldiğidir. Örnek metoduna nesne gelir (Python'da self, C#'ta this). Python'un sınıf metoduna sınıfın kendisi gelir (cls). Statik metoda hiçbir şey gelmez; metot yalnızca açıkça verilen parametrelerle çalışır. C#'ta ve Java'da ortadaki sütunun karşılığı yoktur.">
    <svg viewBox="0 0 720 350" role="img" aria-labelledby="c308a-title c308a-desc">
      <title id="c308a-title">Örnek metodu, sınıf metodu ve statik metotta gizli ilk parametre</title>
      <desc id="c308a-desc">Üç sütun var. Örnek metodu sütununda mutfak.tanit() çağrısı, gizli parametre self eşittir mutfak, yani bir nesne gelir. Sınıf metodu sütununda Sayac.kac_tane() çağrısı, gizli parametre cls eşittir Sayac, yani sınıfın kendisi gelir. Statik metot sütununda Sayac.gecerli_ad_mi(ad) çağrısı, gizli parametre yoktur, yalnızca açık parametreler vardır. Altta her sütunun dillerdeki karşılığı yazar.</desc>
      <defs>
        <marker id="c308a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="124" y="28">Örnek metodu</text>
      <text class="t-sm t-b" x="360" y="28">Sınıf metodu</text>
      <text class="t-sm t-b" x="596" y="28">Statik metot</text>

      <rect class="n-strong" x="16" y="48" width="216" height="40" rx="6" />
      <text class="t-xs t-mono" x="124" y="68">mutfak.tanit()</text>
      <rect class="n-strong" x="252" y="48" width="216" height="40" rx="6" />
      <text class="t-xs t-mono" x="360" y="68">Sayac.kac_tane()</text>
      <rect class="n-strong" x="488" y="48" width="216" height="40" rx="6" />
      <text class="t-xs t-mono" x="596" y="68">Sayac.gecerli_ad_mi(ad)</text>

      <path class="l" d="M124 88 V110" marker-end="url(#c308a-ah)" />
      <path class="l" d="M360 88 V110" marker-end="url(#c308a-ah)" />
      <path class="l" d="M596 88 V110" marker-end="url(#c308a-ah)" />

      <rect class="n" x="16" y="112" width="216" height="56" rx="6" />
      <text class="t-xs t-muted" x="124" y="130">gizli ilk parametre</text>
      <text class="t-sm t-mono t-b" x="124" y="152">self = mutfak</text>
      <rect class="n" x="252" y="112" width="216" height="56" rx="6" />
      <text class="t-xs t-muted" x="360" y="130">gizli ilk parametre</text>
      <text class="t-sm t-mono t-b" x="360" y="152">cls = Sayac</text>
      <rect class="n" x="488" y="112" width="216" height="56" rx="6" />
      <text class="t-xs t-muted" x="596" y="130">gizli ilk parametre</text>
      <text class="t-sm t-b" x="596" y="152">yok</text>

      <path class="l" d="M124 168 V190" marker-end="url(#c308a-ah)" />
      <path class="l" d="M360 168 V190" marker-end="url(#c308a-ah)" />
      <path class="l" d="M596 168 V190" marker-end="url(#c308a-ah)" />

      <rect class="n-accent" x="16" y="192" width="216" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="124" y="211">bir nesne</text>
      <text class="t-xs t-on-accent" x="124" y="232">Sayac sınıfının bir örneği</text>
      <rect class="n-info" x="252" y="192" width="216" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="360" y="211">sınıfın kendisi</text>
      <text class="t-xs t-on-info" x="360" y="232">alt sınıftan çağrılırsa alt sınıf</text>
      <rect class="n-ghost" x="488" y="192" width="216" height="56" rx="6" />
      <text class="t-sm t-b" x="596" y="211">hiçbir şey</text>
      <text class="t-xs t-muted" x="596" y="232">yalnızca açık parametreler</text>

      <path class="l l-thin l-dash" d="M16 270 H704" />
      <text class="t-xs t-muted" x="124" y="292">C#, Java: this</text>
      <text class="t-xs t-muted" x="124" y="312">Python: self</text>
      <text class="t-xs t-muted" x="360" y="292">Python: @classmethod</text>
      <text class="t-xs t-muted" x="360" y="312">Smalltalk, Ruby: sınıf tarafı</text>
      <text class="t-xs t-muted" x="360" y="332">C#, Java: karşılığı yok</text>
      <text class="t-xs t-muted" x="596" y="292">C#, Java: static</text>
      <text class="t-xs t-muted" x="596" y="312">Python: @staticmethod</text>
    </svg>
  </DiagramFrame>
</template>
