<template>
  <DiagramFrame caption="Kontrol noktası aralığı ve kaybedilen iş. İlk çalışma her 1000 adımda bir kayıt alır ve 3000. adımdan sonra çöker. Yeniden başlatılan iş 3000. adımın kaydını yükler; çökmeye kadar yapılan adımlar boşa gitmiştir ve yeniden yapılır. Adım sayıları temsilidir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="lmq6-title lmq6-desc">
      <title id="lmq6-title">Çökme, son kontrol noktası ve yeniden başlatma</title>
      <desc id="lmq6-desc">Üst satırda ilk çalışmanın zaman çizgisi vardır: 1000, 2000 ve 3000. adımlarda kontrol noktası alınır, sonra çizgi bir çarpı işaretiyle, yani çökmeyle biter. 3000 ile çökme arası kaybedilen iş olarak işaretlidir. Kesikli bir ok 3000. adımın kaydından alt satıra iner. Alt satırda yeniden başlatılan çalışma 3000. adımdan başlar, aynı adımları yeniden yapar ve 4000, 5000, 6000. adımlarda kayıt almaya devam eder. Altta kayıp işin ortalama olarak kayıt aralığının yarısı kadar olduğunu söyleyen bir not vardır.</desc>
      <defs>
        <marker id="lmq6-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="50">1. İlk çalışma</text>
      <path class="l" d="M150 50 H420" />
      <path class="l-danger" d="M420 50 H490" />
      <path class="l-danger" d="M482 42 L498 58 M498 42 L482 58" />
      <text class="t-xs t-danger" x="490" y="30">çökme</text>
      <circle class="dot" cx="150" cy="50" r="5" />
      <text class="t-xs t-muted" x="150" y="30">0</text>
      <circle class="dot-accent" cx="240" cy="50" r="5" />
      <text class="t-xs t-muted" x="240" y="30">1000</text>
      <circle class="dot-accent" cx="330" cy="50" r="5" />
      <text class="t-xs t-muted" x="330" y="30">2000</text>
      <circle class="dot-accent" cx="420" cy="50" r="5" />
      <text class="t-xs t-muted" x="420" y="30">3000</text>
      <text class="t-xs t-danger t-start" x="506" y="50">kaybedilen iş</text>

      <path class="l-accent l-dash" d="M420 58 V120" marker-end="url(#lmq6-ah-accent)" />
      <text class="t-xs t-accent t-end" x="410" y="90">son kaydı yükle</text>

      <text class="t-sm t-b t-start" x="20" y="130">2. Yeniden başlatma</text>
      <path class="l-warn" d="M420 130 H490" />
      <path class="l-tip" d="M490 130 H700" />
      <circle class="dot-accent" cx="420" cy="130" r="5" />
      <circle class="dot-accent" cx="510" cy="130" r="5" />
      <text class="t-xs t-muted" x="510" y="112">4000</text>
      <circle class="dot-accent" cx="600" cy="130" r="5" />
      <text class="t-xs t-muted" x="600" y="112">5000</text>
      <circle class="dot-accent" cx="690" cy="130" r="5" />
      <text class="t-xs t-muted" x="690" y="112">6000</text>
      <text class="t-xs t-warn" x="455" y="148">yeniden yapılan adımlar</text>

      <rect class="n-info" x="20" y="174" width="680" height="58" rx="6" />
      <text class="t-sm t-b t-on-info" x="360" y="194">Ortalama kayıp iş ≈ kayıt aralığının yarısı + yeniden başlama süresi</text>
      <text class="t-xs t-on-info" x="360" y="214">Sık kayıt daha az iş kaybettirir, ama her kayıt zaman ve depolama ister.</text>
    </svg>
  </DiagramFrame>
</template>
