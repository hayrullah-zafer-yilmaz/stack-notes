<template>
  <DiagramFrame caption="Sekil türünde bir değişken aslında bir Daire nesnesini gösteriyor. Kopyalama yapıcısı new Sekil(sekil) her zaman kendi sınıfından, yani Sekil'den bir nesne üretir; Daire'ye ait Yaricap kaybolur. Sanal Kopyala metodu ise MemberwiseClone ile asıl nesnenin çalışma anındaki türünden bir kopya üretir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c405b-title c405b-desc">
      <title id="c405b-title">Kopyadan hangi tür çıkar?</title>
      <desc id="c405b-desc">Üstte Sekil türündeki sekil değişkeni bir Daire nesnesini gösteriyor. Soldaki kol new Sekil(sekil) çağrısıyla yalnızca rengi olan bir Sekil nesnesine iniyor. Sağdaki kol sekil.Kopyala() çağrısıyla rengi ve yarıçapı olan bir Daire nesnesine iniyor.</desc>
      <defs>
        <marker id="c405b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c405b-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c405b-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="60" y="30" width="130" height="40" rx="6" />
      <text class="t-xs t-mono" x="125" y="54">Sekil sekil</text>
      <path class="l" d="M190 50 H246" marker-end="url(#c405b-ah)" />

      <rect class="n-accent" x="250" y="20" width="220" height="60" rx="8" />
      <text class="t-xs t-b t-on-accent" x="360" y="44">Daire nesnesi</text>
      <text class="t-xs t-mono t-on-accent" x="360" y="64">Renk = kırmızı, Yaricap = 3</text>

      <path class="l-danger" d="M320 80 L214 190" marker-end="url(#c405b-ahd)" />
      <text class="t-xs t-mono t-danger" x="170" y="138">new Sekil(sekil)</text>
      <path class="l-tip" d="M400 80 L506 190" marker-end="url(#c405b-aht)" />
      <text class="t-xs t-mono t-tip" x="566" y="138">sekil.Kopyala()</text>

      <rect class="n-danger" x="60" y="194" width="260" height="64" rx="8" />
      <text class="t-xs t-b t-on-danger" x="190" y="220">Sekil nesnesi</text>
      <text class="t-xs t-on-danger" x="190" y="242">Renk = kırmızı (Yaricap yok)</text>
      <text class="t-xs t-danger" x="190" y="284">yapıcının sınıfı çıkar</text>

      <rect class="n-tip" x="400" y="194" width="260" height="64" rx="8" />
      <text class="t-xs t-b t-on-tip" x="530" y="220">Daire nesnesi</text>
      <text class="t-xs t-mono t-on-tip" x="530" y="242">Renk = kırmızı, Yaricap = 3</text>
      <text class="t-xs t-tip" x="530" y="284">asılla aynı tür çıkar (MemberwiseClone)</text>
    </svg>
  </DiagramFrame>
</template>
