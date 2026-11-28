<template>
  <DiagramFrame caption="Renk histogramı, 4 × 4 piksellik gün batımı görüntüsündeki pikselleri 8 renk kutusuna sayar. 16 pikselin 6'sı turuncu, 4'ü mavi, 4'ü siyah, 2'si kırmızıdır. Her sayı 16'ya bölünür ve 8 boyutlu bir vektör çıkar. Satırların sırası değişse de sayımlar, dolayısıyla vektör, değişmez.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcb1-title vcb1-desc">
      <title id="vcb1-title">Bir piksel ızgarasından renk histogramı vektörüne</title>
      <desc id="vcb1-desc">Solda 4 satır 4 sütunluk bir ızgara: üst satır dört turuncu piksel, ikinci satır turuncu, kırmızı, kırmızı, turuncu, üçüncü satır dört mavi, son satır dört siyah piksel. Ortada bir ok. Sağda 8 renk kutusunun çubuk grafiği: kutu 0 siyah 0,25, kutu 1 mavi 0,25, kutu 4 kırmızı 0,125, kutu 6 turuncu 0,375, diğerleri sıfır. Altta vektörün kendisi yazılıdır.</desc>
      <defs>
        <marker id="vcb1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="120" y="36">gun_batimi (4 × 4 piksel)</text>

      <rect class="n-warn" x="40" y="60" width="40" height="40" />
      <rect class="n-warn" x="80" y="60" width="40" height="40" />
      <rect class="n-warn" x="120" y="60" width="40" height="40" />
      <rect class="n-warn" x="160" y="60" width="40" height="40" />
      <rect class="n-warn" x="40" y="100" width="40" height="40" />
      <rect class="n-danger" x="80" y="100" width="40" height="40" />
      <rect class="n-danger" x="120" y="100" width="40" height="40" />
      <rect class="n-warn" x="160" y="100" width="40" height="40" />
      <rect class="n-info" x="40" y="140" width="40" height="40" />
      <rect class="n-info" x="80" y="140" width="40" height="40" />
      <rect class="n-info" x="120" y="140" width="40" height="40" />
      <rect class="n-info" x="160" y="140" width="40" height="40" />
      <rect class="n-strong" x="40" y="180" width="40" height="40" />
      <rect class="n-strong" x="80" y="180" width="40" height="40" />
      <rect class="n-strong" x="120" y="180" width="40" height="40" />
      <rect class="n-strong" x="160" y="180" width="40" height="40" />

      <text class="t-sm t-mono t-on-warn" x="60" y="80">T</text>
      <text class="t-sm t-mono t-on-warn" x="100" y="80">T</text>
      <text class="t-sm t-mono t-on-warn" x="140" y="80">T</text>
      <text class="t-sm t-mono t-on-warn" x="180" y="80">T</text>
      <text class="t-sm t-mono t-on-warn" x="60" y="120">T</text>
      <text class="t-sm t-mono t-on-danger" x="100" y="120">K</text>
      <text class="t-sm t-mono t-on-danger" x="140" y="120">K</text>
      <text class="t-sm t-mono t-on-warn" x="180" y="120">T</text>
      <text class="t-sm t-mono t-on-info" x="60" y="160">M</text>
      <text class="t-sm t-mono t-on-info" x="100" y="160">M</text>
      <text class="t-sm t-mono t-on-info" x="140" y="160">M</text>
      <text class="t-sm t-mono t-on-info" x="180" y="160">M</text>
      <text class="t-sm t-mono" x="60" y="200">S</text>
      <text class="t-sm t-mono" x="100" y="200">S</text>
      <text class="t-sm t-mono" x="140" y="200">S</text>
      <text class="t-sm t-mono" x="180" y="200">S</text>

      <text class="t-xs t-muted" x="120" y="240">T turuncu · K kırmızı · M mavi · S siyah</text>

      <path class="l" d="M214 140 H290" marker-end="url(#vcb1-ah)" />
      <text class="t-xs t-muted" x="252" y="124">kutulara say,</text>
      <text class="t-xs t-muted" x="252" y="158">16'ya böl</text>

      <path class="l-axis" d="M306 220 H700" />

      <rect class="n-strong" x="314" y="120" width="32" height="100" />
      <rect class="n-info" x="361" y="120" width="32" height="100" />
      <rect class="n-danger" x="502" y="170" width="32" height="50" />
      <rect class="n-warn" x="596" y="70" width="32" height="150" />

      <text class="t-xs t-mono" x="330" y="108">0,25</text>
      <text class="t-xs t-mono" x="377" y="108">0,25</text>
      <text class="t-xs t-mono" x="424" y="208">0</text>
      <text class="t-xs t-mono" x="471" y="208">0</text>
      <text class="t-xs t-mono" x="518" y="158">0,125</text>
      <text class="t-xs t-mono" x="565" y="208">0</text>
      <text class="t-xs t-mono" x="612" y="58">0,375</text>
      <text class="t-xs t-mono" x="659" y="208">0</text>

      <text class="t-xs t-muted" x="330" y="236">0</text>
      <text class="t-xs t-muted" x="377" y="236">1</text>
      <text class="t-xs t-muted" x="424" y="236">2</text>
      <text class="t-xs t-muted" x="471" y="236">3</text>
      <text class="t-xs t-muted" x="518" y="236">4</text>
      <text class="t-xs t-muted" x="565" y="236">5</text>
      <text class="t-xs t-muted" x="612" y="236">6</text>
      <text class="t-xs t-muted" x="659" y="236">7</text>
      <text class="t-xs t-muted" x="330" y="252">siyah</text>
      <text class="t-xs t-muted" x="377" y="252">mavi</text>
      <text class="t-xs t-muted" x="518" y="252">kırmızı</text>
      <text class="t-xs t-muted" x="612" y="252">turuncu</text>
      <text class="t-sm t-b" x="503" y="36">renk kutusu payları</text>

      <rect class="n-accent" x="160" y="266" width="400" height="26" rx="5" />
      <text class="t-sm t-mono t-on-accent" x="360" y="279">[0.25, 0.25, 0, 0, 0.125, 0, 0.375, 0]</text>
    </svg>
  </DiagramFrame>
</template>
