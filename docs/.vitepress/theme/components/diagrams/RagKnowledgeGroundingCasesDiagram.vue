<template>
  <DiagramFrame caption="Bağlama dayalı bir modelin dört durumda yapması gereken. Cevap bağlamdaysa atıfla verilir. Bağlam cevabın yalnızca bir kısmını içeriyorsa model bulduğunu söyler ve neyin eksik olduğunu belirtir. Bağlamda cevap yoksa model bilmediğini söyler. Belgeler birbiriyle çelişiyorsa model birini sessizce seçmez; ikisini de kaynak ve tarihleriyle gösterir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r01j-title r01j-desc">
      <title id="r01j-title">Bilgiye dayandırmada dört durum</title>
      <desc id="r01j-desc">Solda soru ve getirilen bağlam kutusu dört dala ayrılır. Dallar: cevap bağlamda var, kısmen var, bağlamda yok, belgeler çelişiyor. Her dal sağdaki bir sonuç kutusuna bağlanır: cevap ver ve atıf ekle; bulunanı söyle, eksiği belirt; bilmediğini söyle; ikisini de göster, tarih ver.</desc>
      <defs>
        <marker id="r01j-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="10" y="118" width="140" height="54" rx="8" />
      <text class="t-sm t-b" x="80" y="137">Soru ve</text>
      <text class="t-sm t-b" x="80" y="155">getirilen bağlam</text>

      <path class="l" d="M150 145 H175" />
      <path class="l" d="M175 45 V245" />
      <path class="l" d="M175 45 H196" marker-end="url(#r01j-ah)" />
      <path class="l" d="M175 110 H196" marker-end="url(#r01j-ah)" />
      <path class="l" d="M175 180 H196" marker-end="url(#r01j-ah)" />
      <path class="l" d="M175 245 H196" marker-end="url(#r01j-ah)" />

      <rect class="n-plain" x="200" y="22" width="220" height="46" rx="8" />
      <text class="t-sm" x="310" y="45">Cevap bağlamda var</text>
      <rect class="n-plain" x="200" y="87" width="220" height="46" rx="8" />
      <text class="t-sm" x="310" y="110">Bağlamda kısmen var</text>
      <rect class="n-plain" x="200" y="157" width="220" height="46" rx="8" />
      <text class="t-sm" x="310" y="180">Bağlamda yok</text>
      <rect class="n-plain" x="200" y="222" width="220" height="46" rx="8" />
      <text class="t-sm" x="310" y="245">Belgeler çelişiyor</text>

      <path class="l" d="M420 45 H456" marker-end="url(#r01j-ah)" />
      <path class="l" d="M420 110 H456" marker-end="url(#r01j-ah)" />
      <path class="l" d="M420 180 H456" marker-end="url(#r01j-ah)" />
      <path class="l" d="M420 245 H456" marker-end="url(#r01j-ah)" />

      <rect class="n-tip" x="460" y="22" width="250" height="46" rx="8" />
      <text class="t-sm t-b t-on-tip" x="585" y="45">Cevap ver ve atıf ekle</text>
      <rect class="n-info" x="460" y="87" width="250" height="46" rx="8" />
      <text class="t-sm t-b t-on-info" x="585" y="110">Bulunanı söyle, eksiği belirt</text>
      <rect class="n-warn" x="460" y="157" width="250" height="46" rx="8" />
      <text class="t-sm t-b t-on-warn" x="585" y="180">Bilmediğini söyle</text>
      <rect class="n-danger" x="460" y="222" width="250" height="46" rx="8" />
      <text class="t-sm t-b t-on-danger" x="585" y="245">İkisini de göster, tarih ver</text>
    </svg>
  </DiagramFrame>
</template>
