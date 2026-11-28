<template>
  <DiagramFrame caption="Yapıcıların devralınması dilden dile değişir. C#, Java ve Kotlin hiç devralmaz; türetilmiş sınıf taban yapıcıyı her zaman kendisi çağırır. C++11 istenirse using Taban::Taban; ile devralır, Swift alt sınıf yeni bir asıl başlatıcı yazmazsa devralır. Python'da __init__ sıradan bir metot gibi devralınır; alt sınıf kendi __init__'ini yazarsa taban sınıfınkini super().__init__() ile kendisi çağırmalıdır.">
    <svg viewBox="0 0 720 256" role="img" aria-labelledby="c508b-title c508b-desc">
      <title id="c508b-title">Dillerde yapıcı devralma</title>
      <desc id="c508b-desc">Soldan sağa giden bir eksen hiç devralınmazdan kendiliğinden devralınıra uzanıyor. Solda Devralınmaz kutusunda C#, Java ve Kotlin; ortada İstenirse ya da koşullu kutusunda C++11 ve Swift; sağda Devralınır kutusunda Python var. Her dilin altında taban yapıcıyı çağırma ya da devralma yolu yazıyor.</desc>
      <defs>
        <marker id="c508b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted t-start" x="20" y="16">Hiç devralınmaz</text>
      <text class="t-xs t-muted t-end" x="700" y="16">Kendiliğinden devralınır</text>
      <path class="l-axis" d="M20 32 L696 32" marker-end="url(#c508b-ah)" />

      <rect class="n-info" x="20" y="48" width="236" height="192" rx="8" />
      <text class="t-sm t-b t-on-info" x="138" y="68">Devralınmaz</text>
      <rect class="n-plain" x="30" y="84" width="216" height="42" rx="5" />
      <text class="t-xs t-b t-start" x="40" y="97">C#</text>
      <text class="t-xs t-start" x="40" y="114">örtük base() ya da : base(...)</text>
      <rect class="n-plain" x="30" y="134" width="216" height="42" rx="5" />
      <text class="t-xs t-b t-start" x="40" y="147">Java</text>
      <text class="t-xs t-start" x="40" y="164">super(...); Java 21'de ilk deyim</text>
      <rect class="n-plain" x="30" y="184" width="216" height="42" rx="5" />
      <text class="t-xs t-b t-start" x="40" y="197">Kotlin</text>
      <text class="t-xs t-start" x="40" y="214">: Taban(...) sınıf başlığında</text>

      <rect class="n-warn" x="266" y="48" width="212" height="192" rx="8" />
      <text class="t-sm t-b t-on-warn" x="372" y="68">İstenirse ya da koşullu</text>
      <rect class="n-plain" x="276" y="84" width="192" height="42" rx="5" />
      <text class="t-xs t-b t-start" x="286" y="97">C++11</text>
      <text class="t-xs t-mono t-start" x="286" y="114">using Taban::Taban;</text>
      <rect class="n-plain" x="276" y="134" width="192" height="42" rx="5" />
      <text class="t-xs t-b t-start" x="286" y="147">Swift</text>
      <text class="t-xs t-start" x="286" y="164">asıl başlatıcı yazılmazsa</text>

      <rect class="n-tip" x="488" y="48" width="212" height="192" rx="8" />
      <text class="t-sm t-b t-on-tip" x="594" y="68">Devralınır</text>
      <rect class="n-plain" x="498" y="84" width="192" height="42" rx="5" />
      <text class="t-xs t-b t-start" x="508" y="97">Python</text>
      <text class="t-xs t-start" x="508" y="114">alt sınıf __init__ yazmazsa</text>
      <rect class="n-plain" x="498" y="134" width="192" height="42" rx="5" />
      <text class="t-xs t-b t-start" x="508" y="147">Python, __init__ yazılırsa</text>
      <text class="t-xs t-mono t-start" x="508" y="164">super().__init__(...)</text>
    </svg>
  </DiagramFrame>
</template>
