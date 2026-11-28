<template>
  <DiagramFrame caption="Solda sealed override: EpostaBildirimi, Bicimle metodunu ezip mühürler. Ondan türeyen KampanyaEpostasi yine de var olabilir ve Kanal özelliğini ezebilir, ama Bicimle'yi ezemez (CS0239). SmsBildirimi aynı metodu kendisi ezebilir, çünkü mühür yalnızca EpostaBildirimi'nin altındaki dal için geçerlidir. Sağda sealed class: Para'dan hiçbir sınıf türetilemez (CS0509).">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="c317a-title c317a-desc">
      <title id="c317a-title">sealed override ve sealed class</title>
      <desc id="c317a-desc">Sol bölmede bir kalıtım ağacı var: en üstte abstract Bildirim, altında SmsBildirimi ve sealed override Bicimle yazan EpostaBildirimi, onun altında KampanyaEpostasi. KampanyaEpostasi'nin yanında Kanal'ı ezebileceği, Bicimle'yi ise CS0239 hatasıyla ezemeyeceği yazıyor. Sağ bölmede sealed class Para kutusu ve ondan türemeye çalışan, kesik çizgili, CS0509 hatası alan YabanciPara kutusu var.</desc>
      <defs>
        <marker id="c317a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c317a-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="245" y="20">sealed override</text>

      <rect class="n-strong" x="160" y="40" width="180" height="52" rx="6" />
      <text class="t-xs t-mono" x="250" y="58">abstract class Bildirim</text>
      <text class="t-xs t-mono" x="250" y="78">virtual Bicimle()</text>

      <path class="l" d="M110 140 V116 H230 V96" marker-end="url(#c317a-ah)" />
      <path class="l" d="M370 140 V116 H270 V96" marker-end="url(#c317a-ah)" />

      <rect class="n" x="20" y="140" width="180" height="52" rx="6" />
      <text class="t-sm t-mono" x="110" y="158">SmsBildirimi</text>
      <text class="t-xs" x="110" y="178">Bicimle'yi ezebilir</text>

      <rect class="n-accent" x="270" y="140" width="200" height="52" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="370" y="158">EpostaBildirimi</text>
      <text class="t-xs t-mono t-on-accent" x="370" y="178">sealed override Bicimle</text>

      <path class="l" d="M370 240 V196" marker-end="url(#c317a-ah)" />

      <rect class="n" x="270" y="240" width="200" height="52" rx="6" />
      <text class="t-sm t-mono" x="370" y="258">KampanyaEpostasi</text>
      <text class="t-xs" x="370" y="278">türeyebilir</text>

      <text class="t-xs t-tip t-end" x="260" y="256">Kanal'ı ezebilir</text>
      <text class="t-xs t-danger t-end" x="260" y="278">Bicimle'yi ezemez: CS0239</text>

      <path class="l l-thin l-dash" d="M490 30 V296" />

      <text class="t-sm t-b" x="600" y="20">sealed class</text>
      <rect class="n-accent" x="520" y="60" width="160" height="52" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="600" y="86">sealed class Para</text>

      <path class="l-danger l-dash" d="M600 200 V116" marker-end="url(#c317a-ahd)" />
      <text class="t-xs t-danger t-start" x="610" y="158">türetilemez</text>

      <rect class="n-ghost" x="520" y="200" width="160" height="52" rx="6" />
      <text class="t-sm t-mono t-muted" x="600" y="218">YabanciPara</text>
      <text class="t-xs t-danger" x="600" y="238">CS0509</text>
    </svg>
  </DiagramFrame>
</template>
