<template>
  <DiagramFrame caption="Kanıt denetleyicisine verilen doğru kanıtın ağaç biçimi. Üç öncülden, iki modus ponens adımıyla “çay demlendi” sonucuna varılır. Her türetilmiş satır yalnızca kendisinden önceki satırlara dayanır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="yzd6-title yzd6-desc">
      <title id="yzd6-title">İki adımlı modus ponens kanıtı</title>
      <desc id="yzd6-desc">Üstte iki öncül: alarm çaldı ve alarm çaldı → Ayşe uyandı. Bunlardan modus ponens ile Ayşe uyandı çıkar. Bu satır ile üçüncü öncül Ayşe uyandı → çay demlendi birleşir ve ikinci modus ponens adımıyla çay demlendi sonucu çıkar.</desc>
      <defs>
        <marker id="yzd6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="40" y="20" width="160" height="48" rx="6" />
      <text class="t-xs t-muted" x="120" y="35">satır 1 · öncül</text>
      <text class="t-sm" x="120" y="53">alarm çaldı</text>

      <rect class="n" x="230" y="20" width="220" height="48" rx="6" />
      <text class="t-xs t-muted" x="340" y="35">satır 2 · öncül</text>
      <text class="t-sm" x="340" y="53">alarm çaldı → Ayşe uyandı</text>

      <path class="l" d="M120 68 L206 108" marker-end="url(#yzd6-ah)" />
      <path class="l" d="M340 68 L274 108" marker-end="url(#yzd6-ah)" />
      <text class="t-xs t-accent" x="240" y="86">modus ponens</text>

      <rect class="n-info" x="150" y="110" width="180" height="48" rx="6" />
      <text class="t-xs t-on-info" x="240" y="125">satır 3 · MP 1, 2</text>
      <text class="t-sm t-on-info" x="240" y="143">Ayşe uyandı</text>

      <rect class="n" x="440" y="110" width="230" height="48" rx="6" />
      <text class="t-xs t-muted" x="555" y="125">satır 4 · öncül</text>
      <text class="t-sm" x="555" y="143">Ayşe uyandı → çay demlendi</text>

      <path class="l" d="M240 158 L366 198" marker-end="url(#yzd6-ah)" />
      <path class="l" d="M555 158 L434 198" marker-end="url(#yzd6-ah)" />
      <text class="t-xs t-accent" x="400" y="176">modus ponens</text>

      <rect class="n-accent" x="300" y="200" width="200" height="48" rx="6" />
      <text class="t-xs t-on-accent" x="400" y="215">satır 5 · MP 3, 4</text>
      <text class="t-sm t-b t-on-accent" x="400" y="233">çay demlendi</text>

      <text class="t-xs t-muted" x="360" y="272">Her satır ya bir öncüldür ya da önceki satırlardan bir kuralla çıkar</text>
    </svg>
  </DiagramFrame>
</template>
