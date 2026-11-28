<template>
  <DiagramFrame caption="Talimat ayarı: taban model, binlerce talimat ve cevap örneğiyle ek bir eğitimden geçer. Her örnek bir talimat, isteğe bağlı bir girdi ve beklenen cevaptan oluşur. Model bu kalıbı binlerce kez görür; artık metni rastgele sürdürmek yerine talimatın istediği işi yapmaya yönelir.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="lma7-title lma7-desc">
      <title id="lma7-title">Taban modelden talimatla ayarlanmış modele</title>
      <desc id="lma7-desc">Solda taban model kutusu. Ortada talimat veri kümesinden bir örnek kayıt: talimat, girdi ve cevap alanları, altında görev türleri. İkisi denetimli ince ayar kutusunda birleşir ve sağda talimatla ayarlanmış model çıkar.</desc>
      <defs>
        <marker id="lma7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lma7-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="40" width="140" height="64" rx="6" />
      <text class="t-b" x="90" y="62">Taban model</text>
      <text class="t-xs t-muted" x="90" y="84">metni sürdürür</text>

      <rect class="n-plain" x="20" y="130" width="300" height="130" rx="6" />
      <text class="t-xs t-muted t-start" x="32" y="148">talimat veri kümesinden bir örnek</text>
      <text class="t-xs t-mono t-b t-start t-info" x="32" y="170">talimat:</text>
      <text class="t-xs t-mono t-start" x="100" y="170">Duyguyu etiketle.</text>
      <text class="t-xs t-mono t-b t-start t-info" x="32" y="190">girdi:</text>
      <text class="t-xs t-mono t-start" x="100" y="190">Kargo üç gün gecikti.</text>
      <text class="t-xs t-mono t-b t-start t-tip" x="32" y="210">cevap:</text>
      <text class="t-xs t-mono t-b t-start t-tip" x="100" y="210">olumsuz</text>
      <text class="t-xs t-muted t-start" x="32" y="238">+ çeviri, özet, kod, soru-cevap...</text>

      <path class="l" d="M160 72 H455 V91" marker-end="url(#lma7-ah)" />
      <path class="l" d="M320 195 H455 V169" marker-end="url(#lma7-ah)" />

      <rect class="n-info" x="380" y="95" width="150" height="70" rx="6" />
      <text class="t-b t-on-info" x="455" y="120">İnce ayar</text>
      <text class="t-xs t-on-info" x="455" y="142">SFT · 10.72</text>

      <path class="l-accent" d="M530 130 H556" marker-end="url(#lma7-ah-accent)" />

      <rect class="n-accent" x="560" y="90" width="140" height="80" rx="6" />
      <text class="t-b t-on-accent" x="630" y="112">Talimatla</text>
      <text class="t-xs t-on-accent" x="630" y="132">ayarlanmış model</text>
      <text class="t-xs t-on-accent" x="630" y="152">talimata uyar</text>

      <rect class="n-ghost" x="380" y="210" width="320" height="50" rx="6" />
      <text class="t-xs t-muted" x="540" y="227">Model, cevap kısmını üretmeyi öğrenir;</text>
      <text class="t-xs t-muted" x="540" y="244">talimatın kendisini ezberlemesi istenmez.</text>
    </svg>
  </DiagramFrame>
</template>
