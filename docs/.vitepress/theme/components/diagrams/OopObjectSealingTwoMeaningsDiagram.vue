<template>
  <DiagramFrame caption="Mühürlemenin iki anlamı. Solda JavaScript'te Object.seal tek bir nesnenin özellik kümesini çalışma anında sabitler; aynı sınıftan üretilen başka bir nesne mühürsüz kalabilir. Sağda C#'ta sealed bir sınıftan başka sınıf türetilmesini derleme anında yasaklar; nesnelerin özellikleriyle ilgisi yoktur.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="c412c-title c412c-desc">
      <title id="c412c-title">Mühürlü nesne ve mühürlü sınıf</title>
      <desc id="c412c-desc">Sol panelde Kullanici sınıfından iki nesne üretiliyor: ayse mühürlü, mert mühürsüz. Sağ panelde sealed Para sınıfı var; altındaki YabanciPara sınıfından ona giden kesikli kırmızı ok CS0509 hatasıyla reddediliyor.</desc>
      <defs>
        <marker id="c412c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c412c-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="330" height="260" rx="10" />
      <rect class="n-ghost" x="370" y="10" width="330" height="260" rx="10" />
      <text class="t-sm t-b" x="185" y="36">Mühürlü nesne (JavaScript)</text>
      <text class="t-sm t-b" x="535" y="36">Mühürlü sınıf (C# sealed)</text>

      <rect class="n-strong" x="110" y="54" width="150" height="40" rx="6" />
      <text class="t-xs t-mono" x="185" y="78">class Kullanici</text>
      <path class="l l-thin l-dash" d="M160 94 L110 136" marker-end="url(#c412c-ah)" />
      <path class="l l-thin l-dash" d="M210 94 L260 136" marker-end="url(#c412c-ah)" />
      <rect class="n-tip" x="36" y="140" width="140" height="72" rx="6" />
      <text class="t-xs t-b t-on-tip" x="106" y="162">ayse</text>
      <text class="t-xs t-mono t-on-tip" x="106" y="182">Object.seal ✓</text>
      <text class="t-xs t-on-tip" x="106" y="200">ekleme yasak</text>
      <rect class="n" x="194" y="140" width="140" height="72" rx="6" />
      <text class="t-xs t-b" x="264" y="162">mert</text>
      <text class="t-xs t-mono" x="264" y="182">mühürsüz</text>
      <text class="t-xs" x="264" y="200">ekleme serbest</text>
      <text class="t-xs t-muted" x="185" y="248">çalışma anında, tek bir nesne</text>

      <rect class="n-accent" x="450" y="54" width="170" height="40" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="535" y="78">sealed class Para</text>
      <rect class="n-ghost" x="425" y="150" width="220" height="40" rx="6" />
      <text class="t-xs t-mono t-muted" x="535" y="174">class YabanciPara : Para</text>
      <path class="l-danger l-dash" d="M535 150 V98" marker-end="url(#c412c-ahd)" />
      <text class="t-xs t-danger t-start" x="545" y="128">✗ CS0509</text>
      <text class="t-xs t-muted" x="535" y="228">derleme anında, bütün bir tür</text>
      <text class="t-xs t-muted" x="535" y="248">nesnelerin özellikleriyle ilgisi yok</text>
    </svg>
  </DiagramFrame>
</template>
