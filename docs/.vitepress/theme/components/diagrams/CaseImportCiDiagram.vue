<template>
  <DiagramFrame caption="Dosyanın adı utils.js iken kod './Utils.js' yolunu içe aktarıyor. macOS ve Windows'un varsayılan dosya sistemleri harf düzenine bakmadığı için kod geliştiricinin makinesinde çalışır. Aynı kod Linux üzerinde çalışan CI sunucusunda ya da Docker kapsayıcısında dosyayı bulamaz ve modül yüklenemez.">
    <svg viewBox="0 0 720 356" role="img" aria-labelledby="b11-title b11-desc">
      <title id="b11-title">Harf düzeni farklı import yolunun CI'da patlaması</title>
      <desc id="b11-desc">Solda geliştiricinin macOS makinesi: diskte utils.js dosyası, kodda ./Utils.js içe aktarımı; sonuç başarılı. Ortada git push oku. Sağda Linux CI sunucusu: aynı dosya ve aynı kod; sonuç ERR_MODULE_NOT_FOUND hatası. Altta çözüm önerileri.</desc>
      <defs>
        <marker id="b11-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="16" width="300" height="206" rx="8" />
      <text class="t-sm t-b" x="170" y="36">Geliştirici makinesi</text>
      <text class="t-xs t-muted" x="170" y="52">macOS · APFS (harf düzenine duyarsız)</text>
      <rect class="n-plain" x="36" y="66" width="268" height="28" rx="5" />
      <text class="t-xs t-mono t-start" x="48" y="80">diskte: src/utils.js</text>
      <rect class="n-plain" x="36" y="102" width="268" height="28" rx="5" />
      <text class="t-xs t-mono t-start" x="48" y="116">import { x } from './Utils.js'</text>
      <rect class="n-tip" x="36" y="146" width="268" height="60" rx="6" />
      <text class="t-sm t-b t-on-tip" x="170" y="166">✓ Çalışır</text>
      <text class="t-xs t-on-tip" x="170" y="186">Utils.js ile utils.js aynı dosya sayılır</text>

      <path class="l" d="M320 119 H398" marker-end="url(#b11-ah)" />
      <text class="t-xs t-mono" x="359" y="107">git push</text>

      <rect class="n" x="400" y="16" width="300" height="206" rx="8" />
      <text class="t-sm t-b" x="550" y="36">CI sunucusu / Docker</text>
      <text class="t-xs t-muted" x="550" y="52">Linux · ext4 (harf düzenine duyarlı)</text>
      <rect class="n-plain" x="416" y="66" width="268" height="28" rx="5" />
      <text class="t-xs t-mono t-start" x="428" y="80">diskte: src/utils.js</text>
      <rect class="n-plain" x="416" y="102" width="268" height="28" rx="5" />
      <text class="t-xs t-mono t-start" x="428" y="116">import { x } from './Utils.js'</text>
      <rect class="n-danger" x="416" y="146" width="268" height="60" rx="6" />
      <text class="t-sm t-b t-on-danger" x="550" y="166">✗ ERR_MODULE_NOT_FOUND</text>
      <text class="t-xs t-mono t-on-danger" x="550" y="186">Cannot find module '…/Utils.js'</text>

      <rect class="n-info" x="20" y="238" width="680" height="106" rx="8" />
      <text class="t-sm t-b t-on-info t-start" x="36" y="258">Çözüm</text>
      <text class="t-xs t-on-info t-start" x="36" y="278">• Import yolunu dosya adıyla harfi harfine aynı yazın.</text>
      <text class="t-xs t-on-info t-start" x="36" y="295">• Dosya adlarında tek bir düzen seçin (ör. hep küçük harf: kullanici-karti.js).</text>
      <text class="t-xs t-on-info t-start" x="36" y="312">• Denetimi araçlara bırakın: TypeScript forceConsistentCasingInFileNames, ESLint import/no-unresolved.</text>
      <text class="t-xs t-on-info t-start" x="36" y="329">• Testleri CI'da Linux üzerinde de çalıştırın; hata yayından önce yakalanır.</text>
    </svg>
  </DiagramFrame>
</template>
