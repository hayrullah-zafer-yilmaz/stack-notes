<template>
  <DiagramFrame caption="Tek GPU'ya sığmayan bir model iki yönde kesilebilir. Katmanlar arası bölmede (ardışık düzen paralelliği) her GPU art arda gelen katmanlardan bir grubu alır. Katman içi bölmede (tensör paralelliği) her GPU her katmanın matrislerinden bir dilim alır.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="lmo7-title lmo7-desc">
      <title id="lmo7-title">Model paralelliğinin iki yönü</title>
      <desc id="lmo7-desc">Solda dört renkli katmandan oluşan bir model. Sağ üstte dört GPU'nun her biri tek bir katmanı tutar ve aralarında sağa doğru oklar vardır. Sağ altta dört GPU'nun her biri her katmanın dörtte birlik dilimini tutar; altta çift yönlü bir ok her katmandaki iletişimi gösterir.</desc>
      <defs>
        <marker id="lmo7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmo7-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="90" y="22">Model</text>
      <text class="t-xs t-muted" x="90" y="40">tek GPU'ya sığmıyor</text>
      <rect class="n-accent" x="30" y="100" width="120" height="26" rx="4" />
      <text class="t-sm t-on-accent" x="90" y="113">katman K1</text>
      <rect class="n-info" x="30" y="134" width="120" height="26" rx="4" />
      <text class="t-sm t-on-info" x="90" y="147">katman K2</text>
      <rect class="n-tip" x="30" y="168" width="120" height="26" rx="4" />
      <text class="t-sm t-on-tip" x="90" y="181">katman K3</text>
      <rect class="n-warn" x="30" y="202" width="120" height="26" rx="4" />
      <text class="t-sm t-on-warn" x="90" y="215">katman K4</text>
      <path class="l" d="M150 167 H172 M172 88 V238" />
      <path class="l" d="M172 88 H186" marker-end="url(#lmo7-ah)" />
      <path class="l" d="M172 238 H186" marker-end="url(#lmo7-ah)" />
      <text class="t-sm t-b t-start" x="190" y="28">Katmanlar arası: her GPU bir katman grubu (ardışık düzen)</text>
      <rect class="n-plain" x="190" y="42" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="247.5" y="54">GPU 0</text>
      <rect class="n-accent" x="200" y="64" width="95" height="12" rx="3" />
      <rect class="n-ghost" x="200" y="80" width="95" height="12" rx="3" />
      <rect class="n-ghost" x="200" y="96" width="95" height="12" rx="3" />
      <rect class="n-ghost" x="200" y="112" width="95" height="12" rx="3" />
      <path class="l" d="M305 88 H316" marker-end="url(#lmo7-ah)" />
      <rect class="n-plain" x="320" y="42" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="377.5" y="54">GPU 1</text>
      <rect class="n-ghost" x="330" y="64" width="95" height="12" rx="3" />
      <rect class="n-info" x="330" y="80" width="95" height="12" rx="3" />
      <rect class="n-ghost" x="330" y="96" width="95" height="12" rx="3" />
      <rect class="n-ghost" x="330" y="112" width="95" height="12" rx="3" />
      <path class="l" d="M435 88 H446" marker-end="url(#lmo7-ah)" />
      <rect class="n-plain" x="450" y="42" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="507.5" y="54">GPU 2</text>
      <rect class="n-ghost" x="460" y="64" width="95" height="12" rx="3" />
      <rect class="n-ghost" x="460" y="80" width="95" height="12" rx="3" />
      <rect class="n-tip" x="460" y="96" width="95" height="12" rx="3" />
      <rect class="n-ghost" x="460" y="112" width="95" height="12" rx="3" />
      <path class="l" d="M565 88 H576" marker-end="url(#lmo7-ah)" />
      <rect class="n-plain" x="580" y="42" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="637.5" y="54">GPU 3</text>
      <rect class="n-ghost" x="590" y="64" width="95" height="12" rx="3" />
      <rect class="n-ghost" x="590" y="80" width="95" height="12" rx="3" />
      <rect class="n-ghost" x="590" y="96" width="95" height="12" rx="3" />
      <rect class="n-warn" x="590" y="112" width="95" height="12" rx="3" />

      <text class="t-sm t-b t-start" x="190" y="178">Katman içi: her GPU her katmanın bir dilimi (tensör)</text>
      <rect class="n-plain" x="190" y="192" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="247.5" y="204">GPU 0</text>
      <rect class="n-ghost" x="200" y="214" width="95" height="12" rx="3" />
      <rect class="n-accent" x="200" y="214" width="23.8" height="12" rx="3" />
      <rect class="n-ghost" x="200" y="230" width="95" height="12" rx="3" />
      <rect class="n-info" x="200" y="230" width="23.8" height="12" rx="3" />
      <rect class="n-ghost" x="200" y="246" width="95" height="12" rx="3" />
      <rect class="n-tip" x="200" y="246" width="23.8" height="12" rx="3" />
      <rect class="n-ghost" x="200" y="262" width="95" height="12" rx="3" />
      <rect class="n-warn" x="200" y="262" width="23.8" height="12" rx="3" />
      <rect class="n-plain" x="320" y="192" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="377.5" y="204">GPU 1</text>
      <rect class="n-ghost" x="330" y="214" width="95" height="12" rx="3" />
      <rect class="n-accent" x="353.8" y="214" width="23.8" height="12" rx="3" />
      <rect class="n-ghost" x="330" y="230" width="95" height="12" rx="3" />
      <rect class="n-info" x="353.8" y="230" width="23.8" height="12" rx="3" />
      <rect class="n-ghost" x="330" y="246" width="95" height="12" rx="3" />
      <rect class="n-tip" x="353.8" y="246" width="23.8" height="12" rx="3" />
      <rect class="n-ghost" x="330" y="262" width="95" height="12" rx="3" />
      <rect class="n-warn" x="353.8" y="262" width="23.8" height="12" rx="3" />
      <rect class="n-plain" x="450" y="192" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="507.5" y="204">GPU 2</text>
      <rect class="n-ghost" x="460" y="214" width="95" height="12" rx="3" />
      <rect class="n-accent" x="507.5" y="214" width="23.8" height="12" rx="3" />
      <rect class="n-ghost" x="460" y="230" width="95" height="12" rx="3" />
      <rect class="n-info" x="507.5" y="230" width="23.8" height="12" rx="3" />
      <rect class="n-ghost" x="460" y="246" width="95" height="12" rx="3" />
      <rect class="n-tip" x="507.5" y="246" width="23.8" height="12" rx="3" />
      <rect class="n-ghost" x="460" y="262" width="95" height="12" rx="3" />
      <rect class="n-warn" x="507.5" y="262" width="23.8" height="12" rx="3" />
      <rect class="n-plain" x="580" y="192" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="637.5" y="204">GPU 3</text>
      <rect class="n-ghost" x="590" y="214" width="95" height="12" rx="3" />
      <rect class="n-accent" x="661.2" y="214" width="23.8" height="12" rx="3" />
      <rect class="n-ghost" x="590" y="230" width="95" height="12" rx="3" />
      <rect class="n-info" x="661.2" y="230" width="23.8" height="12" rx="3" />
      <rect class="n-ghost" x="590" y="246" width="95" height="12" rx="3" />
      <rect class="n-tip" x="661.2" y="246" width="23.8" height="12" rx="3" />
      <rect class="n-ghost" x="590" y="262" width="95" height="12" rx="3" />
      <rect class="n-warn" x="661.2" y="262" width="23.8" height="12" rx="3" />

      <text class="t-xs t-muted" x="445" y="152">iletişim: yalnızca sınırlarda aktivasyon aktarılır, GPU'lar sırayla çalışır</text>
      <path class="l-accent l-dash" d="M247 298 H637" marker-end="url(#lmo7-ah-accent)" marker-start="url(#lmo7-ah-accent)" />
      <text class="t-xs t-accent" x="445" y="314">iletişim: her katmanda bütün GPU'lar sonuçlarını birleştirir</text>
    </svg>
  </DiagramFrame>
</template>
