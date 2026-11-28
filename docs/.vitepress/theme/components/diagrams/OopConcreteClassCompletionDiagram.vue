<template>
  <DiagramFrame caption="Bir sınıfın somut olması için zincirde hiçbir soyut üyenin açıkta kalmaması gerekir. Odeme iki üyeyi de eksik bırakır. Ara sınıf KartOdemesi yalnızca Kanal'ı tamamlar, bu yüzden hala soyuttur. KrediKartiOdemesi Komisyon'u da tamamlar ve Kanal'ı devralır; new ile örneklenebilir. Hiçbir şeyi tamamlamayan HavaleOdemesi ise her eksik üye için bir CS0534 hatası alır.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="c312a-title c312a-desc">
      <title id="c312a-title">Soyut üyelerin zincir boyunca tamamlanması</title>
      <desc id="c312a-desc">Üç sınıf kutusu soldan sağa: abstract Odeme, abstract KartOdemesi, KrediKartiOdemesi. Her kutuda Kanal ve Komisyon için birer satır var. Odeme'de iki satır da kesik çizgili ve eksik. KartOdemesi'nde Kanal yeşil ve tamam, Komisyon kesik çizgili ve hala eksik. KrediKartiOdemesi'nde Kanal mavi ve miras, Komisyon yeşil ve tamam. Oklar sağdan sola, her sınıftan taban sınıfına gider. Altta kırmızı bir kutu: HavaleOdemesi, Odeme'den türüyor ve iki CS0534 hatası alıyor.</desc>
      <defs>
        <marker id="c312a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="20" width="200" height="176" rx="6" />
      <text class="t-sm t-mono t-b" x="120" y="44">abstract Odeme</text>
      <rect class="n-ghost" x="36" y="62" width="168" height="34" rx="6" />
      <text class="t-xs t-mono" x="120" y="79">Kanal: eksik</text>
      <rect class="n-ghost" x="36" y="106" width="168" height="34" rx="6" />
      <text class="t-xs t-mono" x="120" y="123">Komisyon(): eksik</text>
      <text class="t-xs t-danger" x="120" y="172">örneklenemez</text>

      <path class="l" d="M260 108 H224" marker-end="url(#c312a-ah)" />
      <text class="t-xs t-muted" x="240" y="100">türer</text>

      <rect class="n-strong" x="260" y="20" width="200" height="176" rx="6" />
      <text class="t-sm t-mono t-b" x="360" y="44">abstract KartOdemesi</text>
      <rect class="n-tip" x="276" y="62" width="168" height="34" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="360" y="79">Kanal: tamamlandı</text>
      <rect class="n-ghost" x="276" y="106" width="168" height="34" rx="6" />
      <text class="t-xs t-mono" x="360" y="123">Komisyon(): hala eksik</text>
      <text class="t-xs t-danger" x="360" y="172">örneklenemez</text>

      <path class="l" d="M500 108 H464" marker-end="url(#c312a-ah)" />
      <text class="t-xs t-muted" x="480" y="100">türer</text>

      <rect class="n-strong" x="500" y="20" width="200" height="176" rx="6" />
      <text class="t-sm t-mono t-b" x="600" y="44">KrediKartiOdemesi</text>
      <rect class="n-info" x="516" y="62" width="168" height="34" rx="6" />
      <text class="t-xs t-mono t-on-info" x="600" y="79">Kanal: miras</text>
      <rect class="n-tip" x="516" y="106" width="168" height="34" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="600" y="123">Komisyon(): tamamlandı</text>
      <text class="t-xs t-tip" x="600" y="164">somut sınıf:</text>
      <text class="t-xs t-tip" x="600" y="180">new ile örneklenebilir</text>

      <path class="l" d="M120 236 V200" marker-end="url(#c312a-ah)" />
      <text class="t-xs t-muted t-start" x="128" y="222">türer</text>

      <rect class="n-danger" x="20" y="236" width="440" height="66" rx="6" />
      <text class="t-xs t-mono t-b t-on-danger" x="240" y="258">class HavaleOdemesi(int tutar) : Odeme(tutar) { }</text>
      <text class="t-xs t-on-danger" x="240" y="278">✗ CS0534: Odeme.Kanal.get uygulanmadı</text>
      <text class="t-xs t-on-danger" x="240" y="294">✗ CS0534: Odeme.Komisyon() uygulanmadı</text>

      <rect class="n-ghost" x="500" y="236" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="520" y="243">soyut üye: eksik</text>
      <rect class="n-tip" x="500" y="258" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="520" y="265">bu sınıfta tamamlandı</text>
      <rect class="n-info" x="500" y="280" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="520" y="287">taban sınıftan miras</text>
    </svg>
  </DiagramFrame>
</template>
