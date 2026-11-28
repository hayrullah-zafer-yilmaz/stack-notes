<template>
  <DiagramFrame caption="RAG hattındaki önbellek katmanları. Soru önce cevap önbelleğine bakar; isabet olursa hat hiç çalışmaz. Iska olursa sorgu gömülür, parçalar getirilir, prompt kurulur ve model çağrılır; her adımın kendi önbelleği ve kendi anahtarı vardır. Prompt önbelleği sizin değil sağlayıcının tarafındadır ve yalnızca prompt'un başındaki sabit kısım için işe yarar. Bir belge değiştiğinde ona dayanan getirme ve cevap kayıtları silinir; gömme kaydı yalnızca değişen parça için yenilenir.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="r12l-title r12l-desc">
      <title id="r12l-title">RAG hattında önbellek katmanları</title>
      <desc id="r12l-desc">Üst satırda soru, sorgu gömme, getirme, prompt kurma ve LLM kutuları soldan sağa oklarla bağlıdır. Alt satırda dört önbellek kutusu vardır ve her biri kesikli bir çizgiyle üstteki adıma bağlıdır: sorunun altında cevap önbelleği, gömmenin altında gömme önbelleği, getirmenin altında getirme önbelleği, LLM'in altında sağlayıcıdaki prompt önbelleği. Her önbellek kutusunda anahtarının neyden oluştuğu yazar.</desc>
      <defs>
        <marker id="r12l-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="40" width="110" height="50" rx="8" />
      <text class="t-sm t-b" x="75" y="65">Soru</text>
      <path class="l" d="M130 65 H146" marker-end="url(#r12l-ah)" />

      <rect class="n-info" x="150" y="40" width="125" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="212" y="65">Sorgu gömme</text>
      <path class="l" d="M275 65 H286" marker-end="url(#r12l-ah)" />

      <rect class="n-info" x="290" y="40" width="150" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="365" y="65">Getirme</text>
      <path class="l" d="M440 65 H456" marker-end="url(#r12l-ah)" />

      <rect class="n" x="460" y="40" width="90" height="50" rx="8" />
      <text class="t-sm t-b" x="505" y="65">Prompt</text>
      <path class="l" d="M550 65 H566" marker-end="url(#r12l-ah)" />

      <rect class="n-tip" x="570" y="40" width="130" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="635" y="65">LLM</text>

      <path class="l l-thin l-dash" d="M75 90 V136 M212 90 V136 M365 90 V136 M635 90 V136" />

      <rect class="n-accent" x="10" y="140" width="135" height="80" rx="8" />
      <text class="t-sm t-b t-on-accent" x="77" y="160">Cevap önbelleği</text>
      <text class="t-xs t-on-accent" x="77" y="180">tam ya da anlamsal</text>
      <text class="t-xs t-on-accent" x="77" y="198">yetki izi + soru</text>

      <rect class="n-accent" x="150" y="140" width="125" height="80" rx="8" />
      <text class="t-sm t-b t-on-accent" x="212" y="160">Gömme önbelleği</text>
      <text class="t-xs t-on-accent" x="212" y="180">model + metin özeti</text>
      <text class="t-xs t-on-accent" x="212" y="198">uzun ömürlü</text>

      <rect class="n-accent" x="290" y="140" width="150" height="80" rx="8" />
      <text class="t-sm t-b t-on-accent" x="365" y="160">Getirme önbelleği</text>
      <text class="t-xs t-on-accent" x="365" y="180">sorgu, filtre, yetki,</text>
      <text class="t-xs t-on-accent" x="365" y="198">indeks sürümü</text>

      <rect class="n-warn" x="560" y="140" width="150" height="80" rx="8" />
      <text class="t-sm t-b t-on-warn" x="635" y="160">Prompt önbelleği</text>
      <text class="t-xs t-on-warn" x="635" y="180">sağlayıcıda</text>
      <text class="t-xs t-on-warn" x="635" y="198">sabit önek, kısa ömür</text>

      <text class="t-xs t-muted" x="360" y="246">Önce cevap önbelleğine bakılır; ıska olursa hat çalışır ve her adım kendi önbelleğini dener.</text>
      <text class="t-xs t-muted" x="360" y="266">Belge değişince ona dayanan getirme ve cevap kayıtları silinir.</text>
    </svg>
  </DiagramFrame>
</template>
