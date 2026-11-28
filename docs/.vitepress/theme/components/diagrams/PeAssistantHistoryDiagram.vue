<template>
  <DiagramFrame caption="Asistan mesajları modelin önceki cevaplarıdır, ama listeyi siz gönderdiğiniz için onları siz de yazabilirsiniz. Bu örnekte ilk iki asistan cevabı modelden gelmedi; geliştirici, istediği biçimi göstermek için onları elle yazdı. Model bu turları kendi önceki cevaplarından ayırt edemez ve aynı kalıpta sürdürür.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="pea13-title pea13-desc">
      <title id="pea13-title">Sohbet geçmişi ve elle yazılmış asistan turları</title>
      <desc id="pea13-desc">Solda alt alta yedi mesaj: sistem, örnek kullanıcı, elle yazılmış asistan cevabı Olumlu, örnek kullanıcı, elle yazılmış asistan cevabı Olumsuz, gerçek kullanıcı mesajı ve modelin yazacağı boş asistan turu. Sağda iki not: elle yazılan turlar örnek işlevi görür, model kimin yazdığını bilmez.</desc>
      <defs>
        <marker id="pea13-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="16" width="380" height="32" rx="4" />
      <text class="t-xs t-mono t-start t-on-info" x="34" y="32">system: Duyguyu tek sözcükle yaz.</text>

      <rect class="n" x="20" y="56" width="380" height="32" rx="4" />
      <text class="t-xs t-mono t-start" x="34" y="72">user: Harika ürün, çok memnun kaldım.</text>
      <rect class="n-warn" x="20" y="96" width="380" height="32" rx="4" />
      <text class="t-xs t-mono t-start t-on-warn" x="34" y="112">assistant: Olumlu</text>
      <rect class="n" x="20" y="136" width="380" height="32" rx="4" />
      <text class="t-xs t-mono t-start" x="34" y="152">user: Kutu ezik geldi.</text>
      <rect class="n-warn" x="20" y="176" width="380" height="32" rx="4" />
      <text class="t-xs t-mono t-start t-on-warn" x="34" y="192">assistant: Olumsuz</text>

      <rect class="n-accent" x="20" y="216" width="380" height="32" rx="4" />
      <text class="t-xs t-mono t-start t-on-accent" x="34" y="232">user: Kargo üç gün gecikti.</text>
      <rect class="n-ghost" x="20" y="256" width="380" height="32" rx="4" />
      <text class="t-xs t-mono t-start t-muted" x="34" y="272">assistant: ... (model yazar)</text>

      <path class="l" d="M410 98 H426 V206 H410" />
      <path class="l" d="M426 152 H446" marker-end="url(#pea13-ah)" />
      <text class="t-sm t-b t-start t-warn" x="454" y="140">Elle yazılmış turlar</text>
      <text class="t-xs t-start" x="454" y="160">modelden gelmedi; örnek işlevi görür</text>

      <text class="t-sm t-b t-start" x="454" y="226">Model kimin yazdığını bilmez</text>
      <text class="t-xs t-start" x="454" y="246">hepsini kendi önceki cevabı sanır</text>
      <text class="t-xs t-start" x="454" y="264">ve aynı kalıpta sürdürür</text>
    </svg>
  </DiagramFrame>
</template>
