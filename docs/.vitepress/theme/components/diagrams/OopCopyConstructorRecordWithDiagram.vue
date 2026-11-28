<template>
  <DiagramFrame caption="Bir kaydın with ifadesi dört adımda çalışır: derleyicinin ürettiği sanal klon metodu çağrılır, o da kopyalama yapıcısını çağırır, en son with listesindeki değerler init erişimcileriyle yazılır. Kopyalama yapıcısı alan başlatıcılarını çalıştırmaz; elle yazarsanız 3. adımda sizin yapıcınız çalışır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="c505c-title c505c-desc">
      <title id="c505c-title">with ifadesinin adımları</title>
      <desc id="c505c-desc">Soldan sağa dört kutu: 1. with ifadesi, 2. sanal klon metodu Clone, 3. kopyalama yapıcısı Belge(Belge kaynak), alan başlatıcıları çalışmaz, 4. with listesindeki init atamaları. Son kutudan çıkan ok, altta Baslik değeri Rapor (kopya) ve No değeri 2 olan yeni Belge nesnesine gidiyor.</desc>
      <defs>
        <marker id="c505c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="36" width="152" height="84" rx="8" />
      <text class="t-xs t-b" x="96" y="56">1. with ifadesi</text>
      <text class="t-xs t-mono" x="96" y="80">taslak with</text>
      <text class="t-xs t-mono" x="96" y="98">{ Baslik = ... }</text>

      <rect class="n-info" x="196" y="36" width="152" height="84" rx="8" />
      <text class="t-xs t-b t-on-info" x="272" y="56">2. klon metodu</text>
      <text class="t-xs t-mono t-on-info" x="272" y="80">&lt;Clone&gt;$()</text>
      <text class="t-xs t-on-info" x="272" y="98">sanal: gerçek tür</text>

      <rect class="n-accent" x="372" y="36" width="152" height="84" rx="8" />
      <text class="t-xs t-b t-on-accent" x="448" y="56">3. kopyalama yapıcısı</text>
      <text class="t-xs t-mono t-on-accent" x="448" y="80">Belge(Belge kaynak)</text>
      <text class="t-xs t-on-accent" x="448" y="98">başlatıcılar çalışmaz</text>

      <rect class="n-tip" x="548" y="36" width="152" height="84" rx="8" />
      <text class="t-xs t-b t-on-tip" x="624" y="56">4. init atamaları</text>
      <text class="t-xs t-mono t-on-tip" x="624" y="80">Baslik = ...</text>
      <text class="t-xs t-on-tip" x="624" y="98">with listesinden</text>

      <path class="l" d="M172 78 L193 78" marker-end="url(#c505c-ah)" />
      <path class="l" d="M348 78 L369 78" marker-end="url(#c505c-ah)" />
      <path class="l" d="M524 78 L545 78" marker-end="url(#c505c-ah)" />

      <rect class="n-plain" x="180" y="156" width="340" height="52" rx="8" />
      <text class="t-xs t-b" x="350" y="173">yeni nesne</text>
      <text class="t-xs t-mono" x="350" y="192">Belge { Baslik = Rapor (kopya), No = 2 }</text>

      <path class="l" d="M624 120 L624 182 L523 182" marker-end="url(#c505c-ah)" />

      <text class="t-xs t-muted" x="360" y="234">Elle yazılan kopyalama yapıcısı 3. adımda derleyicinin yapıcısının yerini alır</text>
    </svg>
  </DiagramFrame>
</template>
