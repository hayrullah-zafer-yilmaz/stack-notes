<template>
  <DiagramFrame caption="İki yol aynı göreve varır. Sıfırdan eğitimde model rastgele ağırlıklarla başlar ve dilin kendisini de öğrenmek zorundadır; bunun için dev bir veri ve büyük bir hesaplama gerekir. Transfer öğrenmede ise ön eğitimi başkası bir kez yapmıştır. Siz hazır modeli indirir, küçük bir görev verisiyle kısa bir ince ayar yaparsınız.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="lma5-title lma5-desc">
      <title id="lma5-title">Sıfırdan eğitim ile önceden eğitilmiş modelden başlama</title>
      <desc id="lma5-desc">Üst sırada sıfırdan eğitim: rastgele ağırlıklar, trilyonlarca token ve aylarca süren eğitim, göreve hazır model. Alt sırada transfer öğrenme: indirilen hazır model, birkaç bin örnek ve saatler süren ince ayar, göreve hazır model.</desc>
      <defs>
        <marker id="lma5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lma5-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="22">Sıfırdan eğitim</text>
      <rect class="n" x="20" y="36" width="150" height="64" rx="6" />
      <text class="t-b" x="95" y="58">Rastgele</text>
      <text class="t-xs t-muted" x="95" y="80">ağırlıklar</text>
      <path class="l" d="M170 68 H226" marker-end="url(#lma5-ah)" />
      <rect class="n-warn" x="230" y="36" width="260" height="64" rx="6" />
      <text class="t-sm t-b t-on-warn" x="360" y="58">Trilyonlarca token, aylar,</text>
      <text class="t-xs t-on-warn" x="360" y="80">binlerce GPU · dil de sıfırdan öğrenilir</text>
      <path class="l" d="M490 68 H546" marker-end="url(#lma5-ah)" />
      <rect class="n" x="550" y="36" width="150" height="64" rx="6" />
      <text class="t-b" x="625" y="58">Göreve hazır</text>
      <text class="t-xs t-muted" x="625" y="80">model</text>

      <text class="t-sm t-b t-start" x="20" y="142">Transfer öğrenme</text>
      <rect class="n-accent" x="20" y="156" width="150" height="64" rx="6" />
      <text class="t-b t-on-accent" x="95" y="178">Hazır model</text>
      <text class="t-xs t-on-accent" x="95" y="200">ön eğitimi yapılmış</text>
      <path class="l-accent" d="M170 188 H226" marker-end="url(#lma5-ah-accent)" />
      <rect class="n-tip" x="230" y="156" width="260" height="64" rx="6" />
      <text class="t-sm t-b t-on-tip" x="360" y="178">Birkaç bin örnek, saatler,</text>
      <text class="t-xs t-on-tip" x="360" y="200">tek ya da birkaç GPU · ince ayar</text>
      <path class="l-accent" d="M490 188 H546" marker-end="url(#lma5-ah-accent)" />
      <rect class="n" x="550" y="156" width="150" height="64" rx="6" />
      <text class="t-b" x="625" y="178">Göreve hazır</text>
      <text class="t-xs t-muted" x="625" y="200">model</text>

      <text class="t-xs t-muted" x="360" y="244">Süre ve örnek sayıları büyüklük sırasını göstermek içindir; gerçek değerler modele ve göreve göre değişir.</text>
    </svg>
  </DiagramFrame>
</template>
