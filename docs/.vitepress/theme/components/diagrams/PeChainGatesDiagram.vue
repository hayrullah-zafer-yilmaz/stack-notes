<template>
  <DiagramFrame caption="İki adımlı bir prompt zinciri. Her adımın çıktısı bir sonraki adımın prompt'una girer, ama önce bir kapıdan geçer: kapı, çıktıyı kodla denetleyen küçük bir fonksiyondur. Kapıdan geçemeyen çıktı için adım, hatanın nedeni prompt'a eklenerek yeniden çalıştırılır. Deneme hakkı biterse zincir durur ve hata kaydedilir; yanlış bir çıktı sonraki adıma hiç ulaşmaz.">
    <svg viewBox="0 0 720 262" role="img" aria-labelledby="pef8-title pef8-desc">
      <title id="pef8-title">Kapılı bir prompt zinciri</title>
      <desc id="pef8-desc">Soldan sağa: e-posta, birinci adım olan bilgi çıkarma, birinci kapı, ikinci adım olan taslak yazma, ikinci kapı ve gönderme. Kapılardan aşağı inen oklar "yeniden dene" kutusuna gider; bu kutu hatayı prompt'a ekleyip adımı tekrarlar. Deneme hakkı biterse zincir durur ve hata kaydedilir.</desc>
      <defs>
        <marker id="pef8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="pef8-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="40" width="100" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="70" y="68">E-posta</text>

      <rect class="n-strong" x="150" y="40" width="130" height="56" rx="6" />
      <text class="t-sm t-b" x="215" y="60">1. Çıkar</text>
      <text class="t-xs t-muted" x="215" y="80">JSON üretir</text>

      <polygon class="n-warn" points="320,42 346,68 320,94 294,68" />
      <text class="t-xs t-on-warn" x="320" y="68">kapı</text>

      <rect class="n-strong" x="370" y="40" width="130" height="56" rx="6" />
      <text class="t-sm t-b" x="435" y="60">2. Taslak</text>
      <text class="t-xs t-muted" x="435" y="80">cevap yazar</text>

      <polygon class="n-warn" points="540,42 566,68 540,94 514,68" />
      <text class="t-xs t-on-warn" x="540" y="68">kapı</text>

      <rect class="n-tip" x="590" y="40" width="110" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="645" y="60">Gönder</text>
      <text class="t-xs t-on-tip" x="645" y="80">ya da onaya</text>

      <path class="l" d="M120 68 H148" marker-end="url(#pef8-ah)" />
      <path class="l" d="M280 68 H292" marker-end="url(#pef8-ah)" />
      <path class="l" d="M346 68 H368" marker-end="url(#pef8-ah)" />
      <path class="l" d="M500 68 H512" marker-end="url(#pef8-ah)" />
      <path class="l" d="M566 68 H588" marker-end="url(#pef8-ah)" />
      <text class="t-xs t-tip" x="358" y="30">geçti</text>
      <text class="t-xs t-tip" x="578" y="30">geçti</text>

      <path class="l-warn" d="M320 94 V146" marker-end="url(#pef8-ahw)" />
      <path class="l-warn" d="M540 94 V172 H492" marker-end="url(#pef8-ahw)" />
      <text class="t-xs t-warn t-start" x="328" y="122">kaldı</text>
      <text class="t-xs t-warn t-start" x="548" y="122">kaldı</text>

      <rect class="n-warn" x="230" y="150" width="260" height="50" rx="6" />
      <text class="t-sm t-b t-on-warn" x="360" y="168">Yeniden dene</text>
      <text class="t-xs t-on-warn" x="360" y="187">hatanın nedeni prompt'a eklenir</text>
      <path class="l-warn l-dash" d="M230 175 H215 V98" marker-end="url(#pef8-ahw)" />
      <path class="l-warn l-dash" d="M440 150 V98" marker-end="url(#pef8-ahw)" />

      <path class="l" d="M360 200 V214" marker-end="url(#pef8-ah)" />
      <rect class="n-danger" x="240" y="216" width="240" height="36" rx="6" />
      <text class="t-xs t-on-danger" x="360" y="234">deneme hakkı bitti: dur ve kaydet</text>
    </svg>
  </DiagramFrame>
</template>
