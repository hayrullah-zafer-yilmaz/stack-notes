<template>
  <DiagramFrame caption="Bilgi gizleme: verinin nasıl saklandığı kararı Rehber sınıfının içinde, private alanlarda durur. Kullanan kod yalnızca public arayüzü görür. İç yapı listeden sözlüğe değiştiğinde arayüz aynı kaldığı için kullanan koda dokunulmaz.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="opb9-title opb9-desc">
      <title id="opb9-title">Rehber sınıfında bilgi gizleme</title>
      <desc id="opb9-desc">Solda rehberi kullanan kod kutusu: Ekle, Bul ve KisiSayisi çağrıları; altında değişmedi notu. Ortada public arayüz kutusu: Ekle, Bul, KisiSayisi. Sağda private alan, kesikli çerçeve içinde iki sürüm: Sürüm 1 List ile baştan sona arama, Sürüm 2 Dictionary ile ada göre doğrudan erişim. Sürüm 1'den Sürüm 2'ye iç yapı değişti oku var.</desc>
      <defs>
        <marker id="opb9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opb9-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="60" width="200" height="160" rx="6" />
      <text class="t-sm t-b" x="120" y="82">Rehberi kullanan kod</text>
      <text class="t-xs t-mono" x="120" y="116">rehber.Ekle(...)</text>
      <text class="t-xs t-mono" x="120" y="140">rehber.Bul(...)</text>
      <text class="t-xs t-mono" x="120" y="164">rehber.KisiSayisi</text>
      <text class="t-xs t-tip" x="120" y="198">✓ değişmedi</text>

      <rect class="n-info" x="256" y="60" width="136" height="160" rx="6" />
      <text class="t-sm t-b t-on-info" x="324" y="82">public arayüz</text>
      <text class="t-xs t-mono t-on-info" x="324" y="116">Ekle</text>
      <text class="t-xs t-mono t-on-info" x="324" y="140">Bul</text>
      <text class="t-xs t-mono t-on-info" x="324" y="164">KisiSayisi</text>
      <text class="t-xs t-on-info" x="324" y="198">sabit kalan söz</text>

      <rect class="n-ghost" x="420" y="16" width="280" height="250" rx="8" />
      <text class="t-xs t-muted" x="560" y="34">private: gizlenen karar</text>

      <rect class="n-warn" x="440" y="48" width="240" height="76" rx="6" />
      <text class="t-sm t-b t-on-warn" x="560" y="68">Sürüm 1</text>
      <text class="t-xs t-mono t-on-warn" x="560" y="90">List&lt;(Ad, Telefon)&gt;</text>
      <text class="t-xs t-on-warn" x="560" y="110">baştan sona arama</text>

      <rect class="n-tip" x="440" y="174" width="240" height="76" rx="6" />
      <text class="t-sm t-b t-on-tip" x="560" y="194">Sürüm 2</text>
      <text class="t-xs t-mono t-on-tip" x="560" y="216">Dictionary&lt;string, string&gt;</text>
      <text class="t-xs t-on-tip" x="560" y="236">ada göre doğrudan erişim</text>

      <path class="l-warn l-dash" d="M560 124 V172" marker-end="url(#opb9-ahw)" />
      <text class="t-xs t-start t-warn" x="572" y="149">iç yapı değişti</text>

      <path class="l" d="M220 140 H254" marker-end="url(#opb9-ah)" />
      <path class="l" d="M392 140 L438 88" marker-end="url(#opb9-ah)" />
      <path class="l" d="M392 140 L438 210" marker-end="url(#opb9-ah)" />
    </svg>
  </DiagramFrame>
</template>
