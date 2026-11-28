<template>
  <DiagramFrame caption="Sussman anomalisi. Üstte, bütün hedefi birlikte arayan ileri arama iki hedefin adımlarını iç içe geçirerek altı adımda kuleyi kurar. Altta, önce yalnızca birinci hedefi sağlamak A'yı B'nin üstüne koyar; ikinci hedef için B'nin serbest kalması gerektiğinden A yeniden kaldırılır ve birinci hedef bozulur.">
    <svg viewBox="0 0 720 400" role="img" aria-labelledby="yzf4-title yzf4-desc">
      <title id="yzf4-title">Sussman anomalisi: hedefleri birlikte ve ayrı ayrı çözmek</title>
      <desc id="yzf4-desc">Üst satırda başlangıçta C bloğu A'nın üstünde, B masadadır. Ortadaki kutuda altı adımlık plan listelenir ve adımların hangi hedefe hizmet ettiği yazılır. Sağda A, B ve C'den oluşan hedef kule görünür. Alt satırda birinci hedeften sonraki durum A'yı B'nin üstünde gösterir. Ortadaki uyarı kutusu ikinci hedef için A'nın kaldırıldığını anlatır. Sağdaki sonuçta B, C'nin üstündedir ve A masadadır; birinci hedef sağlanmamıştır.</desc>
      <defs>
        <marker id="yzf4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzf4-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b t-start" x="20" y="18">Bütün hedefi birlikte aramak: 6 adım ✓</text>

      <rect class="n-plain" x="20" y="34" width="170" height="152" rx="6" />
      <text class="t-sm t-muted" x="105" y="50">Başlangıç</text>
      <rect class="n-info" x="50" y="100" width="36" height="36" rx="3" />
      <text class="t-b t-on-info" x="68" y="118">C</text>
      <rect class="n-info" x="50" y="136" width="36" height="36" rx="3" />
      <text class="t-b t-on-info" x="68" y="154">A</text>
      <rect class="n-info" x="120" y="136" width="36" height="36" rx="3" />
      <text class="t-b t-on-info" x="138" y="154">B</text>
      <path class="l-axis" d="M32 172 H178" />

      <rect class="n" x="210" y="34" width="310" height="152" rx="6" />
      <text class="t-xs t-mono t-start" x="224" y="56">1. ustten_al(C,A)</text>
      <text class="t-xs t-mono t-start" x="224" y="78">2. masaya_koy(C)</text>
      <text class="t-xs t-mono t-start" x="224" y="100">3. masadan_al(B)</text>
      <text class="t-xs t-mono t-start" x="224" y="122">4. ustune_koy(B,C)</text>
      <text class="t-xs t-mono t-start" x="224" y="144">5. masadan_al(A)</text>
      <text class="t-xs t-mono t-start" x="224" y="166">6. ustune_koy(A,B)</text>
      <text class="t-xs t-muted t-end" x="508" y="67">1. hedef için hazırlık</text>
      <text class="t-xs t-accent t-end" x="508" y="111">2. hedef: B, C'nin üstünde</text>
      <text class="t-xs t-accent t-end" x="508" y="155">1. hedef: A, B'nin üstünde</text>

      <path class="l" d="M190 110 H206" marker-end="url(#yzf4-ah)" />
      <path class="l" d="M520 110 H546" marker-end="url(#yzf4-ah)" />

      <rect class="n-tip" x="550" y="34" width="150" height="152" rx="6" />
      <text class="t-sm t-on-tip" x="625" y="50">Hedef</text>
      <rect class="n-info" x="607" y="64" width="36" height="36" rx="3" />
      <text class="t-b t-on-info" x="625" y="82">A</text>
      <rect class="n-info" x="607" y="100" width="36" height="36" rx="3" />
      <text class="t-b t-on-info" x="625" y="118">B</text>
      <rect class="n-info" x="607" y="136" width="36" height="36" rx="3" />
      <text class="t-b t-on-info" x="625" y="154">C</text>
      <path class="l-axis" d="M562 172 H688" />

      <text class="t-b t-danger t-start" x="20" y="214">Hedefleri tek tek çözmek: birinci hedef bozulur ✗</text>

      <rect class="n-plain" x="20" y="230" width="170" height="152" rx="6" />
      <text class="t-sm t-muted" x="105" y="246">1. hedeften sonra</text>
      <rect class="n-info" x="50" y="294" width="36" height="36" rx="3" />
      <text class="t-b t-on-info" x="68" y="312">A</text>
      <rect class="n-info" x="50" y="330" width="36" height="36" rx="3" />
      <text class="t-b t-on-info" x="68" y="348">B</text>
      <rect class="n-info" x="120" y="330" width="36" height="36" rx="3" />
      <text class="t-b t-on-info" x="138" y="348">C</text>
      <path class="l-axis" d="M32 366 H178" />

      <rect class="n-warn" x="210" y="230" width="310" height="152" rx="6" />
      <text class="t-sm t-on-warn" x="365" y="258">2. hedef için B'nin üstü boş olmalı.</text>
      <text class="t-sm t-on-warn" x="365" y="280">A, B'nin üstünden kaldırılır ve</text>
      <text class="t-sm t-on-warn" x="365" y="302">uzerinde(A,B) olgusu silinir.</text>
      <text class="t-xs t-mono t-on-warn" x="365" y="334">ustten_al(A,B), masaya_koy(A),</text>
      <text class="t-xs t-mono t-on-warn" x="365" y="354">masadan_al(B), ustune_koy(B,C)</text>

      <path class="l" d="M190 306 H206" marker-end="url(#yzf4-ah)" />
      <path class="l-danger" d="M520 306 H546" marker-end="url(#yzf4-ah-danger)" />

      <rect class="n-danger" x="550" y="230" width="150" height="152" rx="6" />
      <text class="t-sm t-on-danger" x="625" y="246">Sonuç</text>
      <text class="t-xs t-on-danger" x="625" y="264">uzerinde(A,B) yanlış</text>
      <rect class="n-info" x="575" y="294" width="36" height="36" rx="3" />
      <text class="t-b t-on-info" x="593" y="312">B</text>
      <rect class="n-info" x="575" y="330" width="36" height="36" rx="3" />
      <text class="t-b t-on-info" x="593" y="348">C</text>
      <rect class="n-info" x="640" y="330" width="36" height="36" rx="3" />
      <text class="t-b t-on-info" x="658" y="348">A</text>
      <path class="l-axis" d="M562 366 H688" />
    </svg>
  </DiagramFrame>
</template>
