<template>
  <DiagramFrame caption="Logitler büyükse e üzeri hesabı bilgisayardaki sayı sınırını aşar ve hesap çöker. Bütün logitlerden en büyüğünü çıkarmak sonucu değiştirmez, çünkü softmax yalnızca farklara bakar. Bu çıkarmadan sonra en büyük üs e^0 = 1 olur ve taşma imkansızlaşır. Kütüphaneler softmax'ı bu yolla hesaplar.">
    <svg viewBox="0 0 720 284" role="img" aria-labelledby="lmf10-title lmf10-desc">
      <title id="lmf10-title">Sayısal olarak kararlı softmax</title>
      <desc id="lmf10-desc">Üst satır: 1000, 999, 998 logitlerinin doğrudan e üzerisi alınınca e^1000 yaklaşık 1,97 × 10^434 olur; float en fazla yaklaşık 1,8 × 10^308 tutabildiği için OverflowError oluşur. Alt satır: önce en büyük değer 1000 çıkarılır ve 0, −1, −2 elde edilir; e üzerileri 1, 0,368, 0,135; toplam 1,503'e bölününce olasılıklar 0,665, 0,245, 0,090 olur.</desc>
      <defs>
        <marker id="lmf10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmf10-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-danger t-start" x="20" y="20">Doğrudan hesap</text>
      <rect class="n" x="20" y="32" width="110" height="96" rx="6" />
      <text class="t-xs t-b " x="75" y="48">logitler z</text>
      <text class="t-sm t-mono " x="75" y="72">1000</text>
      <text class="t-sm t-mono " x="75" y="92">999</text>
      <text class="t-sm t-mono " x="75" y="112">998</text>
      <path class="l-danger" d="M130 80 H206" marker-end="url(#lmf10-ah-danger)" />
      <text class="t-xs t-danger" x="170" y="54">e üzeri</text>
      <rect class="n-danger" x="210" y="32" width="490" height="96" rx="6" />
      <text class="t-sm t-b t-on-danger" x="455" y="62">e^1000 ≈ 1,97 × 10^434</text>
      <text class="t-xs t-on-danger" x="455" y="84">float en fazla yaklaşık 1,8 × 10^308 tutabilir</text>
      <text class="t-xs t-b t-on-danger" x="455" y="104">OverflowError: hesap çöker</text>

      <text class="t-sm t-b t-tip t-start" x="20" y="160">Kararlı hesap: önce en büyüğü çıkar</text>
      <rect class="n" x="20" y="172" width="110" height="96" rx="6" />
      <text class="t-xs t-b " x="75" y="188">logitler z</text>
      <text class="t-sm t-mono " x="75" y="212">1000</text>
      <text class="t-sm t-mono " x="75" y="232">999</text>
      <text class="t-sm t-mono " x="75" y="252">998</text>
      <rect class="n-info" x="210" y="172" width="110" height="96" rx="6" />
      <text class="t-xs t-b t-on-info" x="265" y="188">z − 1000</text>
      <text class="t-sm t-mono t-on-info" x="265" y="212">0</text>
      <text class="t-sm t-mono t-on-info" x="265" y="232">−1</text>
      <text class="t-sm t-mono t-on-info" x="265" y="252">−2</text>
      <rect class="n-accent" x="400" y="172" width="110" height="96" rx="6" />
      <text class="t-xs t-b t-on-accent" x="455" y="188">e üzeri</text>
      <text class="t-sm t-mono t-on-accent" x="455" y="212">1</text>
      <text class="t-sm t-mono t-on-accent" x="455" y="232">0,368</text>
      <text class="t-sm t-mono t-on-accent" x="455" y="252">0,135</text>
      <rect class="n-tip" x="590" y="172" width="110" height="96" rx="6" />
      <text class="t-xs t-b t-on-tip" x="645" y="188">olasılık</text>
      <text class="t-sm t-mono t-on-tip" x="645" y="212">0,665</text>
      <text class="t-sm t-mono t-on-tip" x="645" y="232">0,245</text>
      <text class="t-sm t-mono t-on-tip" x="645" y="252">0,090</text>
      <path class="l" d="M130 220 H206" marker-end="url(#lmf10-ah)" />
      <text class="t-xs t-muted" x="170" y="194">en büyüğü</text>
      <text class="t-xs t-muted" x="170" y="208">çıkar</text>
      <path class="l" d="M320 220 H396" marker-end="url(#lmf10-ah)" />
      <text class="t-xs t-muted" x="360" y="194">e üzeri</text>
      <text class="t-xs t-muted" x="360" y="208">(en fazla 1)</text>
      <path class="l" d="M510 220 H586" marker-end="url(#lmf10-ah)" />
      <text class="t-xs t-muted" x="550" y="194">toplama böl</text>
      <text class="t-xs t-muted" x="550" y="208">(1,503)</text>
    </svg>
  </DiagramFrame>
</template>
