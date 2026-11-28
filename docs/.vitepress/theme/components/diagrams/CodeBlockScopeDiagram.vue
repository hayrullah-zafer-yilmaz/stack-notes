<template>
  <DiagramFrame caption="Her blok, çalıştığı anda kendi kapsamını açar. let, const ve class ile bildirilen adlar bu kapsamda yaşar ve blok bitince dışarıdan erişilemez. var ise bloğu tanımaz: bildirimi en yakın fonksiyonun kapsamına (fonksiyon dışındaysa üst düzey kapsama) bağlanır. Bir ad arandığında motor en içteki kapsamdan başlayıp dışa doğru ilerler.">
    <svg viewBox="0 0 720 356" role="img" aria-labelledby="d6-title d6-desc">
      <title id="d6-title">Blok kapsamı ve iç içe kapsamlar</title>
      <desc id="d6-desc">İç içe üç dikdörtgen. En dışta üst düzey kapsam (betikte küresel kapsam, modülde modül kapsamı) ve const dil = 'tr'. Onun içinde hesapla fonksiyonunun kapsamı ve var sonuc. En içte vurgulu blok kapsamı: let gecici = 2, const oran = 0.5, class Nokta ve var sonuc = gecici * oran satırları. Kesikli bir ok bloktaki var sonuc satırından fonksiyon kapsamındaki var sonuc adına gider. Sağda ad arama sırası listelenir: blok, fonksiyon, varsa modül, küresel kapsam.</desc>
      <defs>
        <marker id="d6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="d6-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="16" width="680" height="324" rx="8" />
      <text class="t-b t-start" x="36" y="38">Üst düzey kapsam (betikte küresel kapsam, modülde modül kapsamı)</text>
      <text class="t-sm t-mono t-start" x="36" y="60">const dil = 'tr'</text>

      <rect class="n" x="40" y="76" width="640" height="248" rx="8" />
      <text class="t-b t-start" x="56" y="98">function hesapla() { … } · fonksiyon kapsamı</text>
      <text class="t-sm t-mono t-b t-warn t-start" x="56" y="122">var sonuc</text>
      <text class="t-xs t-muted t-start" x="136" y="122">← bloktaki var bildirimi buraya bağlanır</text>

      <rect class="n-accent" x="60" y="140" width="380" height="168" rx="8" />
      <text class="t-b t-start t-on-accent" x="76" y="162">{ … } · blok kapsamı</text>
      <text class="t-sm t-mono t-start t-on-accent" x="76" y="188">let gecici = 2</text>
      <text class="t-sm t-mono t-start t-on-accent" x="76" y="210">const oran = 0.5</text>
      <text class="t-sm t-mono t-start t-on-accent" x="76" y="232">class Nokta {}</text>
      <text class="t-sm t-mono t-start t-on-accent" x="76" y="258">var sonuc = gecici * oran</text>
      <text class="t-xs t-start t-on-accent" x="76" y="288">let, const ve class burada yaşar; blok bitince erişilemez</text>

      <path class="l-warn l-dash" d="M70 258 H50 V122 H52" marker-end="url(#d6-ah-warn)" />

      <text class="t-sm t-b t-start" x="470" y="160">Ad arama sırası (içten dışa)</text>
      <rect class="n-accent" x="470" y="174" width="180" height="26" rx="4" />
      <text class="t-sm t-on-accent" x="560" y="187">1 · blok</text>
      <rect class="n-strong" x="470" y="206" width="180" height="26" rx="4" />
      <text class="t-sm" x="560" y="219">2 · fonksiyon</text>
      <rect class="n-plain" x="470" y="238" width="180" height="26" rx="4" />
      <text class="t-sm" x="560" y="251">3 · modül (varsa)</text>
      <rect class="n-ghost" x="470" y="270" width="180" height="26" rx="4" />
      <text class="t-sm" x="560" y="283">4 · küresel kapsam</text>
      <path class="l" d="M664 178 V292" marker-end="url(#d6-ah)" />
    </svg>
  </DiagramFrame>
</template>
