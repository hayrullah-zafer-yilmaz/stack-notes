<template>
  <DiagramFrame caption="Değerlendirme döngüsü. Sabit ve sürümlü bir test kümesiyle her seferinde tek bir değişikliği ölçersiniz, hataları aşamalara ayırırsınız, yayından sonra canlı trafiği izlersiniz ve canlıda bulunan hatalı örnekleri test kümesinin bir sonraki sürümüne eklersiniz.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r13c-title r13c-desc">
      <title id="r13c-title">RAG değerlendirme döngüsü</title>
      <desc id="r13c-desc">Saat yönünde altı adım. Üst sırada test kümesi, tek bir değişiklik ve çevrim dışı ölçüm. Alt sırada sağdan sola teşhis, yayın ve çevrim içi izleme, hatalı örnekleri kümeye ekleme. Son adımdan ilk adıma geri dönen bir ok döngüyü kapatır.</desc>
      <defs>
        <marker id="r13c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="r13c-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="30" width="200" height="60" rx="8" />
      <text class="t-sm t-b t-on-info" x="120" y="52">1. Test kümesi</text>
      <text class="t-xs t-on-info" x="120" y="72">sabit ve sürümlü</text>

      <path class="l" d="M220 60 H256" marker-end="url(#r13c-ah)" />

      <rect class="n" x="260" y="30" width="200" height="60" rx="8" />
      <text class="t-sm t-b" x="360" y="52">2. Tek bir değişiklik</text>
      <text class="t-xs t-muted" x="360" y="72">parça boyutu, model, prompt</text>

      <path class="l" d="M460 60 H496" marker-end="url(#r13c-ah)" />

      <rect class="n" x="500" y="30" width="200" height="60" rx="8" />
      <text class="t-sm t-b" x="600" y="52">3. Çevrim dışı ölçüm</text>
      <text class="t-xs t-muted" x="600" y="72">getirme ve üretim ölçüleri</text>

      <path class="l" d="M600 90 V166" marker-end="url(#r13c-ah)" />

      <rect class="n-warn" x="500" y="170" width="200" height="60" rx="8" />
      <text class="t-sm t-b t-on-warn" x="600" y="192">4. Teşhis</text>
      <text class="t-xs t-on-warn" x="600" y="212">getirme mi, üretim mi?</text>

      <path class="l" d="M500 200 H464" marker-end="url(#r13c-ah)" />

      <rect class="n" x="260" y="170" width="200" height="60" rx="8" />
      <text class="t-sm t-b" x="360" y="192">5. Yayın</text>
      <text class="t-xs t-muted" x="360" y="212">canlı ölçüm, geri bildirim</text>

      <path class="l" d="M260 200 H224" marker-end="url(#r13c-ah)" />

      <rect class="n-accent" x="20" y="170" width="200" height="60" rx="8" />
      <text class="t-sm t-b t-on-accent" x="120" y="192">6. Kümeyi büyüt</text>
      <text class="t-xs t-on-accent" x="120" y="212">hatalı örnekler yeni sürüme</text>

      <path class="l-accent" d="M120 170 V94" marker-end="url(#r13c-ah-accent)" />

      <text class="t-xs t-muted" x="360" y="130">her turda yalnızca bir şey değişir</text>
    </svg>
  </DiagramFrame>
</template>
