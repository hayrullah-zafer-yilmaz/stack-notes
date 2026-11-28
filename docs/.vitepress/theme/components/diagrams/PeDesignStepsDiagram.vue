<template>
  <DiagramFrame caption="Bir prompt'u tasarlarken yazmaya en son geçilir. Önce hedefi, çıktıyı kimin ya da neyin okuyacağını ve başarının nasıl ölçüleceğini belirlersiniz. Taslak ve test kümesi bu kararlardan çıkar. Ölçüm sonucu yetmezse düzeltilecek şey bazen taslak değil, ölçütün kendisidir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="pea3-title pea3-desc">
      <title id="pea3-title">Prompt tasarımının beş adımı</title>
      <desc id="pea3-desc">Soldan sağa beş kutu: hedef, okur, başarı ölçütü, taslak ve test kümesi, yineleme. Yinelemeden geriye, hem taslağa hem de başarı ölçütüne dönen kesikli oklar.</desc>
      <defs>
        <marker id="pea3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="pea3-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="40" width="124" height="104" rx="6" />
      <text class="t-sm t-b t-on-accent" x="82" y="62">1. Hedef</text>
      <text class="t-xs t-on-accent" x="82" y="90">Hangi iş?</text>
      <text class="t-xs t-on-accent" x="82" y="108">Çıktı nereye</text>
      <text class="t-xs t-on-accent" x="82" y="124">gidecek?</text>

      <rect class="n" x="164" y="40" width="124" height="104" rx="6" />
      <text class="t-sm t-b" x="226" y="62">2. Okur</text>
      <text class="t-xs" x="226" y="90">insan mı,</text>
      <text class="t-xs" x="226" y="108">program mı?</text>
      <text class="t-xs" x="226" y="124">ne biliyor?</text>

      <rect class="n-info" x="308" y="40" width="124" height="104" rx="6" />
      <text class="t-sm t-b t-on-info" x="370" y="62">3. Başarı ölçütü</text>
      <text class="t-xs t-on-info" x="370" y="90">ölçülebilir,</text>
      <text class="t-xs t-on-info" x="370" y="108">kodla ya da</text>
      <text class="t-xs t-on-info" x="370" y="124">insanla denetlenir</text>

      <rect class="n" x="452" y="40" width="124" height="104" rx="6" />
      <text class="t-sm t-b" x="514" y="62">4. Taslak</text>
      <text class="t-xs" x="514" y="90">ilk prompt</text>
      <text class="t-xs" x="514" y="108">+ gerçek girdilerden</text>
      <text class="t-xs" x="514" y="124">test kümesi</text>

      <rect class="n-tip" x="596" y="40" width="104" height="104" rx="6" />
      <text class="t-sm t-b t-on-tip" x="648" y="62">5. Yineleme</text>
      <text class="t-xs t-on-tip" x="648" y="90">ölç, hataları</text>
      <text class="t-xs t-on-tip" x="648" y="108">oku, tek bir</text>
      <text class="t-xs t-on-tip" x="648" y="124">şey değiştir</text>

      <path class="l" d="M144 92 H160" marker-end="url(#pea3-ah)" />
      <path class="l" d="M288 92 H304" marker-end="url(#pea3-ah)" />
      <path class="l" d="M432 92 H448" marker-end="url(#pea3-ah)" />
      <path class="l" d="M576 92 H592" marker-end="url(#pea3-ah)" />

      <path class="l-warn l-dash" d="M628 144 V176 H514 V148" marker-end="url(#pea3-ahw)" />
      <path class="l-warn l-dash" d="M672 144 V212 H370 V148" marker-end="url(#pea3-ahw)" />
      <text class="t-xs t-warn" x="571" y="190">prompt eksik</text>
      <text class="t-xs t-warn" x="460" y="228">ölçüt yanlış ya da eksik</text>
    </svg>
  </DiagramFrame>
</template>
