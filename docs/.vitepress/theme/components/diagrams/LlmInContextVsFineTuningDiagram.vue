<template>
  <DiagramFrame caption="İnce ayarda görev, eğitim adımlarıyla modelin ağırlıklarına yazılır ve kalıcı olur. Bağlam içi öğrenmede ağırlıklara dokunulmaz: görev, prompt'taki talimat ve örneklerle her istekte yeniden gösterilir ve istek bitince unutulur.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="lme1-title lme1-desc">
      <title id="lme1-title">İnce ayar ile bağlam içi öğrenmenin karşılaştırması</title>
      <desc id="lme1-desc">Solda ince ayar: etiketli görev verisi, ağırlıkları güncelleyen eğitim ve yeni bir model kopyası alt alta sıralanır. Sağda bağlam içi öğrenme: talimat, örnekler ve sorudan oluşan prompt, ağırlıkları donuk aynı modele girer ve bir cevap çıkar; örnekler istek bitince unutulur.</desc>
      <defs>
        <marker id="lme1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="20" width="330" height="290" rx="10" />
      <text class="t-lg" x="185" y="44">İnce ayar (fine-tuning)</text>

      <rect class="n" x="40" y="66" width="290" height="58" rx="6" />
      <text class="t-b" x="185" y="86">Etiketli görev verisi</text>
      <text class="t-sm t-muted" x="185" y="106">yüzlerce, binlerce girdi-çıktı çifti</text>

      <rect class="n-warn" x="40" y="148" width="290" height="58" rx="6" />
      <text class="t-b t-on-warn" x="185" y="168">Eğitim: ağırlıklar güncellenir</text>
      <text class="t-sm t-on-warn" x="185" y="188">GPU saatleri, kayıp, gradyan</text>

      <rect class="n-accent" x="40" y="230" width="290" height="58" rx="6" />
      <text class="t-b t-on-accent" x="185" y="250">Yeni bir model kopyası</text>
      <text class="t-sm t-on-accent" x="185" y="270">görev artık ağırlıklarda kalıcı</text>

      <path class="l" d="M185 124 V144" marker-end="url(#lme1-ah)" />
      <path class="l" d="M185 206 V226" marker-end="url(#lme1-ah)" />

      <rect class="n-ghost" x="370" y="20" width="330" height="290" rx="10" />
      <text class="t-lg" x="535" y="44">Bağlam içi öğrenme</text>

      <rect class="n" x="390" y="66" width="290" height="58" rx="6" />
      <text class="t-b" x="535" y="86">Prompt: talimat + birkaç örnek</text>
      <text class="t-sm t-muted" x="535" y="106">ve asıl soru, hepsi tek bir metin</text>

      <rect class="n-info" x="390" y="148" width="290" height="58" rx="6" />
      <text class="t-b t-on-info" x="535" y="168">Aynı model, ağırlıklar donuk</text>
      <text class="t-sm t-on-info" x="535" y="188">yalnızca çıkarım: eğitim adımı yok</text>

      <rect class="n-tip" x="390" y="230" width="290" height="58" rx="6" />
      <text class="t-b t-on-tip" x="535" y="250">Cevap</text>
      <text class="t-sm t-on-tip" x="535" y="270">örnekler istek bitince unutulur</text>

      <path class="l" d="M535 124 V144" marker-end="url(#lme1-ah)" />
      <path class="l" d="M535 206 V226" marker-end="url(#lme1-ah)" />
    </svg>
  </DiagramFrame>
</template>
