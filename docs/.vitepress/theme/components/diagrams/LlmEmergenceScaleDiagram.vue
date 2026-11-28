<template>
  <DiagramFrame caption="Wei ve arkadaşlarının (2022) derlediği bazı örneklerde, bir yeteneğin rastgele tahmin düzeyinin belirgin biçimde üstüne çıktığı eğitim hesabı (logaritmik ölçek: her çentik 10 kat). Parantez içinde o eşikteki model ve parametre sayısı yazar. Eşikler model ailesine, veriye ve ölçüte bağlıdır; sabit doğa sabitleri değildir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="lmd8-title lmd8-desc">
      <title id="lmd8-title">Ortaya çıkan yeteneklerin görüldüğü eğitim hesabı eşikleri</title>
      <desc id="lmd8-desc">10 üzeri 19'dan 10 üzeri 25 FLOP'a uzanan logaritmik bir eksen. Üzerinde işaretler: karalama defteriyle 8 haneli toplama yaklaşık 9 çarpı 10 üzeri 19 (40 milyon parametre), 3 haneli toplama 2,3 çarpı 10 üzeri 22 (GPT-3 13B), düşünce zinciri 10 üzeri 23 (LaMDA, yaklaşık 100B), MMLU 3,1 çarpı 10 üzeri 23 (GPT-3 175B), WiC 2,5 çarpı 10 üzeri 24 (PaLM 540B).</desc>

      <path class="l-axis" d="M60 125 H660" />
      <path class="l" d="M60 119 V131 M160 119 V131 M260 119 V131 M360 119 V131 M460 119 V131 M560 119 V131 M660 119 V131" />

      <path class="l-accent" d="M155.4 125 V78" />
      <circle class="dot-accent" cx="155.4" cy="125" r="5" />
      <text class="t-xs t-b" x="155.4" y="50">karalama defteriyle</text>
      <text class="t-xs t-b" x="155.4" y="64">8 haneli toplama (40M)</text>

      <path class="l-accent" d="M396.2 125 V176" />
      <circle class="dot-accent" cx="396.2" cy="125" r="5" />
      <text class="t-xs t-b" x="396.2" y="190">3 haneli toplama</text>
      <text class="t-xs t-muted" x="396.2" y="204">(GPT-3 13B)</text>

      <path class="l-accent" d="M460 125 V78" />
      <circle class="dot-accent" cx="460" cy="125" r="5" />
      <text class="t-xs t-b" x="460" y="50">düşünce zinciri</text>
      <text class="t-xs t-muted" x="460" y="64">(LaMDA, ≈100B)</text>

      <path class="l-accent" d="M509.1 125 V176" />
      <circle class="dot-accent" cx="509.1" cy="125" r="5" />
      <text class="t-xs t-b" x="520" y="190">MMLU</text>
      <text class="t-xs t-muted" x="520" y="204">(GPT-3 175B)</text>

      <path class="l-accent" d="M599.8 125 V78" />
      <circle class="dot-accent" cx="599.8" cy="125" r="5" />
      <text class="t-xs t-b" x="599.8" y="50">WiC</text>
      <text class="t-xs t-muted" x="599.8" y="64">(PaLM 540B)</text>

      <text class="t-xs t-muted" x="60" y="146">10¹⁹</text>
      <text class="t-xs t-muted" x="160" y="146">10²⁰</text>
      <text class="t-xs t-muted" x="260" y="146">10²¹</text>
      <text class="t-xs t-muted" x="360" y="146">10²²</text>
      <text class="t-xs t-muted" x="460" y="146">10²³</text>
      <text class="t-xs t-muted" x="560" y="146">10²⁴</text>
      <text class="t-xs t-muted" x="660" y="146">10²⁵</text>
      <text class="t-sm t-muted" x="360" y="234">eğitim hesabı (FLOP, logaritmik ölçek)</text>
    </svg>
  </DiagramFrame>
</template>
