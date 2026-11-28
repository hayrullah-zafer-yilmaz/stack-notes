<template>
  <DiagramFrame caption="Bir STRIPS eyleminin uygulanması. kahveyi_al eyleminin ön koşullarının hepsi önceki durumda bulunduğu için eylem yapılabilir. Silme listesindeki olgular çıkarılır, ekleme listesindeki olgular eklenir. Listelerde adı geçmeyen robot_mutfakta olgusu olduğu gibi kalır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yzf3-title yzf3-desc">
      <title id="yzf3-title">STRIPS eylemi: ön koşullar, silme listesi ve ekleme listesi</title>
      <desc id="yzf3-desc">Solda önceki durum kutusunda robot_mutfakta, kahve_mutfakta ve eli_bos olguları yazar. Ortada kahveyi_al eylemi üç bölümle gösterilir: ön koşullar robot_mutfakta, kahve_mutfakta ve eli_bos; silme listesi kahve_mutfakta ve eli_bos; ekleme listesi kahve_robotta. Sağda sonraki durum kutusunda robot_mutfakta ve kahve_robotta yazar. Altta yeni durumun formülü verilir.</desc>
      <defs>
        <marker id="yzf3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="30" width="170" height="216" rx="6" />
      <text class="t-b" x="105" y="52">Önceki durum</text>
      <text class="t-sm t-mono" x="105" y="96">robot_mutfakta</text>
      <text class="t-sm t-mono t-danger" x="105" y="122">kahve_mutfakta</text>
      <text class="t-sm t-mono t-danger" x="105" y="148">eli_bos</text>

      <rect class="n-accent" x="210" y="30" width="300" height="34" rx="6" />
      <text class="t-b t-mono t-on-accent" x="360" y="47">kahveyi_al</text>

      <rect class="n-info" x="210" y="72" width="300" height="58" rx="6" />
      <text class="t-xs t-b t-on-info" x="360" y="86">Ön koşullar (hepsi durumda olmalı)</text>
      <text class="t-xs t-mono t-on-info" x="360" y="104">robot_mutfakta, kahve_mutfakta,</text>
      <text class="t-xs t-mono t-on-info" x="360" y="120">eli_bos</text>

      <rect class="n-danger" x="210" y="138" width="300" height="50" rx="6" />
      <text class="t-xs t-b t-on-danger" x="360" y="152">1. Silme listesi: bunlar çıkarılır</text>
      <text class="t-xs t-mono t-on-danger" x="360" y="172">kahve_mutfakta, eli_bos</text>

      <rect class="n-tip" x="210" y="196" width="300" height="50" rx="6" />
      <text class="t-xs t-b t-on-tip" x="360" y="210">2. Ekleme listesi: bunlar eklenir</text>
      <text class="t-xs t-mono t-on-tip" x="360" y="230">kahve_robotta</text>

      <path class="l" d="M190 138 H206" marker-end="url(#yzf3-ah)" />
      <path class="l" d="M510 138 H526" marker-end="url(#yzf3-ah)" />

      <rect class="n" x="530" y="30" width="170" height="216" rx="6" />
      <text class="t-b" x="615" y="52">Sonraki durum</text>
      <text class="t-sm t-mono" x="615" y="96">robot_mutfakta</text>
      <text class="t-sm t-mono t-tip" x="615" y="122">kahve_robotta</text>
      <text class="t-xs t-muted" x="615" y="206">robot_mutfakta değişmedi:</text>
      <text class="t-xs t-muted" x="615" y="222">listelerde adı geçmiyor</text>

      <text class="t-sm" x="360" y="278">yeni durum = (eski durum − silme listesi) ∪ ekleme listesi</text>
    </svg>
  </DiagramFrame>
</template>
