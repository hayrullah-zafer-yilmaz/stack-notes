<template>
  <DiagramFrame caption="Cezalar, model logitleri ürettikten sonra ve token seçilmeden önce uygulanır. Ceza adımı, o ana kadar üretilen token'ların sayaçlarına bakar. Seçilen her token sayaçlara eklenir ve bir sonraki adımın cezasını değiştirir. Hugging Face transformers'ta ceza işlemcileri sıcaklık, top-k ve top-p adımlarından önce çalışır.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="lmh3-title lmh3-desc">
      <title id="lmh3-title">Cezaların üretim hattındaki yeri</title>
      <desc id="lmh3-desc">Soldan sağa altı kutu: logitler, cezalar, sıcaklık, kesme (top-k, top-p), softmax ve seçim. Seçimden aşağıya bir ok, üretilen token'ların sayaçlarını tutan kutuya gider. Bu kutudan cezalar kutusuna geri bir ok döner.</desc>
      <defs>
        <marker id="lmh3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmh3-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="40" width="102" height="60" rx="6" />
      <text class="t-b" x="61" y="61">Logitler</text>
      <text class="t-xs t-muted" x="61" y="81">ham puanlar</text>

      <rect class="n-accent" x="128" y="40" width="102" height="60" rx="6" />
      <text class="t-b t-on-accent" x="179" y="61">Cezalar</text>
      <text class="t-xs t-on-accent" x="179" y="81">geçmişe göre</text>

      <rect class="n" x="246" y="40" width="102" height="60" rx="6" />
      <text class="t-b" x="297" y="61">Sıcaklık</text>
      <text class="t-xs t-muted" x="297" y="81">ölçekler</text>

      <rect class="n" x="364" y="40" width="102" height="60" rx="6" />
      <text class="t-b" x="415" y="61">Kesme</text>
      <text class="t-xs t-muted" x="415" y="81">top-k, top-p</text>

      <rect class="n" x="482" y="40" width="102" height="60" rx="6" />
      <text class="t-b" x="533" y="61">Softmax</text>
      <text class="t-xs t-muted" x="533" y="81">olasılık</text>

      <rect class="n-tip" x="600" y="40" width="102" height="60" rx="6" />
      <text class="t-b t-on-tip" x="651" y="61">Seçim</text>
      <text class="t-xs t-on-tip" x="651" y="81">token seç</text>

      <path class="l" d="M112 70 H124" marker-end="url(#lmh3-ah)" />
      <path class="l" d="M230 70 H242" marker-end="url(#lmh3-ah)" />
      <path class="l" d="M348 70 H360" marker-end="url(#lmh3-ah)" />
      <path class="l" d="M466 70 H478" marker-end="url(#lmh3-ah)" />
      <path class="l" d="M584 70 H596" marker-end="url(#lmh3-ah)" />

      <rect class="n-info" x="246" y="150" width="340" height="58" rx="6" />
      <text class="t-b t-on-info" x="416" y="170">Üretilen token'lar ve sayaçları</text>
      <text class="t-xs t-on-info" x="416" y="190">kahve: 3 · çok: 2 · güzel: 1 · sıcak: 1</text>

      <path class="l" d="M651 100 V179 H590" marker-end="url(#lmh3-ah)" />
      <text class="t-xs t-muted t-start" x="660" y="140">ekle</text>
      <path class="l-accent" d="M246 179 H179 V104" marker-end="url(#lmh3-ah-accent)" />
      <text class="t-xs t-accent t-end" x="170" y="140">sayaçları oku</text>
    </svg>
  </DiagramFrame>
</template>
