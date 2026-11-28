<template>
  <DiagramFrame caption="Tekrar cezası logitin işaretine göre iki farklı işlem yapar. Pozitif bir logiti θ'ya bölmek onu sıfıra yaklaştırır ve puanı düşürür. Negatif bir logiti θ'ya bölmek ise onu da sıfıra yaklaştırır, ama bu kez puan artar. Bu yüzden Hugging Face uygulaması negatif logitleri θ ile çarpar: puan sıfırdan uzaklaşır ve gerçekten düşer.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="lmh2-title lmh2-desc">
      <title id="lmh2-title">Tekrar cezasının pozitif ve negatif logitlere etkisi</title>
      <desc id="lmh2-desc">Üç satır vardır. Birinci satırda çok token'ının logiti 3,20'den 2,67'ye sola kayar. İkinci satırda kahve token'ının logiti −0,60'tan −0,72'ye sola kayar, yani düşer. Üçüncü satırda aynı logit bölme ile −0,50'ye sağa kayar, yani yükselir; bu satır hatalı sonuç olarak kırmızıyla işaretlidir.</desc>
      <defs>
        <marker id="lmh2-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmh2-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-tip" x="20" y="16" width="290" height="58" rx="6" />
      <text class="t-b t-on-tip" x="165" y="36">Pozitif logit: θ'ya böl</text>
      <text class="t-xs t-on-tip" x="165" y="56">çok: 3,20 / 1,2 = 2,67 (puan düşer)</text>
      <path class="l-thin l" d="M330 45 H690" />
      <path class="l" d="M330 38 V52" />
      <text class="t-xs t-muted" x="330" y="64">0</text>
      <circle class="dot" cx="650" cy="45" r="5" />
      <circle class="dot-accent" cx="597" cy="45" r="5" />
      <path class="l-accent" d="M643 45 H606" marker-end="url(#lmh2-ah-accent)" />
      <text class="t-xs" x="650" y="28">3,20</text>
      <text class="t-xs t-accent t-b" x="597" y="28">2,67</text>

      <rect class="n-tip" x="20" y="96" width="290" height="58" rx="6" />
      <text class="t-b t-on-tip" x="165" y="116">Negatif logit: θ ile çarp</text>
      <text class="t-xs t-on-tip" x="165" y="136">kahve: −0,60 × 1,2 = −0,72 (puan düşer)</text>
      <path class="l-thin l" d="M330 125 H690" />
      <path class="l" d="M690 118 V132" />
      <text class="t-xs t-muted" x="690" y="144">0</text>
      <circle class="dot" cx="510" cy="125" r="5" />
      <circle class="dot-accent" cx="474" cy="125" r="5" />
      <path class="l-accent" d="M503 125 H483" marker-end="url(#lmh2-ah-accent)" />
      <text class="t-xs" x="514" y="108">−0,60</text>
      <text class="t-xs t-accent t-b" x="466" y="108">−0,72</text>
      <text class="t-xs t-muted" x="400" y="144">Hugging Face böyle yapar</text>

      <rect class="n-danger" x="20" y="176" width="290" height="58" rx="6" />
      <text class="t-b t-on-danger" x="165" y="196">Negatif logit: θ'ya böl</text>
      <text class="t-xs t-on-danger" x="165" y="216">kahve: −0,60 / 1,2 = −0,50 (puan artar)</text>
      <path class="l-thin l" d="M330 205 H690" />
      <path class="l" d="M690 198 V212" />
      <text class="t-xs t-muted" x="690" y="224">0</text>
      <circle class="dot" cx="510" cy="205" r="5" />
      <circle class="dot-accent" cx="540" cy="205" r="5" />
      <path class="l-danger" d="M517 205 H531" marker-end="url(#lmh2-ah-danger)" />
      <text class="t-xs" x="506" y="188">−0,60</text>
      <text class="t-xs t-danger t-b" x="548" y="188">−0,50</text>
      <text class="t-xs t-danger" x="420" y="224">ceza ödül olur</text>
    </svg>
  </DiagramFrame>
</template>
