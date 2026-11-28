<template>
  <DiagramFrame caption="Öğrenen ajanın dört bileşeni. Başarım öğesi eylemi seçer; şimdiye kadar anlatılan ajanların hepsi bu kutuya oturur. Eleştirmen, algıyı dışarıdan verilen başarım standardıyla karşılaştırıp geri bildirim üretir. Öğrenme öğesi bu geri bildirimle başarım öğesini değiştirir. Problem üretici ise yeni şeyler öğrenmek için arada bir denenmemiş eylemler önerir.">
    <svg viewBox="0 0 720 400" role="img" aria-labelledby="yzh13-title yzh13-desc">
      <title id="yzh13-title">Öğrenen ajanın genel yapısı</title>
      <desc id="yzh13-desc">Ajan çerçevesinin üstünde başarım standardı kutusu, içinde eleştirmen, algılayıcılar, öğrenme öğesi, başarım öğesi, problem üretici ve eyleyiciler kutuları vardır. Ortamdan algılayıcılara, algılayıcılardan eleştirmene ve başarım öğesine oklar gider. Eleştirmenden öğrenme öğesine geri bildirim, öğrenme öğesi ile başarım öğesi arasında değişiklikler ve bilgi okları, öğrenme öğesinden problem üreticiye öğrenme hedefleri oku, problem üreticiden başarım öğesine deneme eylemleri oku bulunur. Başarım öğesinden eyleyicilere, eyleyicilerden ortama ok iner.</desc>
      <defs>
        <marker id="yzh13-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzh13-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="140" y="6" width="200" height="38" rx="6" />
      <text class="t-sm" x="240" y="25">Başarım standardı</text>

      <rect class="n-ghost" x="20" y="60" width="540" height="320" rx="10" />
      <text class="t-b t-start" x="36" y="82">Ajan</text>

      <rect class="n-strong" x="600" y="60" width="100" height="320" rx="6" />
      <text class="t-b" x="650" y="220">Ortam</text>

      <rect class="n-info" x="140" y="80" width="200" height="50" rx="6" />
      <text class="t-sm t-b t-on-info" x="240" y="98">Eleştirmen</text>
      <text class="t-xs t-on-info" x="240" y="116">ne kadar iyi gitti?</text>

      <rect class="n" x="400" y="84" width="140" height="42" rx="6" />
      <text class="t-sm" x="470" y="105">Algılayıcılar</text>

      <rect class="n-tip" x="40" y="190" width="200" height="70" rx="6" />
      <text class="t-sm t-b t-on-tip" x="140" y="214">Öğrenme öğesi</text>
      <text class="t-xs t-on-tip" x="140" y="236">bilgiyi günceller</text>

      <rect class="n-accent" x="380" y="190" width="160" height="70" rx="6" />
      <text class="t-sm t-b t-on-accent" x="460" y="214">Başarım öğesi</text>
      <text class="t-xs t-on-accent" x="460" y="236">eylemi seçer</text>

      <rect class="n-warn" x="40" y="296" width="200" height="56" rx="6" />
      <text class="t-sm t-b t-on-warn" x="140" y="314">Problem üretici</text>
      <text class="t-xs t-on-warn" x="140" y="334">yeni deneyler önerir</text>

      <rect class="n" x="420" y="320" width="120" height="44" rx="6" />
      <text class="t-sm" x="480" y="342">Eyleyiciler</text>

      <path class="l l-dash" d="M240 44 V76" marker-end="url(#yzh13-ah)" />
      <path class="l" d="M600 105 H544" marker-end="url(#yzh13-ah)" />
      <text class="t-xs t-muted" x="572" y="93">algı</text>
      <path class="l" d="M400 105 H344" marker-end="url(#yzh13-ah)" />
      <path class="l" d="M470 126 V186" marker-end="url(#yzh13-ah)" />

      <path class="l-accent" d="M190 130 V186" marker-end="url(#yzh13-ah-accent)" />
      <text class="t-xs t-accent t-start" x="198" y="158">geri bildirim</text>

      <path class="l" d="M240 212 H376" marker-end="url(#yzh13-ah)" />
      <text class="t-xs t-muted" x="310" y="202">değişiklikler</text>
      <path class="l" d="M380 244 H244" marker-end="url(#yzh13-ah)" />
      <text class="t-xs t-muted" x="310" y="256">bilgi</text>

      <path class="l" d="M140 260 V292" marker-end="url(#yzh13-ah)" />
      <text class="t-xs t-muted t-start" x="148" y="278">öğrenme hedefleri</text>

      <path class="l" d="M240 312 H400 V264" marker-end="url(#yzh13-ah)" />
      <text class="t-xs t-muted" x="320" y="302">deneme eylemleri</text>

      <path class="l" d="M480 260 V316" marker-end="url(#yzh13-ah)" />
      <path class="l" d="M540 342 H596" marker-end="url(#yzh13-ah)" />
      <text class="t-xs t-muted" x="570" y="330">eylem</text>
    </svg>
  </DiagramFrame>
</template>
