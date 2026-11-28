<template>
  <DiagramFrame caption="Solda sınıf saati statik DateTime.Now ile kendisi okur; saat koda sabit bağlıdır ve bir test sabah dokuzu seçemez. Sağda sınıf saati yapıcıdan bir TimeProvider olarak alır. Uygulama gerçek saati veren TimeProvider.System'i, test ise her zaman aynı saati söyleyen SabitSaat'i verir. Sınıfın kodu iki durumda da aynıdır.">
    <svg viewBox="0 0 720 292" role="img" aria-labelledby="c310b-title c310b-desc">
      <title id="c310b-title">Gizli statik bağımlılık ile dışarıdan verilen TimeProvider</title>
      <desc id="c310b-desc">İki panel var. Sol panel, gizli bağımlılık: SabahKampanyasi sınıfının Fiyat metodu DateTime.Now'u okur; DateTime.Now statiktir ve gerçek saate sabit bağlıdır; testte saat seçilemez. Sağ panel, dışarıdan verilen bağımlılık: SabahKampanyasi yapıcıda TimeProvider alır; TimeProvider soyut bir sınıftır; uygulamada TimeProvider.System, testte SabitSaat(9) verilir.</desc>
      <defs>
        <marker id="c310b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="180" y="20">Gizli bağımlılık</text>
      <text class="t-sm t-b" x="540" y="20">Dışarıdan verilen bağımlılık</text>
      <path class="l l-thin l-dash" d="M360 8 V284" />

      <rect class="n-strong" x="16" y="40" width="328" height="56" rx="6" />
      <text class="t-sm t-mono t-b" x="180" y="60">SabahKampanyasi</text>
      <text class="t-xs t-mono" x="180" y="81">Fiyat(): DateTime.Now.Hour &lt; 12</text>
      <path class="l" d="M180 96 V128" marker-end="url(#c310b-ah)" />
      <rect class="n-warn" x="16" y="130" width="328" height="52" rx="6" />
      <text class="t-sm t-mono t-b t-on-warn" x="180" y="149">DateTime.Now</text>
      <text class="t-xs t-on-warn" x="180" y="168">statik; gerçek saate sabit bağlı</text>
      <path class="l" d="M180 182 V214" marker-end="url(#c310b-ah)" />
      <rect class="n-danger" x="16" y="216" width="328" height="52" rx="6" />
      <text class="t-xs t-b t-on-danger" x="180" y="235">test, saati 09 yapamaz</text>
      <text class="t-xs t-on-danger" x="180" y="254">sonuç testin çalıştığı saate bağlı</text>

      <rect class="n-strong" x="376" y="40" width="328" height="56" rx="6" />
      <text class="t-sm t-mono t-b" x="540" y="60">SabahKampanyasi</text>
      <text class="t-xs t-mono" x="540" y="81">yapıcı: TimeProvider saat</text>
      <path class="l" d="M540 96 V128" marker-end="url(#c310b-ah)" />
      <rect class="n-info" x="376" y="130" width="328" height="52" rx="6" />
      <text class="t-sm t-mono t-b t-on-info" x="540" y="149">TimeProvider</text>
      <text class="t-xs t-on-info" x="540" y="168">soyut sınıf, .NET 8</text>
      <path class="l" d="M540 182 V198 H456 V214" marker-end="url(#c310b-ah)" />
      <path class="l" d="M540 198 H624 V214" marker-end="url(#c310b-ah)" />
      <rect class="n-tip" x="376" y="216" width="160" height="52" rx="6" />
      <text class="t-xs t-mono t-b t-on-tip" x="456" y="235">TimeProvider.System</text>
      <text class="t-xs t-on-tip" x="456" y="254">uygulamada</text>
      <rect class="n-tip" x="544" y="216" width="160" height="52" rx="6" />
      <text class="t-xs t-mono t-b t-on-tip" x="624" y="235">SabitSaat(9)</text>
      <text class="t-xs t-on-tip" x="624" y="254">testte</text>
    </svg>
  </DiagramFrame>
</template>
