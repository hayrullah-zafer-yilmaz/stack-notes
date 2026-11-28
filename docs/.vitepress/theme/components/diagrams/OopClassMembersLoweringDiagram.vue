<template>
  <DiagramFrame caption="Sicaklik sınıfının üyeleri, C# kaynak kodunda ve derlemenin tür bilgisinde. Özellik, dizinleyici, olay, operatör ve sonlandırıcı, derleyici tarafından özel adlı metotlara çevrilir; yapıcılar .ctor ve .cctor adını alır; sabit, değeri derlemeye yazılmış bir alandır. Sağdaki adlar, programın yansıma ile yazdırdığı gerçek adlardır.">
    <svg viewBox="0 0 720 326" role="img" aria-labelledby="c303b-title c303b-desc">
      <title id="c303b-title">Kaynak koddaki üyeler ve derleyicinin ürettiği karşılıkları</title>
      <desc id="c303b-desc">Solda sekiz satırda kaynak koddaki üyeler, sağda okla bağlanan karşılıkları: Derece özelliği get_Derece metoduna, dizinleyici get_Item metoduna ve Item özelliğine, Degisti olayı add_Degisti ve remove_Degisti metotlarına ve gizli bir alana, operatör artı op_Addition statik metoduna, sonlandırıcı Finalize metoduna, yapıcı .ctor'a, statik yapıcı .cctor'a, sabit ise MutlakSifir alanına dönüşür.</desc>
      <defs>
        <marker id="c303b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="170" y="20">C# kaynak kodunda</text>
      <text class="t-sm t-b" x="550" y="20">derlemenin tür bilgisinde</text>

      <rect class="n" x="20" y="36" width="300" height="28" rx="5" />
      <text class="t-xs t-mono" x="170" y="50">double Derece =&gt; _derece;</text>
      <rect class="n" x="20" y="70" width="300" height="28" rx="5" />
      <text class="t-xs t-mono" x="170" y="84">double this[string birim]</text>
      <rect class="n" x="20" y="104" width="300" height="28" rx="5" />
      <text class="t-xs t-mono" x="170" y="118">event EventHandler? Degisti;</text>
      <rect class="n" x="20" y="138" width="300" height="28" rx="5" />
      <text class="t-xs t-mono" x="170" y="152">operator +(Sicaklik s, double fark)</text>
      <rect class="n" x="20" y="172" width="300" height="28" rx="5" />
      <text class="t-xs t-mono" x="170" y="186">~Sicaklik() { }</text>
      <rect class="n" x="20" y="206" width="300" height="28" rx="5" />
      <text class="t-xs t-mono" x="170" y="220">public Sicaklik(double derece)</text>
      <rect class="n" x="20" y="240" width="300" height="28" rx="5" />
      <text class="t-xs t-mono" x="170" y="254">static Sicaklik() { }</text>
      <rect class="n" x="20" y="274" width="300" height="28" rx="5" />
      <text class="t-xs t-mono" x="170" y="288">const double MutlakSifir</text>

      <path class="l" d="M320 50 H396" marker-end="url(#c303b-ah)" />
      <path class="l" d="M320 84 H396" marker-end="url(#c303b-ah)" />
      <path class="l" d="M320 118 H396" marker-end="url(#c303b-ah)" />
      <path class="l" d="M320 152 H396" marker-end="url(#c303b-ah)" />
      <path class="l" d="M320 186 H396" marker-end="url(#c303b-ah)" />
      <path class="l" d="M320 220 H396" marker-end="url(#c303b-ah)" />
      <path class="l" d="M320 254 H396" marker-end="url(#c303b-ah)" />
      <path class="l" d="M320 288 H396" marker-end="url(#c303b-ah)" />

      <rect class="n-tip" x="400" y="36" width="300" height="28" rx="5" />
      <text class="t-xs t-mono t-on-tip" x="550" y="50">get_Derece() + özellik Derece</text>
      <rect class="n-tip" x="400" y="70" width="300" height="28" rx="5" />
      <text class="t-xs t-mono t-on-tip" x="550" y="84">get_Item(String) + özellik Item</text>
      <rect class="n-tip" x="400" y="104" width="300" height="28" rx="5" />
      <text class="t-xs t-mono t-on-tip" x="550" y="118">add_Degisti(), remove_Degisti() + alan</text>
      <rect class="n-tip" x="400" y="138" width="300" height="28" rx="5" />
      <text class="t-xs t-mono t-on-tip" x="550" y="152">static op_Addition(...)</text>
      <rect class="n-tip" x="400" y="172" width="300" height="28" rx="5" />
      <text class="t-xs t-mono t-on-tip" x="550" y="186">Finalize()</text>
      <rect class="n-warn" x="400" y="206" width="300" height="28" rx="5" />
      <text class="t-xs t-mono t-on-warn" x="550" y="220">.ctor</text>
      <rect class="n-warn" x="400" y="240" width="300" height="28" rx="5" />
      <text class="t-xs t-mono t-on-warn" x="550" y="254">.cctor</text>
      <rect class="n-info" x="400" y="274" width="300" height="28" rx="5" />
      <text class="t-xs t-mono t-on-info" x="550" y="288">alan MutlakSifir</text>
    </svg>
  </DiagramFrame>
</template>
