<template>
  <DiagramFrame caption="Attribute sözcüğünün iki anlamı. Solda genel OOP ve UML anlamı: Sehir, UyeKaydi nesnelerinin bir verisidir ve her kayıtta ayrı bir değer taşır. Sağda C# anlamı: [EnFazla(20)], Sehir özelliğinin bildirimine eklenmiş bir üst veridir; derlenmiş programda bir kez saklanır ve bütün kayıtlar için aynıdır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="opd12-title opd12-desc">
      <title id="opd12-title">Niteliğin iki anlamı: nesnenin verisi ve C# üst verisi</title>
      <desc id="opd12-desc">Sol panelde UyeKaydi sınıfının UML kutusu var; nitelikleri Ad, Eposta ve Sehir. Altında iki nesne var: kayit1'de Sehir Ankara, kayit2'de Sehir İzmir. Sağ panelde EnFazla(20) niteliği yazılmış Sehir özelliğinin kodu var. Koddan aşağı inen ok, derlenmiş dosyadaki üst veri kutusunu gösteriyor: Sehir özelliği için EnFazla(20), bütün nesneler için tek bilgi.</desc>
      <defs>
        <marker id="opd12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="16" width="330" height="258" rx="8" />
      <text class="t-sm t-b" x="185" y="36">1. anlam: nesnenin verisi</text>

      <rect class="n" x="50" y="52" width="270" height="104" rx="4" />
      <text class="t-sm t-b" x="185" y="69">UyeKaydi</text>
      <path class="l" d="M50 84 H320" />
      <text class="t-xs t-mono t-start" x="66" y="102">+ Ad : string</text>
      <text class="t-xs t-mono t-start" x="66" y="122">+ Eposta : string</text>
      <text class="t-xs t-mono t-start t-accent" x="66" y="142">+ Sehir : string</text>

      <path class="l l-thin l-dash" d="M130 156 V190" />
      <path class="l l-thin l-dash" d="M260 156 V190" />

      <rect class="n-accent" x="40" y="190" width="145" height="68" rx="6" />
      <text class="t-sm t-b t-on-accent" x="112" y="210">kayit1</text>
      <text class="t-xs t-mono t-on-accent" x="112" y="236">Sehir = Ankara</text>

      <rect class="n-accent" x="195" y="190" width="145" height="68" rx="6" />
      <text class="t-sm t-b t-on-accent" x="267" y="210">kayit2</text>
      <text class="t-xs t-mono t-on-accent" x="267" y="236">Sehir = İzmir</text>

      <rect class="n-ghost" x="370" y="16" width="330" height="258" rx="8" />
      <text class="t-sm t-b" x="535" y="36">2. anlam: C# niteliği</text>

      <rect class="n-strong" x="390" y="52" width="290" height="72" rx="6" />
      <text class="t-xs t-mono t-b t-accent t-start" x="406" y="76">[EnFazla(20)]</text>
      <text class="t-xs t-mono t-start" x="406" y="102">public string Sehir { get; set; }</text>

      <path class="l" d="M535 124 V168" marker-end="url(#opd12-ah)" />
      <text class="t-xs t-muted t-start" x="545" y="146">derleyici</text>

      <rect class="n-info" x="390" y="172" width="290" height="86" rx="6" />
      <text class="t-xs t-b t-on-info" x="535" y="192">derlenmiş dosyadaki üst veri</text>
      <text class="t-xs t-mono t-on-info" x="535" y="216">Sehir: EnFazla(20)</text>
      <text class="t-xs t-on-info" x="535" y="240">bütün nesneler için tek bilgi</text>
    </svg>
  </DiagramFrame>
</template>
