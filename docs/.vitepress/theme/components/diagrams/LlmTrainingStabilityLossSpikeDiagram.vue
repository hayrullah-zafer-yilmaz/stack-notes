<template>
  <DiagramFrame caption="Şematik bir kayıp sıçraması ve PaLM ekibinin uyguladığı kurtarma yolu. Kayıp aniden fırlar ve kendiliğinden geri dönmez. Ekip, sıçramadan yaklaşık 100 adım önceki kontrol noktasına döner, sıçramadan önceki ve sırasındaki yaklaşık 200–500 batch'i atlar ve eğitime devam eder. Eksenlerdeki değerler temsilidir.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="lmq1-title lmq1-desc">
      <title id="lmq1-title">Kayıp sıçraması ve kontrol noktasından yeniden başlatma</title>
      <desc id="lmq1-desc">Yatay eksen eğitim adımı, dikey eksen kayıptır. Kayıp eğrisi düzgün biçimde iner, sonra bir noktada ani bir sıçrama yapıp yukarı doğru kaçar. Kesikli bir ok sıçramadan biraz önceki kontrol noktasına geri döner. Oradan başlayan ikinci eğri, atlanan batch'lerden sonra düzgün inişini sürdürür. Altta üç kutu adımları sıralar: kayıp fırlar, kontrol noktasına dönülür, birkaç yüz batch atlanıp devam edilir.</desc>
      <defs>
        <marker id="lmq1-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-axis" d="M60 26 V220 H690" />
      <text class="t-xs t-muted" x="40" y="30">kayıp</text>
      <text class="t-xs t-muted t-end" x="690" y="236">eğitim adımı</text>

      <path class="l" d="M70 46 C 130 128, 220 165, 380 186 L420 190" />
      <path class="l-danger" d="M420 190 L432 108 L444 158 L458 118 L470 82 L484 58" />
      <text class="t-sm t-b t-danger t-start" x="494" y="58">kayıp sıçraması</text>
      <text class="t-xs t-danger t-start" x="494" y="76">kendiliğinden geri inmez</text>

      <path class="l-tip" d="M380 186 C 470 195, 580 200, 690 204" />
      <text class="t-xs t-tip t-end" x="690" y="188">yeniden başlatılan eğitim</text>

      <path class="l-accent l-dash" d="M428 114 C 404 128, 388 150, 382 174" marker-end="url(#lmq1-ah-accent)" />
      <circle class="dot-accent" cx="380" cy="186" r="5" />
      <text class="t-xs t-accent t-end" x="370" y="148">kontrol noktası</text>
      <text class="t-xs t-muted t-end" x="370" y="164">~100 adım önce</text>

      <rect class="n-danger" x="20" y="252" width="220" height="56" rx="6" />
      <text class="t-sm t-b t-on-danger" x="130" y="272">1. Kayıp aniden fırlar</text>
      <text class="t-xs t-on-danger" x="130" y="291">düzelmeyi beklemek işe yaramaz</text>

      <rect class="n-accent" x="250" y="252" width="220" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="360" y="272">2. Kontrol noktasına dön</text>
      <text class="t-xs t-on-accent" x="360" y="291">sıçramadan ~100 adım öncesi</text>

      <rect class="n-tip" x="480" y="252" width="220" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="590" y="272">3. Batch'leri atla, devam et</text>
      <text class="t-xs t-on-tip" x="590" y="291">yaklaşık 200–500 batch</text>
    </svg>
  </DiagramFrame>
</template>
