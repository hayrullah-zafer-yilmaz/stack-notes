<template>
  <DiagramFrame caption="Üç dilde de ikincil yapıcı ilk iş olarak birincil yapıcıya devreder. Önce birincil yapıcıya ait iş çalışır: Kotlin'de özellik başlatıcıları ve init blokları, Scala'da sınıf gövdesindeki deyimler, C#'ta alan ve özellik başlatıcıları. İkincil yapıcının kendi gövdesi en son çalışır. Kotlin ve Scala satırları belgelere, C# satırı bu sayfada çalıştırılan örneğe dayanır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="c504b-title c504b-desc">
      <title id="c504b-title">İkincil yapıcı önce birincil yapıcıya devreder</title>
      <desc id="c504b-desc">Kotlin, Scala ve C# için üç satır. Her satırda soldan sağa üç kutu: this(...) çağrısıyla başlayan ikincil yapıcı, ondan oklarla birincil yapıcının işi ve en sonda ikincil yapıcının gövdesi. Altta Scala'nın yardımcı yapıcılar için tanım sırası kuralı not edilmiş.</desc>
      <defs>
        <marker id="c504b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c504b-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-muted" x="181" y="18">ikincil yapıcı çağrılır</text>
      <text class="t-xs t-b t-muted" x="411" y="18">1. birincil yapıcının işi</text>
      <text class="t-xs t-b t-muted" x="623" y="18">2. ikincil yapıcının gövdesi</text>

      <text class="t-sm t-b" x="48" y="62">Kotlin</text>
      <rect class="n" x="86" y="34" width="190" height="56" rx="6" />
      <text class="t-xs t-mono" x="181" y="54">constructor(ad: String)</text>
      <text class="t-xs t-mono t-accent" x="181" y="72">: this(ad, 0.0, "GENEL")</text>
      <path class="l-accent" d="M276 62 H312" marker-end="url(#c504b-aha)" />
      <rect class="n-tip" x="316" y="34" width="190" height="56" rx="6" />
      <text class="t-xs t-on-tip" x="411" y="54">özellik başlatıcıları ve</text>
      <text class="t-xs t-on-tip" x="411" y="72">init blokları, yazılış sırasıyla</text>
      <path class="l" d="M506 62 H542" marker-end="url(#c504b-ah)" />
      <rect class="n" x="546" y="34" width="154" height="56" rx="6" />
      <text class="t-xs t-mono" x="623" y="54">println(...)</text>
      <text class="t-xs t-muted" x="623" y="72">en son</text>

      <text class="t-sm t-b" x="48" y="132">Scala</text>
      <rect class="n" x="86" y="104" width="190" height="56" rx="6" />
      <text class="t-xs t-mono" x="181" y="124">def this(ad: String) =</text>
      <text class="t-xs t-mono t-accent" x="181" y="142">this(ad, 0.0)</text>
      <path class="l-accent" d="M276 132 H312" marker-end="url(#c504b-aha)" />
      <rect class="n-tip" x="316" y="104" width="190" height="56" rx="6" />
      <text class="t-xs t-on-tip" x="411" y="124">sınıf gövdesindeki</text>
      <text class="t-xs t-on-tip" x="411" y="142">deyimler ve alanlar</text>
      <path class="l" d="M506 132 H542" marker-end="url(#c504b-ah)" />
      <rect class="n" x="546" y="104" width="154" height="56" rx="6" />
      <text class="t-xs t-mono" x="623" y="124">println(...)</text>
      <text class="t-xs t-muted" x="623" y="142">en son</text>

      <text class="t-sm t-b" x="48" y="202">C#</text>
      <rect class="n" x="86" y="174" width="190" height="56" rx="6" />
      <text class="t-xs t-mono" x="181" y="194">public Urun(string ad)</text>
      <text class="t-xs t-mono t-accent" x="181" y="212">: this(ad, 0m, "GENEL")</text>
      <path class="l-accent" d="M276 202 H312" marker-end="url(#c504b-aha)" />
      <rect class="n-tip" x="316" y="174" width="190" height="56" rx="6" />
      <text class="t-xs t-on-tip" x="411" y="194">alan ve özellik</text>
      <text class="t-xs t-on-tip" x="411" y="212">başlatıcıları</text>
      <path class="l" d="M506 202 H542" marker-end="url(#c504b-ah)" />
      <rect class="n" x="546" y="174" width="154" height="56" rx="6" />
      <text class="t-xs t-mono" x="623" y="194">Console.WriteLine</text>
      <text class="t-xs t-muted" x="623" y="212">en son</text>

      <text class="t-xs t-muted" x="360" y="256">Scala'da this(...) yalnızca kendisinden önce tanımlanmış bir yapıcıyı çağırabilir; C# döngüyü CS0768 ile yakalar.</text>
    </svg>
  </DiagramFrame>
</template>
