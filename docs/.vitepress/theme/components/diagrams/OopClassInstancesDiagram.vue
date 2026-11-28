<template>
  <DiagramFrame caption="Sınıf bir kalıptır; kendisi bir hesap değildir. Her new çağrısı kalıptan yeni bir örnek üretir. Bütün örnekler aynı alanlara ve metotlara sahiptir, ama değerleri kendilerine aittir: birinin bakiyesi değişince ötekiler etkilenmez.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="opb2-title opb2-desc">
      <title id="opb2-title">Bir sınıf ve ondan üretilen üç örnek</title>
      <desc id="opb2-desc">Solda kesikli çerçeveli BankaHesabi sınıfı var: alan _bakiye, özellikler Sahip ve Bakiye, yapıcı ve ParaYatir, ParaCek metotları. Sınıftan new ile üç ok çıkıyor. Sağda üç örnek var: Ayşe 120 TL, Mert 250 TL, Can 0 TL.</desc>
      <defs>
        <marker id="opb2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="30" width="250" height="220" rx="8" />
      <text class="t-xs t-muted" x="145" y="50">sınıf: kalıp</text>
      <text class="t t-b t-mono" x="145" y="76">class BankaHesabi</text>
      <text class="t-xs t-start t-muted" x="40" y="110">alan</text>
      <text class="t-xs t-start t-mono" x="120" y="110">_bakiye</text>
      <text class="t-xs t-start t-muted" x="40" y="140">özellikler</text>
      <text class="t-xs t-start t-mono" x="120" y="140">Sahip, Bakiye</text>
      <text class="t-xs t-start t-muted" x="40" y="170">yapıcı</text>
      <text class="t-xs t-start t-mono" x="120" y="170">BankaHesabi(...)</text>
      <text class="t-xs t-start t-muted" x="40" y="200">metotlar</text>
      <text class="t-xs t-start t-mono" x="120" y="200">ParaYatir, ParaCek</text>

      <path class="l" d="M270 140 C320 140 330 60 404 60" marker-end="url(#opb2-ah)" />
      <path class="l" d="M270 140 H404" marker-end="url(#opb2-ah)" />
      <path class="l" d="M270 140 C320 140 330 220 404 220" marker-end="url(#opb2-ah)" />
      <text class="t-xs t-mono t-muted" x="338" y="128">new</text>

      <rect class="n-accent" x="410" y="30" width="290" height="60" rx="6" />
      <text class="t-sm t-b t-start t-on-accent" x="428" y="50">örnek: ayse</text>
      <text class="t-xs t-mono t-start t-on-accent" x="428" y="72">Sahip = Ayşe, _bakiye = 120</text>

      <rect class="n-info" x="410" y="110" width="290" height="60" rx="6" />
      <text class="t-sm t-b t-start t-on-info" x="428" y="130">örnek: mert</text>
      <text class="t-xs t-mono t-start t-on-info" x="428" y="152">Sahip = Mert, _bakiye = 250</text>

      <rect class="n-tip" x="410" y="190" width="290" height="60" rx="6" />
      <text class="t-sm t-b t-start t-on-tip" x="428" y="210">örnek: can</text>
      <text class="t-xs t-mono t-start t-on-tip" x="428" y="232">Sahip = Can, _bakiye = 0</text>
    </svg>
  </DiagramFrame>
</template>
