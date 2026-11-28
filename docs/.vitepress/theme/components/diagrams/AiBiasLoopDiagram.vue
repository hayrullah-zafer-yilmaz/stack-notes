<template>
  <DiagramFrame caption="Önyargı döngüsü. Model geçmiş kararların kaydından öğrenir, yeni kararlar verir ve bu kararların sonuçları yeniden veri olur. Verideki bir eğilim düzeltilmezse her turda kendini doğrular: yalnızca seçilen kişilerin sonucunu gözlediğiniz için, seçilmeyenlerin başarılı olup olmayacağını hiç öğrenemezsiniz.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="yzi3-title yzi3-desc">
      <title id="yzi3-title">Önyargının kendini besleyen döngüsü</title>
      <desc id="yzi3-desc">Dört kutu bir döngü oluşturur: geçmiş veri, model, yeni kararlar ve yeni veri. Oklar saat yönünde ilerler. Ortada önyargı döngüsü yazar.</desc>
      <defs>
        <marker id="yzi3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="260" y="20" width="200" height="64" rx="6" />
      <text class="t-b" x="360" y="42">Geçmiş veri</text>
      <text class="t-sm t-muted" x="360" y="64">insan kararlarının kaydı</text>

      <rect class="n-accent" x="490" y="128" width="200" height="64" rx="6" />
      <text class="t-b t-on-accent" x="590" y="150">Model</text>
      <text class="t-sm t-on-accent" x="590" y="172">örüntüleri öğrenir</text>

      <rect class="n" x="260" y="236" width="200" height="64" rx="6" />
      <text class="t-b" x="360" y="258">Yeni kararlar</text>
      <text class="t-sm t-muted" x="360" y="280">kime kredi, kime iş?</text>

      <rect class="n" x="30" y="128" width="200" height="64" rx="6" />
      <text class="t-b" x="130" y="150">Yeni veri</text>
      <text class="t-sm t-muted" x="130" y="172">seçilenlerin sonuçları</text>

      <path class="l-danger" d="M460 52 H590 V124" marker-end="url(#yzi3-ah)" />
      <path class="l-danger" d="M590 192 V268 H464" marker-end="url(#yzi3-ah)" />
      <path class="l-danger" d="M260 268 H130 V196" marker-end="url(#yzi3-ah)" />
      <path class="l-danger" d="M130 128 V52 H256" marker-end="url(#yzi3-ah)" />

      <text class="t-b t-danger" x="360" y="136">önyargı döngüsü</text>
      <text class="t-sm t-muted" x="360" y="160">verideki eğilim kararlara,</text>
      <text class="t-sm t-muted" x="360" y="178">kararlar yeni veriye geçer</text>
    </svg>
  </DiagramFrame>
</template>
