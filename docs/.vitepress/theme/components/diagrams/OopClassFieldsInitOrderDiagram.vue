<template>
  <DiagramFrame caption="new EpostaBildirimi() iki dilde farklı sırayla ilerler. C#'ta türetilmiş sınıfın alan başlatıcıları taban yapıcıdan önce çalışır; taban yapıcının çağırdığı Ozet metodu kanalı e-posta olarak görür. JavaScript'te türetilmiş sınıfın alanları super() döndükten sonra eklenir; taban yapıcının çağırdığı ozet metodu kanalı undefined görür.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="c305b-title c305b-desc">
      <title id="c305b-title">C# ve JavaScript'te alanların başlatılma sırası</title>
      <desc id="c305b-desc">İki satırlık bir zaman çizelgesi. Üst satır C#: önce türetilmiş sınıfın alan başlatıcısı kanalı e-posta yapar, sonra taban yapıcı Ozet metodunu çağırır ve kanal e-posta görünür, en son türetilmiş yapıcı gövdesi çalışır. Alt satır JavaScript: önce super ile taban yapıcı çalışır ve ozet metodu kanalı undefined görür, sonra türetilmiş sınıfın alanları eklenir, en son yapıcı gövdesinin kalanı çalışır.</desc>
      <defs>
        <marker id="c305b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="72">C#</text>
      <rect class="n-accent" x="120" y="40" width="170" height="64" rx="6" />
      <text class="t-xs t-on-accent" x="205" y="60">1. alan başlatıcıları</text>
      <text class="t-xs t-mono t-on-accent" x="205" y="82">_kanal = "e-posta"</text>
      <path class="l" d="M290 72 H326" marker-end="url(#c305b-ah)" />
      <rect class="n-tip" x="330" y="40" width="170" height="64" rx="6" />
      <text class="t-xs t-on-tip" x="415" y="60">2. taban yapıcı: Ozet()</text>
      <text class="t-xs t-mono t-on-tip" x="415" y="82">kanal: e-posta</text>
      <path class="l" d="M500 72 H536" marker-end="url(#c305b-ah)" />
      <rect class="n" x="540" y="40" width="160" height="64" rx="6" />
      <text class="t-xs" x="620" y="60">3. türetilmiş</text>
      <text class="t-xs" x="620" y="82">yapıcı gövdesi</text>

      <text class="t-sm t-b t-start" x="20" y="182">JavaScript</text>
      <rect class="n-warn" x="120" y="150" width="170" height="64" rx="6" />
      <text class="t-xs t-on-warn" x="205" y="170">1. super(): ozet()</text>
      <text class="t-xs t-mono t-on-warn" x="205" y="192">kanal: undefined</text>
      <path class="l" d="M290 182 H326" marker-end="url(#c305b-ah)" />
      <rect class="n-accent" x="330" y="150" width="170" height="64" rx="6" />
      <text class="t-xs t-on-accent" x="415" y="170">2. alanlar eklenir</text>
      <text class="t-xs t-mono t-on-accent" x="415" y="192">kanal = 'e-posta'</text>
      <path class="l" d="M500 182 H536" marker-end="url(#c305b-ah)" />
      <rect class="n" x="540" y="150" width="160" height="64" rx="6" />
      <text class="t-xs" x="620" y="170">3. yapıcı gövdesinin</text>
      <text class="t-xs" x="620" y="192">kalanı</text>

      <text class="t-xs t-muted" x="360" y="236">aynı sınıf yapısı, farklı sıra: alanın değeri taban yapıcıda görünür mü?</text>
    </svg>
  </DiagramFrame>
</template>
