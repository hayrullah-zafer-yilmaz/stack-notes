<template>
  <DiagramFrame caption="Ajan ile ortam arasındaki döngü: ortam, algılayıcılar üzerinden ajana bir algı gönderir. Ajan programı bu algıya bakıp bir eylem seçer, eyleyiciler de eylemi ortamda uygular. Eylem ortamı değiştirir ve döngü bir sonraki algıyla yeniden başlar.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="yzg1-title yzg1-desc">
      <title id="yzg1-title">Algıla, karar ver, eyle döngüsü</title>
      <desc id="yzg1-desc">Solda kesikli çerçeveli ajan kutusu vardır. İçinde yukarıdan aşağı algılayıcılar, ajan programı ve eyleyiciler sıralanır. Sağda ortam kutusu durur. Ortamdan algılayıcılara giden ok algıyı, eyleyicilerden ortama giden ok eylemi gösterir.</desc>
      <defs>
        <marker id="yzg1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzg1-ah-info" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzg1-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="30" y="20" width="300" height="270" rx="8" />
      <text class="t-lg" x="180" y="40">Ajan</text>

      <rect class="n-info" x="60" y="58" width="240" height="54" rx="6" />
      <text class="t-b t-on-info" x="180" y="77">Algılayıcılar (sensörler)</text>
      <text class="t-xs t-on-info" x="180" y="96">kamera, mikrofon, termometre</text>

      <rect class="n-accent" x="60" y="136" width="240" height="60" rx="6" />
      <text class="t-b t-on-accent" x="180" y="157">Ajan programı</text>
      <text class="t-sm t-on-accent" x="180" y="177">algıya bakıp eylem seçer</text>

      <rect class="n-tip" x="60" y="220" width="240" height="54" rx="6" />
      <text class="t-b t-on-tip" x="180" y="239">Eyleyiciler</text>
      <text class="t-xs t-on-tip" x="180" y="258">motor, hoparlör, ekran, röle</text>

      <path class="l" d="M180 112 V132" marker-end="url(#yzg1-ah)" />
      <path class="l" d="M180 196 V216" marker-end="url(#yzg1-ah)" />

      <rect class="n" x="440" y="20" width="250" height="270" rx="8" />
      <text class="t-lg" x="565" y="44">Ortam</text>
      <text class="t-sm t-muted" x="565" y="70">oda, yol, oyun tahtası,</text>
      <text class="t-sm t-muted" x="565" y="88">web sayfası, diğer ajanlar</text>

      <rect class="n-plain" x="470" y="130" width="190" height="62" rx="6" />
      <text class="t-b" x="565" y="151">Ortamın durumu</text>
      <text class="t-xs t-muted" x="565" y="172">ör. sıcaklık 18 °C</text>

      <path class="l-info" d="M440 85 H304" marker-end="url(#yzg1-ah-info)" />
      <text class="t-sm t-info" x="372" y="72">algı (percept)</text>

      <path class="l-tip" d="M300 247 H436" marker-end="url(#yzg1-ah-tip)" />
      <text class="t-sm t-tip" x="370" y="234">eylem (action)</text>

      <text class="t-xs t-muted" x="360" y="308">Döngü her adımda tekrarlanır: algıla → karar ver → eyle</text>
    </svg>
  </DiagramFrame>
</template>
