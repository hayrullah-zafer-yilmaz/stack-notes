<template>
  <DiagramFrame caption="Tek örnekli prompt'ta kopyalama. Model örnekten biçimi almalıdır: marka başta, özellikler virgülle ayrılmış, renk sonda. Ama örneğin içeriğini de alabilir: yeni ürün bir ayakkabı olduğu halde örnekteki &quot;40 Saat Pil&quot; bilgisini başlığa taşır. Örnekte olup yeni girdide olmayan her sözcük bir kopya şüphesidir ve kodla yakalanabilir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="pec9-title pec9-desc">
      <title id="pec9-title">Örnekten biçim ve içerik kopyalama</title>
      <desc id="pec9-desc">Solda örnek kutusu: kulaklık özellikleri ve "Sesli Kablosuz Kulaklık, 40 Saat Pil, Siyah" başlığı. Sağ üstte yeni girdi kutusu: ayakkabı özellikleri. Sağ altta modelin çıktısı: "Adım Koşu Ayakkabısı, 40 Saat Pil, Mavi". Örnekten çıktıya iki ok: biri "biçim" yazan yeşil ok, öteki "40 Saat Pil" bilgisini taşıyan kırmızı kesik ok.</desc>
      <defs>
        <marker id="pec9-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="pec9-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="pec9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="40" width="300" height="140" rx="6" />
      <text class="t-sm t-b" x="170" y="62">Tek örnek</text>
      <text class="t-xs t-mono t-start" x="36" y="92">marka: Sesli; tür: kablosuz</text>
      <text class="t-xs t-mono t-start" x="36" y="110">kulaklık; pil: 40 saat; renk: siyah</text>
      <text class="t-xs t-mono t-start t-b" x="36" y="142">Sesli Kablosuz Kulaklık,</text>
      <text class="t-xs t-mono t-start t-b" x="36" y="160">40 Saat Pil, Siyah</text>

      <rect class="n-info" x="400" y="20" width="300" height="76" rx="6" />
      <text class="t-sm t-b t-on-info" x="550" y="42">Yeni girdi</text>
      <text class="t-xs t-mono t-on-info" x="550" y="64">marka: Adım; tür: koşu ayakkabısı;</text>
      <text class="t-xs t-mono t-on-info" x="550" y="82">numara: 42; renk: mavi</text>

      <rect class="n-danger" x="400" y="190" width="300" height="76" rx="6" />
      <text class="t-sm t-b t-on-danger" x="550" y="212">Modelin çıktısı</text>
      <text class="t-xs t-mono t-on-danger" x="550" y="236">Adım Koşu Ayakkabısı,</text>
      <text class="t-xs t-mono t-b t-on-danger" x="550" y="254">40 Saat Pil, Mavi</text>

      <path class="l" d="M550 96 V186" marker-end="url(#pec9-ah)" />
      <path class="l-tip" d="M320 120 C360 120 360 210 396 214" marker-end="url(#pec9-ah-tip)" />
      <text class="t-xs t-tip t-start" x="328" y="200">biçim</text>
      <path class="l-danger l-dash" d="M170 180 C200 260 340 254 396 252" marker-end="url(#pec9-ah-danger)" />
      <text class="t-xs t-danger t-start" x="200" y="274">içerik de kopyalandı</text>
    </svg>
  </DiagramFrame>
</template>
