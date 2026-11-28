<template>
  <DiagramFrame caption="Karma hassasiyetli bir eğitim adımı. Ana ağırlıklar FP32'de durur; ileri ve geri geçiş 16 bitlik bir kopyayla yapılır. FP16 kullanılıyorsa kayıp önce bir ölçekle çarpılır, gradyanlar güncellemeden önce aynı ölçeğe bölünür. Gradyanlarda sonsuz (inf) ya da tanımsız (NaN) değer çıkarsa adım atlanır ve ölçek küçültülür.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lmp7-title lmp7-desc">
      <title id="lmp7-title">Karma hassasiyetli eğitim döngüsü</title>
      <desc id="lmp7-desc">Üst sırada soldan sağa dört kutu: FP32 ana ağırlıklar, 16 bitlik kopya, ileri geçiş ve kayıp çarpı ölçek. Sağ üst kutudan aşağıya geri geçiş kutusuna, oradan sola ölçeği geri alma ve inf/NaN denetimi kutusuna, oradan FP32 güncelleme kutusuna ok gider. FP32 güncellemeden çıkan ok, ana ağırlıklar kutusuna döner. Denetim kutusundan aşağıya kırmızı kesikli bir ok, adımı atlayıp ölçeği yarıya indirme kutusuna gider.</desc>
      <defs>
        <marker id="lmp7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmp7-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmp7-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="30" width="150" height="56" rx="6" />
      <text class="t-b t-on-accent" x="95" y="50">Ana ağırlıklar</text>
      <text class="t-xs t-on-accent" x="95" y="70">FP32, kalıcı</text>

      <rect class="n" x="200" y="30" width="150" height="56" rx="6" />
      <text class="t-b" x="275" y="50">16 bit kopya</text>
      <text class="t-xs t-muted" x="275" y="70">BF16 ya da FP16</text>

      <rect class="n" x="380" y="30" width="150" height="56" rx="6" />
      <text class="t-b" x="455" y="50">İleri geçiş</text>
      <text class="t-xs t-muted" x="455" y="70">16 bit çarpımlar</text>

      <rect class="n-warn" x="560" y="30" width="150" height="56" rx="6" />
      <text class="t-b t-on-warn" x="635" y="50">Kayıp × ölçek</text>
      <text class="t-xs t-on-warn" x="635" y="70">FP16'da gerekli</text>

      <path class="l" d="M170 58 H196" marker-end="url(#lmp7-ah)" />
      <path class="l" d="M350 58 H376" marker-end="url(#lmp7-ah)" />
      <path class="l" d="M530 58 H556" marker-end="url(#lmp7-ah)" />
      <path class="l" d="M635 86 V146" marker-end="url(#lmp7-ah)" />

      <rect class="n" x="560" y="150" width="150" height="56" rx="6" />
      <text class="t-b" x="635" y="170">Geri geçiş</text>
      <text class="t-xs t-muted" x="635" y="190">ölçekli gradyanlar</text>

      <rect class="n-info" x="380" y="150" width="150" height="56" rx="6" />
      <text class="t-b t-on-info" x="455" y="170">Ölçeği geri al</text>
      <text class="t-xs t-on-info" x="455" y="190">inf/NaN denetimi</text>

      <rect class="n-tip" x="200" y="150" width="150" height="56" rx="6" />
      <text class="t-b t-on-tip" x="275" y="170">FP32 güncelleme</text>
      <text class="t-xs t-on-tip" x="275" y="190">ana ağırlıklar değişir</text>

      <path class="l" d="M560 178 H534" marker-end="url(#lmp7-ah)" />
      <path class="l" d="M380 178 H354" marker-end="url(#lmp7-ah)" />
      <path class="l-accent" d="M200 178 H95 V90" marker-end="url(#lmp7-ah-accent)" />
      <text class="t-xs t-accent t-start" x="104" y="130">sonraki adım</text>

      <path class="l-danger l-dash" d="M455 206 V236" marker-end="url(#lmp7-ah-danger)" />
      <rect class="n-danger" x="330" y="240" width="250" height="44" rx="6" />
      <text class="t-sm t-on-danger" x="455" y="255">inf/NaN varsa adımı atla,</text>
      <text class="t-sm t-on-danger" x="455" y="272">ölçeği yarıya indir</text>
    </svg>
  </DiagramFrame>
</template>
