<template>
  <DiagramFrame caption="readonly bir referans alanı neyi kilitler? Alanın başka bir listeyi göstermesi derleme anında engellenir. Ama alanın gösterdiği listenin içeriği değiştirilebilir; listeyi dışarı veren bir özellik varsa, dışarıdaki kod da onu boşaltabilir.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="opd9-title opd9-desc">
      <title id="opd9-title">readonly referans alanı ve gösterdiği liste</title>
      <desc id="opd9-desc">Solda sinif nesnesinin içinde readonly _ogrenciler alanı var. Bu alandan sağdaki List nesnesine referans kilitli yazan bir ok gidiyor; listede Ayşe ve Mert var. Alandan sağ üstteki başka bir liste kutusuna giden kesikli kırmızı ok CS0191 hatasıyla reddediliyor. Sol altta sinif.Ogrenciler.Clear() çağrısı derleniyor ve okla listeye ulaşıp içeriğini değiştiriyor.</desc>
      <defs>
        <marker id="opd9-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opd9-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opd9-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="70" width="260" height="110" rx="8" />
      <text class="t-sm t-b" x="150" y="92">sinif nesnesi</text>
      <rect class="n-accent" x="40" y="110" width="220" height="50" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="150" y="135">readonly _ogrenciler</text>

      <rect class="n-ghost" x="430" y="16" width="270" height="52" rx="6" />
      <text class="t-xs t-muted" x="565" y="42">başka bir liste</text>

      <rect class="n-info" x="430" y="100" width="270" height="90" rx="6" />
      <text class="t-sm t-b t-on-info" x="565" y="122">List&lt;string&gt; nesnesi</text>
      <text class="t-xs t-mono t-on-info" x="565" y="148">Ayşe, Mert</text>
      <text class="t-xs t-on-info" x="565" y="172">içerik değişebilir</text>

      <path class="l-accent" d="M260 145 H426" marker-end="url(#opd9-aha)" />
      <text class="t-xs t-accent" x="345" y="160">referans kilitli</text>

      <path class="l-danger l-dash" d="M260 122 C340 122 350 42 426 42" marker-end="url(#opd9-ahd)" />
      <text class="t-xs t-danger t-start" x="290" y="28">✗ yeniden atama: CS0191</text>

      <rect class="n-warn" x="20" y="208" width="260" height="56" rx="6" />
      <text class="t-xs t-mono t-on-warn" x="150" y="228">sinif.Ogrenciler.Clear()</text>
      <text class="t-xs t-on-warn" x="150" y="250">derlenir: liste boşalır</text>

      <path class="l-warn" d="M280 236 H500 V194" marker-end="url(#opd9-ahw)" />
    </svg>
  </DiagramFrame>
</template>
