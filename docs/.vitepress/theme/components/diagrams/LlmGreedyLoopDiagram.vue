<template>
  <DiagramFrame caption="Küçük oyuncak modelde açgözlü seçim bir döngüye girer: hava, çok, güzel, ve, yeniden hava. Güzel kelimesinden sonra cümleyi bitiren nokta 0.40 olasılıkla ikinci sıradadır, bu yüzden açgözlü yöntem onu hiç seçmez. Örnekleme ise bu kapıdan zaman zaman çıkar.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="lmg4-title lmg4-desc">
      <title id="lmg4-title">Açgözlü kod çözmenin tekrar döngüsü</title>
      <desc id="lmg4-desc">Dört kutu bir halka oluşturur: hava, çok, güzel ve ve. Oklar sırayla 0.50, 0.45, 0.50 ve 0.45 olasılıklarını taşır. Bugün kutusundan hava kutusuna bir giriş oku vardır. Güzel kutusundan nokta kutusuna giden kesikli 0.40 oku hiç seçilmez diye işaretlidir. Sağda açgözlü çıktı yazar: Bugün hava çok güzel ve hava çok güzel ve hava ve böyle devam eder.</desc>
      <defs>
        <marker id="lmg4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmg4-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="250" y="30" width="100" height="40" rx="6" />
      <text class="t-b t-on-accent" x="300" y="50">hava</text>
      <rect class="n-accent" x="410" y="130" width="100" height="40" rx="6" />
      <text class="t-b t-on-accent" x="460" y="150">çok</text>
      <rect class="n-accent" x="250" y="230" width="100" height="40" rx="6" />
      <text class="t-b t-on-accent" x="300" y="250">güzel</text>
      <rect class="n-accent" x="90" y="130" width="100" height="40" rx="6" />
      <text class="t-b t-on-accent" x="140" y="150">ve</text>
      <rect class="n" x="20" y="30" width="90" height="40" rx="6" />
      <text class="t-b" x="65" y="50">Bugün</text>
      <path class="l" d="M110 50 H246" marker-end="url(#lmg4-ah)" />
      <text class="t-xs t-muted" x="178" y="38">0.60</text>
      <path class="l-accent" d="M350 62 L420 128" marker-end="url(#lmg4-ah-accent)" />
      <text class="t-xs t-b t-accent t-start" x="408" y="84">0.50</text>
      <path class="l-accent" d="M420 172 L350 238" marker-end="url(#lmg4-ah-accent)" />
      <text class="t-xs t-b t-accent t-start" x="408" y="220">0.45</text>
      <path class="l-accent" d="M250 238 L180 172" marker-end="url(#lmg4-ah-accent)" />
      <text class="t-xs t-b t-accent t-end" x="192" y="220">0.50</text>
      <path class="l-accent" d="M180 128 L250 62" marker-end="url(#lmg4-ah-accent)" />
      <text class="t-xs t-b t-accent t-end" x="192" y="84">0.45</text>
      <rect class="n-ghost" x="470" y="230" width="70" height="40" rx="6" />
      <text class="t-sm t-muted" x="505" y="250">nokta</text>
      <path class="l l-dash" d="M350 250 H466" marker-end="url(#lmg4-ah)" />
      <text class="t-xs t-muted" x="408" y="238">0.40</text>
      <text class="t-xs t-muted" x="408" y="264">hiç seçilmez</text>
      <rect class="n-plain" x="560" y="70" width="150" height="160" rx="6" />
      <text class="t-sm t-b" x="635" y="90">Açgözlü çıktı</text>
      <text class="t-xs t-mono" x="635" y="116">Bugün hava çok</text>
      <text class="t-xs t-mono" x="635" y="138">güzel ve hava</text>
      <text class="t-xs t-mono" x="635" y="160">çok güzel ve</text>
      <text class="t-xs t-mono" x="635" y="182">hava çok güzel</text>
      <text class="t-xs t-mono" x="635" y="204">ve hava …</text>
      <text class="t-sm" x="300" y="300">Her adımda en olası kelime seçildiği için döngüden hiç çıkılmaz.</text>
    </svg>
  </DiagramFrame>
</template>
