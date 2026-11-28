<template>
  <DiagramFrame caption="Bir prompt değişikliğinin yayına çıkış yolu. Değişiklik git'te bir dalda yapılır, eval ile eski sürümle karşılaştırılır, yeni bir sürüm numarası ve değişiklik günlüğü kaydıyla etiketlenir. Önce kullanıcıların küçük bir kısmına, metrikler iyi kaldıkça daha fazlasına açılır. Bir sorun çıkarsa aktif sürüm bir önceki sürüme döndürülür; eski sürümler hiçbir zaman silinmez ya da değiştirilmez.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="peg9-title peg9-desc">
      <title id="peg9-title">Prompt sürümünün yayın akışı</title>
      <desc id="peg9-desc">Beş kutu soldan sağa: değişiklik (git'te bir dal), eval (test ve gerileme, eskiyle kıyas), sürüm (1.1.0 etiketi, değişiklik günlüğü), A/B yayını (yüzde 10, 50, 100, metrikleri izle) ve tam yayın (1.1.0 aktif, 1.0.0 saklanır). A/B yayınından aşağıya bir ok geri alma kutusuna iner: aktif sürüm 1.0.0'a döner.</desc>
      <defs>
        <marker id="peg9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="30" width="124" height="80" rx="6" />
      <text class="t-sm t-b" x="82" y="52">1. Değişiklik</text>
      <text class="t-xs t-muted" x="82" y="74">git'te bir dal</text>
      <text class="t-xs t-muted" x="82" y="92">prompt dosyası</text>

      <rect class="n" x="159" y="30" width="124" height="80" rx="6" />
      <text class="t-sm t-b" x="221" y="52">2. Eval</text>
      <text class="t-xs t-muted" x="221" y="74">test + gerileme</text>
      <text class="t-xs t-muted" x="221" y="92">eskiyle kıyasla</text>

      <rect class="n-accent" x="298" y="30" width="124" height="80" rx="6" />
      <text class="t-sm t-b t-on-accent" x="360" y="52">3. Sürüm</text>
      <text class="t-xs t-mono t-on-accent" x="360" y="74">1.1.0</text>
      <text class="t-xs t-on-accent" x="360" y="92">değişiklik günlüğü</text>

      <rect class="n-info" x="437" y="30" width="124" height="80" rx="6" />
      <text class="t-sm t-b t-on-info" x="499" y="52">4. A/B yayını</text>
      <text class="t-xs t-mono t-on-info" x="499" y="74">%10 → %50</text>
      <text class="t-xs t-on-info" x="499" y="92">metrikleri izle</text>

      <rect class="n-tip" x="576" y="30" width="124" height="80" rx="6" />
      <text class="t-sm t-b t-on-tip" x="638" y="52">5. Tam yayın</text>
      <text class="t-xs t-mono t-on-tip" x="638" y="74">1.1.0 aktif</text>
      <text class="t-xs t-on-tip" x="638" y="92">1.0.0 saklanır</text>

      <path class="l" d="M144 70 H155" marker-end="url(#peg9-ah)" />
      <path class="l" d="M283 70 H294" marker-end="url(#peg9-ah)" />
      <path class="l" d="M422 70 H433" marker-end="url(#peg9-ah)" />
      <path class="l" d="M561 70 H572" marker-end="url(#peg9-ah)" />

      <path class="l l-dash" d="M499 110 V166" marker-end="url(#peg9-ah)" />
      <text class="t-xs t-warn t-start" x="507" y="140">metrik kötüleşirse</text>

      <rect class="n-warn" x="380" y="170" width="320" height="56" rx="6" />
      <text class="t-sm t-b t-on-warn" x="540" y="190">Geri alma</text>
      <text class="t-xs t-on-warn" x="540" y="210">aktif sürüm 1.0.0'a döner; yeni kod gerekmez</text>

      <rect class="n-ghost" x="20" y="170" width="340" height="56" rx="6" />
      <text class="t-sm t-b" x="190" y="190">Kural</text>
      <text class="t-xs t-muted" x="190" y="210">yeni sürüm eklenir, eski sürüm değiştirilmez</text>
    </svg>
  </DiagramFrame>
</template>
