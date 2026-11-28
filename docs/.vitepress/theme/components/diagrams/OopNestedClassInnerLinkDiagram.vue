<template>
  <DiagramFrame caption="Bellekteki nesneler. Solda C#: Gezgin nesnesi yalnızca kendi alanlarını tutar ve bir Dugum nesnesini gösterir; Kuyruk nesnesine bir bağı yoktur. Sağda Java: Ekran iç sınıfının nesnesi, derleyicinin eklediği gizli this$0 alanıyla kendi Kasa nesnesini gösterir. Statik iç içe sınıf Ayar'ın nesnesinin dış nesneye bağı yoktur.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="c315b-title c315b-desc">
      <title id="c315b-title">C# iç içe sınıfı ve Java iç sınıfı: dış nesneye bağ</title>
      <desc id="c315b-desc">İki bölme. Sol bölmede Kuyruk nesnesinden _bas oku, Gezgin nesnesinden _sonraki oku aynı Dugum nesnesine gidiyor; Gezgin ile Kuyruk arasında ok yok. Sağ bölmede Ekran nesnesinden Kasa nesnesine this$0 adlı gizli alanı gösteren bir ok çıkıyor; yanında oku olmayan bir Ayar nesnesi duruyor.</desc>
      <defs>
        <marker id="c315b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c315b-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="180" y="24">C#: iç içe sınıf</text>
      <text class="t-sm t-b" x="540" y="24">Java: iç sınıf</text>
      <path class="l l-thin l-dash" d="M360 40 V280" />

      <rect class="n-accent" x="30" y="56" width="140" height="52" rx="6" />
      <text class="t-sm t-on-accent" x="100" y="74">Kuyruk nesnesi</text>
      <text class="t-xs t-mono t-on-accent" x="100" y="94">_bas, _son</text>

      <rect class="n-info" x="200" y="120" width="130" height="52" rx="6" />
      <text class="t-sm t-on-info" x="265" y="138">Dugum nesnesi</text>
      <text class="t-xs t-mono t-on-info" x="265" y="158">Deger = Mert</text>

      <rect class="n" x="30" y="184" width="140" height="52" rx="6" />
      <text class="t-sm" x="100" y="202">Gezgin nesnesi</text>
      <text class="t-xs t-mono" x="100" y="222">_sonraki</text>

      <path class="l" d="M170 82 H265 V116" marker-end="url(#c315b-ah)" />
      <text class="t-xs t-mono" x="218" y="72">_bas</text>
      <path class="l" d="M170 210 H265 V176" marker-end="url(#c315b-ah)" />
      <text class="t-xs t-mono" x="218" y="224">_sonraki</text>

      <text class="t-xs t-muted" x="100" y="136">dış nesneye bağ yok;</text>
      <text class="t-xs t-muted" x="100" y="152">gerekirse yapıcıdan verilir</text>
      <text class="t-xs t-muted" x="180" y="266">Gezgin yalnızca kendi alanlarını tutar</text>

      <rect class="n-accent" x="390" y="56" width="140" height="52" rx="6" />
      <text class="t-sm t-on-accent" x="460" y="74">Kasa nesnesi</text>
      <text class="t-xs t-mono t-on-accent" x="460" y="94">ad = Kasa 1</text>

      <rect class="n" x="390" y="184" width="140" height="52" rx="6" />
      <text class="t-sm" x="460" y="202">Ekran nesnesi</text>
      <text class="t-xs t-mono" x="460" y="222">this$0</text>

      <path class="l-accent" d="M460 184 V112" marker-end="url(#c315b-aha)" />
      <text class="t-xs t-accent t-start" x="470" y="148">gizli alan: this$0</text>

      <rect class="n-plain" x="560" y="184" width="140" height="52" rx="6" />
      <text class="t-sm" x="630" y="202">Ayar nesnesi</text>
      <text class="t-xs" x="630" y="222">static: bağ yok</text>

      <text class="t-xs t-warn" x="540" y="266">Ekran yaşadıkça Kasa da bellekte kalır</text>
    </svg>
  </DiagramFrame>
</template>
