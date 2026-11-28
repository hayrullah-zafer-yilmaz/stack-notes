<template>
  <DiagramFrame caption="Kopyalama gecikmesi bir pencere açar: b5 liderde yazılmıştır ama izleyiciye henüz ulaşmamıştır. Bu pencerede izleyiciden okuyan bir arama b5'i bulamaz. Tutarlılık seviyesi, bu pencerede ne olacağını seçmektir: güçlü seviye beklemeyi ya da liderden okumayı, oturum seviyesi kendi yazmanızı görmeyi, nihai seviye ise hızlı ama belki eski bir cevabı kabul eder.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="vch6-title vch6-desc">
      <title id="vch6-title">Kopyalama gecikmesi ve tutarlılık seviyeleri</title>
      <desc id="vch6-desc">Zaman soldan sağa akar. Üst satır lider: b5 yazılır. Alt satır izleyici: b5 bir süre sonra uygulanır, aradaki süre sarı bir pencere olarak gösterilir. Pencerenin içindeki okuma b5'i bulamaz, pencereden sonraki okuma bulur. Altta üç kutu: güçlü, oturum ve nihai tutarlılık.</desc>
      <defs>
        <marker id="vch6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vch6-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vch6-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-end" x="120" y="60">Lider</text>
      <text class="t-sm t-b t-end" x="120" y="140">İzleyici</text>
      <path class="l-axis" d="M140 60 H690" marker-end="url(#vch6-ah)" />
      <path class="l-axis" d="M140 140 H690" marker-end="url(#vch6-ah)" />
      <text class="t-xs t-muted t-end" x="690" y="38">zaman →</text>

      <rect class="n-warn" x="220" y="124" width="220" height="32" rx="3" />
      <text class="t-xs t-on-warn" x="330" y="140">pencere: b5 burada görünmez</text>

      <circle class="dot-accent" cx="220" cy="60" r="7" />
      <text class="t-xs t-b" x="220" y="38">b5 yazıldı</text>
      <path class="l-accent l-dash" d="M226 66 L434 132" />
      <text class="t-xs t-accent t-start" x="300" y="76">kopyalama gecikmesi</text>
      <circle class="dot-accent" cx="440" cy="140" r="7" />
      <text class="t-xs t-b" x="470" y="112">b5 uygulandı</text>

      <path class="l-warn" d="M320 200 V162" marker-end="url(#vch6-ahw)" />
      <text class="t-xs t-warn" x="320" y="212">okuma → b5 yok</text>
      <path class="l-tip" d="M570 200 V150" marker-end="url(#vch6-aht)" />
      <text class="t-xs t-tip" x="570" y="212">okuma → b5 var</text>

      <rect class="n-info" x="15" y="240" width="222" height="70" rx="6" />
      <text class="t-sm t-b t-on-info" x="126" y="258">Güçlü</text>
      <text class="t-xs t-on-info" x="126" y="278">pencerede bekler ya da</text>
      <text class="t-xs t-on-info" x="126" y="294">liderden okur: yavaş, güncel</text>

      <rect class="n-info" x="249" y="240" width="222" height="70" rx="6" />
      <text class="t-sm t-b t-on-info" x="360" y="258">Oturum</text>
      <text class="t-xs t-on-info" x="360" y="278">kendi yazmanızı her zaman</text>
      <text class="t-xs t-on-info" x="360" y="294">görürsünüz, başkasınınkini değil</text>

      <rect class="n-info" x="483" y="240" width="222" height="70" rx="6" />
      <text class="t-sm t-b t-on-info" x="594" y="258">Nihai</text>
      <text class="t-xs t-on-info" x="594" y="278">pencerede eski sonuç dönebilir;</text>
      <text class="t-xs t-on-info" x="594" y="294">hızlı, sonunda herkes yetişir</text>
    </svg>
  </DiagramFrame>
</template>
