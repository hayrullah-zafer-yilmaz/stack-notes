<template>
  <DiagramFrame caption="Temsili bir HashSet. Solda karma kodları HashCode.Combine ile hesaplanır ve nesneler kovalara dağılır; bir arama tek bir kovaya bakar ve en fazla bir iki Equals çağırır. Sağda her nesnenin karma kodu 1'dir ve bütün nesneler aynı kovada uzun bir zincir oluşturur; yeni bir eleman eklemek zincirdeki her nesneyle Equals çağırmayı gerektirir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c403b-title c403b-desc">
      <title id="c403b-title">İyi dağılmış ve sabit karma kodunda HashSet kovaları</title>
      <desc id="c403b-desc">İki panel, her birinde altı kova. Sol panelde No 0'dan No 8'e kadar nesneler kovalara birer ikişer dağılmış. Sağ panelde beş kova boş, kova 1'de No 0, No 1, No 2 ve No 4999'a kadar uzanan bir zincir var.</desc>
      <defs>
        <marker id="c403b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c403b-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="10" y="10" width="340" height="280" rx="10" />
      <rect class="n-ghost" x="370" y="10" width="340" height="280" rx="10" />
      <text class="t-sm t-b t-tip" x="180" y="34">HashCode.Combine(No)</text>
      <text class="t-sm t-b t-danger" x="540" y="34">GetHashCode() =&gt; 1</text>

      <rect class="n-strong" x="24" y="56" width="64" height="26" rx="4" />
      <text class="t-xs" x="56" y="69">kova 0</text>
      <rect class="n-strong" x="24" y="90" width="64" height="26" rx="4" />
      <text class="t-xs" x="56" y="103">kova 1</text>
      <rect class="n-strong" x="24" y="124" width="64" height="26" rx="4" />
      <text class="t-xs" x="56" y="137">kova 2</text>
      <rect class="n-strong" x="24" y="158" width="64" height="26" rx="4" />
      <text class="t-xs" x="56" y="171">kova 3</text>
      <rect class="n-strong" x="24" y="192" width="64" height="26" rx="4" />
      <text class="t-xs" x="56" y="205">kova 4</text>
      <rect class="n-strong" x="24" y="226" width="64" height="26" rx="4" />
      <text class="t-xs" x="56" y="239">kova 5</text>

      <rect class="n-tip" x="104" y="57" width="52" height="24" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="130" y="69">No 0</text>
      <rect class="n-tip" x="168" y="57" width="52" height="24" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="194" y="69">No 6</text>
      <path class="l l-thin" d="M156 69 H166" marker-end="url(#c403b-ah)" />
      <rect class="n-tip" x="104" y="91" width="52" height="24" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="130" y="103">No 1</text>
      <rect class="n-tip" x="104" y="125" width="52" height="24" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="130" y="137">No 2</text>
      <rect class="n-tip" x="168" y="125" width="52" height="24" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="194" y="137">No 8</text>
      <path class="l l-thin" d="M156 137 H166" marker-end="url(#c403b-ah)" />
      <rect class="n-tip" x="104" y="159" width="52" height="24" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="130" y="171">No 3</text>
      <rect class="n-tip" x="104" y="193" width="52" height="24" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="130" y="205">No 4</text>
      <rect class="n-tip" x="104" y="227" width="52" height="24" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="130" y="239">No 5</text>
      <rect class="n-tip" x="168" y="227" width="52" height="24" rx="4" />
      <text class="t-xs t-mono t-on-tip" x="194" y="239">No 7</text>
      <path class="l l-thin" d="M156 239 H166" marker-end="url(#c403b-ah)" />

      <text class="t-xs t-muted" x="180" y="274">arama: tek kova, bir iki Equals</text>

      <rect class="n-strong" x="384" y="56" width="64" height="26" rx="4" />
      <text class="t-xs" x="416" y="69">kova 0</text>
      <rect class="n-strong" x="384" y="90" width="64" height="26" rx="4" />
      <text class="t-xs" x="416" y="103">kova 1</text>
      <rect class="n-strong" x="384" y="124" width="64" height="26" rx="4" />
      <text class="t-xs" x="416" y="137">kova 2</text>
      <rect class="n-strong" x="384" y="158" width="64" height="26" rx="4" />
      <text class="t-xs" x="416" y="171">kova 3</text>
      <rect class="n-strong" x="384" y="192" width="64" height="26" rx="4" />
      <text class="t-xs" x="416" y="205">kova 4</text>
      <rect class="n-strong" x="384" y="226" width="64" height="26" rx="4" />
      <text class="t-xs" x="416" y="239">kova 5</text>

      <rect class="n-danger" x="460" y="91" width="44" height="24" rx="4" />
      <text class="t-xs t-mono t-on-danger" x="482" y="103">No 0</text>
      <rect class="n-danger" x="514" y="91" width="44" height="24" rx="4" />
      <text class="t-xs t-mono t-on-danger" x="536" y="103">No 1</text>
      <rect class="n-danger" x="568" y="91" width="44" height="24" rx="4" />
      <text class="t-xs t-mono t-on-danger" x="590" y="103">No 2</text>
      <text class="t-sm t-danger" x="626" y="103">…</text>
      <rect class="n-danger" x="640" y="91" width="62" height="24" rx="4" />
      <text class="t-xs t-mono t-on-danger" x="671" y="103">No 4999</text>
      <path class="l-danger" d="M504 103 H512" marker-end="url(#c403b-ahd)" />
      <path class="l-danger" d="M558 103 H566" marker-end="url(#c403b-ahd)" />

      <text class="t-xs t-muted" x="560" y="171">öteki kovalar boş</text>
      <text class="t-xs t-danger" x="540" y="274">ekleme: zincirdeki herkesle Equals</text>
    </svg>
  </DiagramFrame>
</template>
