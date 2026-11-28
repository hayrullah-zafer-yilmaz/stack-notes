<template>
  <DiagramFrame caption="Atıf denetiminin dört katmanı, ucuzdan pahalıya. İlk ikisi kodla yapılır, her cevapta çalışabilir ve kandırılamaz. Son ikisi bir NLI modeli ya da LLM hakem ister; atıf duyarlılığı ve kesinliği bu katmanlarda hesaplanır. Bir katmanda takılan cevap, sonraki katmana gönderilmeden işaretlenebilir.">
    <svg viewBox="0 0 720 210" role="img" aria-labelledby="r13o-title r13o-desc">
      <title id="r13o-title">Atıf denetiminin katmanları</title>
      <desc id="r13o-desc">Soldan sağa dört kutu. Birinci: biçim, cümlelerde atıf işareti var mı. İkinci: varlık, atıf yapılan kimlik bağlamda var mı. Üçüncü: destek, atıf yapılan pasajlar cümleyi gerektiriyor mu. Dördüncü: kapsama, atıf isteyen ama atıfı olmayan cümle var mı. İlk iki kutunun altında kodla yazıyor, son ikisinin altında NLI ya da LLM yazıyor.</desc>
      <defs>
        <marker id="r13o-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-tip" x="20" y="40" width="150" height="90" rx="8" />
      <text class="t-sm t-b t-on-tip" x="95" y="64">1. Biçim</text>
      <text class="t-xs t-on-tip" x="95" y="88">atıf işareti</text>
      <text class="t-xs t-on-tip" x="95" y="106">var mı?</text>

      <path class="l" d="M170 85 H196" marker-end="url(#r13o-ah)" />

      <rect class="n-tip" x="200" y="40" width="150" height="90" rx="8" />
      <text class="t-sm t-b t-on-tip" x="275" y="64">2. Varlık</text>
      <text class="t-xs t-on-tip" x="275" y="88">kimlik bağlamda</text>
      <text class="t-xs t-on-tip" x="275" y="106">var mı?</text>

      <path class="l" d="M350 85 H376" marker-end="url(#r13o-ah)" />

      <rect class="n-accent" x="380" y="40" width="150" height="90" rx="8" />
      <text class="t-sm t-b t-on-accent" x="455" y="64">3. Destek</text>
      <text class="t-xs t-on-accent" x="455" y="88">pasajlar cümleyi</text>
      <text class="t-xs t-on-accent" x="455" y="106">gerektiriyor mu?</text>

      <path class="l" d="M530 85 H556" marker-end="url(#r13o-ah)" />

      <rect class="n-accent" x="560" y="40" width="150" height="90" rx="8" />
      <text class="t-sm t-b t-on-accent" x="635" y="64">4. Kapsama</text>
      <text class="t-xs t-on-accent" x="635" y="88">atıfsız olgu</text>
      <text class="t-xs t-on-accent" x="635" y="106">cümlesi var mı?</text>

      <path class="l-tip" d="M20 150 H350" />
      <text class="t-xs t-b t-tip" x="185" y="168">kodla: ucuz, her cevapta</text>
      <path class="l-accent" d="M380 150 H710" />
      <text class="t-xs t-b t-accent" x="545" y="168">NLI ya da LLM: duyarlılık ve kesinlik</text>

      <text class="t-xs t-muted" x="360" y="196">maliyet soldan sağa artar</text>
    </svg>
  </DiagramFrame>
</template>
