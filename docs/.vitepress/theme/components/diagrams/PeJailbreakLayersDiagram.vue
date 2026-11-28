<template>
  <DiagramFrame caption="Jailbreak savunması tek bir duvar değil, art arda dizilmiş katmanlardır. Girdi denetimi açık zararlı istekleri modele ulaşmadan durdurur. Model, ret eğitimiyle kalanların çoğunu geri çevirir. Çıktı denetimi, kodlanmış ya da kurgu içine saklanmış bir isteğin sonunda üretilen cevabı yakalar. İzleme ise tek tek isteklerde görünmeyen kalıpları, örneğin aynı kullanıcının art arda ret almasını fark eder.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="peh7-title peh7-desc">
      <title id="peh7-title">Jailbreak'e karşı katmanlı savunma</title>
      <desc id="peh7-desc">Soldan sağa: mesaj, girdi denetimi, ret eğitimi almış model, çıktı denetimi ve cevap. Üç katmandan aşağıya kesikli çizgiler, ret sayılarını ve şüpheli kalıpları toplayan izleme kutusuna iner. İzleme, tekrar eden ihlallerde hız sınırı ya da inceleme başlatır.</desc>
      <defs>
        <marker id="peh7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="40" width="90" height="64" rx="6" />
      <text class="t-sm t-b" x="65" y="72">Mesaj</text>

      <path class="l" d="M110 72 H138" marker-end="url(#peh7-ah)" />

      <rect class="n-info" x="140" y="40" width="150" height="64" rx="6" />
      <text class="t-sm t-b t-on-info" x="215" y="62">Girdi denetimi</text>
      <text class="t-xs t-on-info" x="215" y="84">zararlı istek mi?</text>

      <path class="l" d="M290 72 H318" marker-end="url(#peh7-ah)" />

      <rect class="n-accent" x="320" y="40" width="150" height="64" rx="6" />
      <text class="t-sm t-b t-on-accent" x="395" y="62">Model</text>
      <text class="t-xs t-on-accent" x="395" y="84">ret eğitimi almış</text>

      <path class="l" d="M470 72 H498" marker-end="url(#peh7-ah)" />

      <rect class="n-info" x="500" y="40" width="150" height="64" rx="6" />
      <text class="t-sm t-b t-on-info" x="575" y="62">Çıktı denetimi</text>
      <text class="t-xs t-on-info" x="575" y="84">zararlı cevap mı?</text>

      <path class="l" d="M650 72 H698" marker-end="url(#peh7-ah)" />
      <text class="t-xs t-muted" x="674" y="60">cevap</text>

      <path class="l-thin l-dash" d="M215 104 V168" />
      <path class="l-thin l-dash" d="M395 104 V168" />
      <path class="l-thin l-dash" d="M575 104 V168" />

      <rect class="n-strong" x="140" y="170" width="510" height="60" rx="6" />
      <text class="t-sm t-b" x="395" y="190">İzleme ve günlük</text>
      <text class="t-xs" x="395" y="212">ret sayıları, şüpheli kalıplar, tekrar eden kullanıcılar → hız sınırı, inceleme</text>
    </svg>
  </DiagramFrame>
</template>
