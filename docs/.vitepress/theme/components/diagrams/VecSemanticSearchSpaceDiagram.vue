<template>
  <DiagramFrame caption="Belgeleri ve sorguyu aynı gömme uzayında noktalar olarak düşünün; gerçek uzay yüzlerce boyutludur, burada iki boyuta indirilmiş bir taslak görüyorsunuz. Anlamsal arama, sorgu noktasına en yakın k belgeyi bulur. Kesikli çember, bir benzerlik eşiğini temsil eder: çemberin dışında kalan belgeler, k sayısı dolmasa bile sonuç olarak gösterilmez.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vcc21-title vcc21-desc">
      <title id="vcc21-title">Gömme uzayında sorgu ve en yakın belgeler</title>
      <desc id="vcc21-desc">İki boyutlu bir taslakta altı belge noktası ve bir sorgu noktası. Sorgu "kargom gelmedi", teslimatla ilgili b1 ve b2 belgelerinin yanında. Sorgunun çevresinde kesikli bir eşik çemberi var; b1 ve b2 içinde, paket hasarı belgesi b6 sınırın dışında. Ödeme ve hesap belgeleri sağda, uzakta.</desc>

      <circle class="n-ghost" cx="150" cy="150" r="50" />
      <circle class="dot" cx="150" cy="120" r="6" />
      <circle class="dot" cx="120" cy="160" r="6" />
      <circle class="dot" cx="230" cy="190" r="6" />
      <circle class="dot" cx="420" cy="90" r="6" />
      <circle class="dot" cx="490" cy="140" r="6" />
      <circle class="dot" cx="560" cy="230" r="6" />
      <text class="t-xs t-start" x="162" y="112">b1: teslimat gecikmesi</text>
      <text class="t-xs t-end" x="108" y="166">b2: kargo takip</text>
      <text class="t-xs t-start" x="242" y="198">b6: paket hasarlı</text>
      <text class="t-xs t-start" x="432" y="84">b3: para iadesi</text>
      <text class="t-xs t-start" x="502" y="146">b4: iki kez ücret</text>
      <text class="t-xs t-start" x="572" y="236">b5: şifre, giriş</text>
      <circle class="dot-accent" cx="150" cy="150" r="8" />
      <text class="t-sm t-b t-accent t-start" x="40" y="262">sorgu: kargom gelmedi</text>
      <path class="l-accent l-thin" d="M120 256 L146 158" />
      <text class="t-xs t-muted" x="150" y="86">eşik</text>

      <rect class="n" x="430" y="20" width="270" height="50" rx="6" />
      <text class="t-xs t-start" x="444" y="38">k = 3 istense bile</text>
      <text class="t-xs t-start" x="444" y="56">eşiği geçen yalnızca b1 ve b2</text>
    </svg>
  </DiagramFrame>
</template>
