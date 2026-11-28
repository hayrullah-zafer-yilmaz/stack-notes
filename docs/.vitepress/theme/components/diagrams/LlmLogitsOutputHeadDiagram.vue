<template>
  <DiagramFrame caption="Modelin son katmanı, bağlamı özetleyen gizli vektörü sözlükteki her token için bir puana, yani logite çevirir. Bu, gizli vektörün her token'ın çıkış vektörüyle nokta çarpımıdır. En küçük GPT-2 modelinde gizli vektör 768 sayıdır ve her adımda 50.257 logit üretilir. Softmax bu puanları olasılığa çevirir.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="lmf7-title lmf7-desc">
      <title id="lmf7-title">Gizli vektörden logitlere ve olasılıklara</title>
      <desc id="lmf7-desc">İki satırlık akış: gizli vektör, çıkış katmanı, logitler, softmax, olasılıklar. Üst satır en küçük GPT-2 içindir: 768 sayılık gizli vektör, 768 × 50.257 ağırlıklı çıkış katmanı, 50.257 logit. Alt satır oyuncak örnektir: gizli vektör 0,8, −0,2, 0,5; logitler süt 2,1, uyudu 1,6, mama 0,88, su −0,22, kemik −1,02; olasılıklar 0,489, 0,297, 0,144, 0,048, 0,022.</desc>
      <defs>
        <marker id="lmf7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="22">En küçük GPT-2 modeli</text>
      <rect class="n-info" x="20" y="36" width="124" height="52" rx="6" />
      <text class="t-sm t-b t-on-info" x="82" y="54">Gizli vektör</text>
      <text class="t-xs t-on-info" x="82" y="72">768 sayı</text>
      <rect class="n-accent" x="172" y="36" width="140" height="52" rx="6" />
      <text class="t-sm t-b t-on-accent" x="242" y="54">Çıkış katmanı</text>
      <text class="t-xs t-on-accent" x="242" y="72">768 × 50.257 ağırlık</text>
      <rect class="n-warn" x="340" y="36" width="136" height="52" rx="6" />
      <text class="t-sm t-b t-on-warn" x="408" y="54">Logitler</text>
      <text class="t-xs t-on-warn" x="408" y="72">50.257 sayı</text>
      <rect class="n" x="504" y="36" width="72" height="52" rx="6" />
      <text class="t-sm t-b" x="540" y="62">softmax</text>
      <rect class="n-tip" x="604" y="36" width="96" height="52" rx="6" />
      <text class="t-sm t-b t-on-tip" x="652" y="54">Olasılıklar</text>
      <text class="t-xs t-on-tip" x="652" y="72">toplamı 1</text>
      <path class="l" d="M144 62 H168" marker-end="url(#lmf7-ah)" />
      <path class="l" d="M312 62 H336" marker-end="url(#lmf7-ah)" />
      <path class="l" d="M476 62 H500" marker-end="url(#lmf7-ah)" />
      <path class="l" d="M576 62 H600" marker-end="url(#lmf7-ah)" />

      <text class="t-sm t-b t-start" x="20" y="124">Oyuncak örnek: "kedi" sonrası</text>
      <rect class="n-info" x="20" y="138" width="124" height="124" rx="6" />
      <text class="t-sm t-mono t-on-info" x="82" y="180">0,8</text>
      <text class="t-sm t-mono t-on-info" x="82" y="200">−0,2</text>
      <text class="t-sm t-mono t-on-info" x="82" y="220">0,5</text>
      <rect class="n-accent" x="172" y="138" width="140" height="124" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="242" y="180">her token'ın</text>
      <text class="t-sm t-mono t-on-accent" x="242" y="200">vektörüyle</text>
      <text class="t-sm t-mono t-on-accent" x="242" y="220">nokta çarpım</text>
      <rect class="n-warn" x="340" y="138" width="136" height="124" rx="6" />
      <text class="t-sm t-mono t-on-warn" x="408" y="160">süt 2,1</text>
      <text class="t-sm t-mono t-on-warn" x="408" y="180">uyudu 1,6</text>
      <text class="t-sm t-mono t-on-warn" x="408" y="200">mama 0,88</text>
      <text class="t-sm t-mono t-on-warn" x="408" y="220">su −0,22</text>
      <text class="t-sm t-mono t-on-warn" x="408" y="240">kemik −1,02</text>
      <rect class="n" x="504" y="138" width="72" height="124" rx="6" />
      <text class="t-sm t-b" x="540" y="200">softmax</text>
      <rect class="n-tip" x="604" y="138" width="96" height="124" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="652" y="160">0,489</text>
      <text class="t-sm t-mono t-on-tip" x="652" y="180">0,297</text>
      <text class="t-sm t-mono t-on-tip" x="652" y="200">0,144</text>
      <text class="t-sm t-mono t-on-tip" x="652" y="220">0,048</text>
      <text class="t-sm t-mono t-on-tip" x="652" y="240">0,022</text>
      <path class="l" d="M144 200 H168" marker-end="url(#lmf7-ah)" />
      <path class="l" d="M312 200 H336" marker-end="url(#lmf7-ah)" />
      <path class="l" d="M476 200 H500" marker-end="url(#lmf7-ah)" />
      <path class="l" d="M576 200 H600" marker-end="url(#lmf7-ah)" />
    </svg>
  </DiagramFrame>
</template>
