<template>
  <DiagramFrame caption="Temizlik ne zaman yapılır? C++ yıkıcısı ve C# using ile çağrılan Dispose, nesnenin kapsamı bittiği anda çalışır; temizlik belirlenimcidir. C# sonlandırıcısı ise çöp toplayıcı ne zaman çalışırsa o zaman çalışır; .NET 5 ve sonrasında program kapanırken hiç çalışmayabilir.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="ope5-title ope5-desc">
      <title id="ope5-title">C++ yıkıcısı, C# Dispose ve C# sonlandırıcısının zamanlaması</title>
      <desc id="ope5-desc">Üç yatay zaman çizgisi. Hepsinde nesne solda oluşturuluyor ve ortadaki kesikli çizgide kapsam bitiyor. C++ yıkıcısı ve C# using ile Dispose bu çizgide hemen çalışıyor. C# sonlandırıcısında nesne kapsam bitince yalnızca erişilemez oluyor; sonlandırıcı daha sağda, çöp toplayıcı çalışırsa çalışıyor, belki hiç çalışmıyor.</desc>
      <defs>
        <marker id="ope5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="220" y="24">nesne oluşturulur</text>
      <text class="t-xs t-b" x="400" y="24">kapsam biter</text>
      <path class="l l-thin l-dash" d="M400 36 V236" />

      <text class="t-sm t-b t-start" x="20" y="70">C++ yıkıcısı</text>
      <path class="l l-thin" d="M190 70 H700" />
      <circle class="dot" cx="220" cy="70" r="6" />
      <circle class="dot-accent" cx="400" cy="70" r="7" />
      <text class="t-xs t-accent t-start" x="414" y="88">yıkıcı hemen çalışır</text>

      <text class="t-sm t-b t-start" x="20" y="140">C# using + Dispose</text>
      <path class="l l-thin" d="M190 140 H700" />
      <circle class="dot" cx="220" cy="140" r="6" />
      <circle class="dot-accent" cx="400" cy="140" r="7" />
      <text class="t-xs t-accent t-start" x="414" y="158">Dispose hemen çalışır</text>

      <text class="t-sm t-b t-start" x="20" y="210">C# sonlandırıcısı</text>
      <path class="l l-thin" d="M190 210 H400" />
      <path class="l-warn l-dash" d="M400 210 H700" />
      <circle class="dot" cx="220" cy="210" r="6" />
      <circle class="dot" cx="400" cy="210" r="6" />
      <text class="t-xs t-muted t-start" x="414" y="228">yalnızca erişilemez olur</text>
      <rect class="n-warn" x="560" y="192" width="120" height="36" rx="6" />
      <text class="t-xs t-on-warn" x="620" y="210">GC çalışırsa, belki</text>

      <path class="l-axis" d="M190 256 H696" marker-end="url(#ope5-ah)" />
      <text class="t-xs t-muted t-start" x="20" y="256">zaman</text>
    </svg>
  </DiagramFrame>
</template>
