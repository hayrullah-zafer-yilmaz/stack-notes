<template>
  <DiagramFrame caption="Qwen3.5-397B-A17B'nin katman düzeni (model kartındaki 'Hidden Layout' satırı). Dört katmanlık bir grup, üç Gated DeltaNet katmanı ile bir tam dikkat katmanından oluşur ve 15 kez tekrarlanır. Her katmanın ileri besleme kısmı bir uzman karışımı (MoE) bloğudur. Böylece katmanların yalnızca dörtte biri, bağlamla birlikte büyüyen KV önbelleği tutar.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="lmk8-title lmk8-desc">
      <title id="lmk8-title">Qwen3.5'in hibrit katman düzeni</title>
      <desc id="lmk8-desc">Sekiz hücrelik bir şerit: üç DeltaNet hücresi, bir dikkat hücresi, sonra yine üç DeltaNet ve bir dikkat. İlk dört hücrenin altında "bir grup: 4 katman", ikinci dördün altında "15 grup, toplam 60 katman" yazar. Altta iki kutu DeltaNet ile tam dikkatin bellek davranışını karşılaştırır.</desc>

      <rect class="n-info" x="35" y="40" width="76" height="60" rx="6" />
      <text class="t-sm t-b t-on-info" x="73" y="62">DeltaNet</text>
      <text class="t-xs t-on-info" x="73" y="80">+ MoE</text>
      <rect class="n-info" x="117" y="40" width="76" height="60" rx="6" />
      <text class="t-sm t-b t-on-info" x="155" y="62">DeltaNet</text>
      <text class="t-xs t-on-info" x="155" y="80">+ MoE</text>
      <rect class="n-info" x="199" y="40" width="76" height="60" rx="6" />
      <text class="t-sm t-b t-on-info" x="237" y="62">DeltaNet</text>
      <text class="t-xs t-on-info" x="237" y="80">+ MoE</text>
      <rect class="n-accent" x="281" y="40" width="76" height="60" rx="6" />
      <text class="t-sm t-b t-on-accent" x="319" y="62">Dikkat</text>
      <text class="t-xs t-on-accent" x="319" y="80">+ MoE</text>

      <rect class="n-info" x="363" y="40" width="76" height="60" rx="6" />
      <text class="t-sm t-b t-on-info" x="401" y="62">DeltaNet</text>
      <text class="t-xs t-on-info" x="401" y="80">+ MoE</text>
      <rect class="n-info" x="445" y="40" width="76" height="60" rx="6" />
      <text class="t-sm t-b t-on-info" x="483" y="62">DeltaNet</text>
      <text class="t-xs t-on-info" x="483" y="80">+ MoE</text>
      <rect class="n-info" x="527" y="40" width="76" height="60" rx="6" />
      <text class="t-sm t-b t-on-info" x="565" y="62">DeltaNet</text>
      <text class="t-xs t-on-info" x="565" y="80">+ MoE</text>
      <rect class="n-accent" x="609" y="40" width="76" height="60" rx="6" />
      <text class="t-sm t-b t-on-accent" x="647" y="62">Dikkat</text>
      <text class="t-xs t-on-accent" x="647" y="80">+ MoE</text>

      <text class="t-xs t-muted" x="360" y="22">katmanlar soldan sağa sırayla çalışır</text>

      <path class="l" d="M35 110 V118 H357 V110" />
      <text class="t-xs" x="196" y="134">bir grup: 4 katman</text>
      <path class="l l-dash" d="M363 110 V118 H685 V110" />
      <text class="t-xs" x="524" y="134">15 grup, toplam 60 katman</text>

      <rect class="n-info" x="35" y="160" width="315" height="72" rx="6" />
      <text class="t-sm t-b t-on-info" x="192" y="180">Gated DeltaNet (doğrusal dikkat)</text>
      <text class="t-xs t-on-info" x="192" y="199">Geçmişi sabit boyutlu bir duruma sıkıştırır</text>
      <text class="t-xs t-on-info" x="192" y="216">Bağlam uzadıkça belleği büyümez</text>

      <rect class="n-accent" x="370" y="160" width="315" height="72" rx="6" />
      <text class="t-sm t-b t-on-accent" x="527" y="180">Gated Attention (tam dikkat)</text>
      <text class="t-xs t-on-accent" x="527" y="199">Her önceki token'a doğrudan bakabilir</text>
      <text class="t-xs t-on-accent" x="527" y="216">KV önbelleği bağlamla birlikte büyür</text>

      <text class="t-xs t-muted" x="360" y="258">MoE: 512 uzman; her token'da 10 yönlendirilen ve 1 ortak uzman çalışır</text>
    </svg>
  </DiagramFrame>
</template>
