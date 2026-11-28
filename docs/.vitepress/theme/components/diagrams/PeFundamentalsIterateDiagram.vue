<template>
  <DiagramFrame caption="Prompt mühendisliği bir yazma değil, ölçme döngüsüdür. Önce başarının ne demek olduğunu yazarsınız, sonra taslağı sabit bir test kümesinde çalıştırır, hataları okur ve her turda tek bir değişiklik yaparsınız. Ölçüt sağlandığında prompt'u sürümleyip yayınlarsınız; model değişince döngü yeniden başlar.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="pea2-title pea2-desc">
      <title id="pea2-title">Yinele ve ölç döngüsü</title>
      <desc id="pea2-desc">Hedef ve başarı ölçütü kutusundan taslak prompt kutusuna ok. Taslaktan test kümesinde çalıştırma, oradan ölçme ve hataları okuma kutusuna, oradan tek bir değişiklik yapma kutusuna ve tekrar taslağa dönen döngü. Ölçme kutusundan ölçüt sağlandı yazan bir okla sürümle ve yayınla kutusuna çıkış.</desc>
      <defs>
        <marker id="pea2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="pea2-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="30" width="170" height="64" rx="6" />
      <text class="t-sm t-b t-on-accent" x="105" y="52">1. Hedef ve ölçüt</text>
      <text class="t-xs t-on-accent" x="105" y="74">"başarılı" ne demek?</text>

      <rect class="n" x="275" y="30" width="170" height="64" rx="6" />
      <text class="t-sm t-b" x="360" y="52">2. Taslak prompt</text>
      <text class="t-xs" x="360" y="74">sürüm v1, v2, v3 ...</text>

      <rect class="n" x="530" y="30" width="170" height="64" rx="6" />
      <text class="t-sm t-b" x="615" y="52">3. Test kümesi</text>
      <text class="t-xs" x="615" y="74">aynı girdilerle çalıştır</text>

      <rect class="n-info" x="530" y="170" width="170" height="64" rx="6" />
      <text class="t-sm t-b t-on-info" x="615" y="192">4. Ölç ve oku</text>
      <text class="t-xs t-on-info" x="615" y="214">puan + tek tek hatalar</text>

      <rect class="n-warn" x="275" y="170" width="170" height="64" rx="6" />
      <text class="t-sm t-b t-on-warn" x="360" y="192">5. Tek değişiklik</text>
      <text class="t-xs t-on-warn" x="360" y="214">bir kural, bir örnek ...</text>

      <rect class="n-tip" x="20" y="170" width="170" height="64" rx="6" />
      <text class="t-sm t-b t-on-tip" x="105" y="192">Sürümle, yayınla</text>
      <text class="t-xs t-on-tip" x="105" y="214">model değişince yeniden ölç</text>

      <path class="l" d="M190 62 H271" marker-end="url(#pea2-ah)" />
      <path class="l" d="M445 62 H526" marker-end="url(#pea2-ah)" />
      <path class="l" d="M615 94 V166" marker-end="url(#pea2-ah)" />
      <path class="l" d="M530 202 H449" marker-end="url(#pea2-ah)" />
      <path class="l" d="M360 170 V98" marker-end="url(#pea2-ah)" />
      <path class="l-tip l-dash" d="M615 234 V262 H105 V238" marker-end="url(#pea2-aht)" />
      <text class="t-xs t-tip" x="360" y="276">ölçüt sağlandıysa</text>
      <text class="t-xs t-muted" x="488" y="190">yetmediyse</text>
    </svg>
  </DiagramFrame>
</template>
