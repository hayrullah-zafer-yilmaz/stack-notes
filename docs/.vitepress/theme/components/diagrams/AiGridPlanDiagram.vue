<template>
  <DiagramFrame caption="Hedef tabanlı ajanın ızgara dünyası. Dolgulu kareler duvardır, “şarj” yazan kare hedeftir. Solda genişlik öncelikli aramanın bulduğu 10 adımlık plan. Sağda aynı plan uygulanırken (3, 3) karesinde beklenmedik bir kutu çıkar; ajan haritasını düzeltir ve 12 adımlık yeni bir plan çıkarır.">
    <svg viewBox="0 0 720 360" role="img" aria-labelledby="yzh9-title yzh9-desc">
      <title id="yzh9-title">Izgara dünyasında plan ve yeniden plan</title>
      <desc id="yzh9-desc">Yan yana iki adet beşe beş ızgara vardır. İkisinde de sol üst köşede robot, sağ üst köşede şarj istasyonu ve aralarında bir duvar sütunu bulunur. Soldaki ızgarada plan sağa, aşağıya, sağa ve yukarıya giden bir çizgidir. Sağdaki ızgarada (3, 3) karesinde vurgulu bir kutu vardır; kesikli çizgi eski planın burada kesildiğini, düz çizgi ise en alt sıradan dolaşan yeni planı gösterir.</desc>
      <defs>
        <marker id="yzh9-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzh9-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="190" y="30">İlk plan: 10 adım</text>
      <text class="t-b" x="530" y="30">Kutu çıkınca yeni plan: 12 adım</text>
      <rect class="n-plain" x="60" y="50" width="52" height="52" />
      <rect class="n-plain" x="112" y="50" width="52" height="52" />
      <rect class="n-plain" x="164" y="50" width="52" height="52" />
      <rect class="n-strong" x="216" y="50" width="52" height="52" />
      <rect class="n-tip" x="268" y="50" width="52" height="52" />
      <rect class="n-plain" x="60" y="102" width="52" height="52" />
      <rect class="n-strong" x="112" y="102" width="52" height="52" />
      <rect class="n-plain" x="164" y="102" width="52" height="52" />
      <rect class="n-strong" x="216" y="102" width="52" height="52" />
      <rect class="n-plain" x="268" y="102" width="52" height="52" />
      <rect class="n-plain" x="60" y="154" width="52" height="52" />
      <rect class="n-strong" x="112" y="154" width="52" height="52" />
      <rect class="n-plain" x="164" y="154" width="52" height="52" />
      <rect class="n-strong" x="216" y="154" width="52" height="52" />
      <rect class="n-plain" x="268" y="154" width="52" height="52" />
      <rect class="n-plain" x="60" y="206" width="52" height="52" />
      <rect class="n-strong" x="112" y="206" width="52" height="52" />
      <rect class="n-plain" x="164" y="206" width="52" height="52" />
      <rect class="n-plain" x="216" y="206" width="52" height="52" />
      <rect class="n-plain" x="268" y="206" width="52" height="52" />
      <rect class="n-plain" x="60" y="258" width="52" height="52" />
      <rect class="n-plain" x="112" y="258" width="52" height="52" />
      <rect class="n-plain" x="164" y="258" width="52" height="52" />
      <rect class="n-plain" x="216" y="258" width="52" height="52" />
      <rect class="n-plain" x="268" y="258" width="52" height="52" />
      <text class="t-xs t-on-tip" x="294" y="66">şarj</text>
      <path class="l-accent" d="M86 76 H190 V232 H294 V96" marker-end="url(#yzh9-ah-accent)" />
      <circle class="dot-accent" cx="86" cy="76" r="10" />
      <rect class="n-plain" x="400" y="50" width="52" height="52" />
      <rect class="n-plain" x="452" y="50" width="52" height="52" />
      <rect class="n-plain" x="504" y="50" width="52" height="52" />
      <rect class="n-strong" x="556" y="50" width="52" height="52" />
      <rect class="n-tip" x="608" y="50" width="52" height="52" />
      <rect class="n-plain" x="400" y="102" width="52" height="52" />
      <rect class="n-strong" x="452" y="102" width="52" height="52" />
      <rect class="n-plain" x="504" y="102" width="52" height="52" />
      <rect class="n-strong" x="556" y="102" width="52" height="52" />
      <rect class="n-plain" x="608" y="102" width="52" height="52" />
      <rect class="n-plain" x="400" y="154" width="52" height="52" />
      <rect class="n-strong" x="452" y="154" width="52" height="52" />
      <rect class="n-plain" x="504" y="154" width="52" height="52" />
      <rect class="n-strong" x="556" y="154" width="52" height="52" />
      <rect class="n-plain" x="608" y="154" width="52" height="52" />
      <rect class="n-plain" x="400" y="206" width="52" height="52" />
      <rect class="n-strong" x="452" y="206" width="52" height="52" />
      <rect class="n-plain" x="504" y="206" width="52" height="52" />
      <rect class="n-danger" x="556" y="206" width="52" height="52" />
      <rect class="n-plain" x="608" y="206" width="52" height="52" />
      <rect class="n-plain" x="400" y="258" width="52" height="52" />
      <rect class="n-plain" x="452" y="258" width="52" height="52" />
      <rect class="n-plain" x="504" y="258" width="52" height="52" />
      <rect class="n-plain" x="556" y="258" width="52" height="52" />
      <rect class="n-plain" x="608" y="258" width="52" height="52" />
      <text class="t-xs t-on-tip" x="634" y="66">şarj</text>
      <text class="t-xs t-on-danger" x="582" y="232">kutu</text>
      <path class="l-danger l-dash" d="M530 232 H554" marker-end="url(#yzh9-ah-danger)" />
      <path class="l-accent" d="M426 76 H530 V284 H634 V96" marker-end="url(#yzh9-ah-accent)" />
      <circle class="dot-accent" cx="426" cy="76" r="10" />

      <circle class="dot-accent" cx="70" cy="336" r="7" />
      <text class="t-xs t-start" x="84" y="336">robot (başlangıç)</text>
      <rect class="n-strong" x="210" y="328" width="20" height="16" />
      <text class="t-xs t-start" x="238" y="336">duvar</text>
      <rect class="n-tip" x="300" y="328" width="20" height="16" />
      <text class="t-xs t-start" x="328" y="336">hedef</text>
      <path class="l-accent" d="M390 336 H420" />
      <text class="t-xs t-start" x="428" y="336">plan</text>
      <path class="l-danger l-dash" d="M480 336 H510" />
      <text class="t-xs t-start" x="518" y="336">bozulan plan</text>
    </svg>
  </DiagramFrame>
</template>
