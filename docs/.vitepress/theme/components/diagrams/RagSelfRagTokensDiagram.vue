<template>
  <DiagramFrame caption="Self-RAG'de bir cümlelik bölümün token dizisi. Model normal metnin arasına köşeli parantezli yansıtma token'ları üretir. Retrieve token'ı getirme gerekip gerekmediğini, IsRel pasajın ilgili olup olmadığını, IsSup cümlenin pasajla desteklenip desteklenmediğini, IsUse cevabın ne kadar yararlı olduğunu söyler. Token adları resmi koddaki yazımlarıyla gösterilmiştir.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="r10i-title r10i-desc">
      <title id="r10i-title">Self-RAG: metnin arasına üretilen yansıtma token'ları</title>
      <desc id="r10i-desc">Soldan sağa bir token dizisi: soru, Retrieval token'ı, paragraph etiketleri arasında getirilen pasaj, Relevant token'ı, üretilen cümle, Fully supported token'ı ve Utility 5 token'ı. Yansıtma token'larının altında türleri ve sordukları soru yazar: Retrieve getireyim mi, IsRel pasaj ilgili mi, IsSup cümle destekleniyor mu, IsUse cevap yararlı mı.</desc>
      <defs>
        <marker id="r10i-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="360" y="22">model tek bir token dizisi üretir; zaman soldan sağa akar</text>
      <path class="l l-thin" d="M12 40 H704" marker-end="url(#r10i-ah)" />

      <rect class="n" x="12" y="60" width="62" height="40" rx="6" />
      <text class="t-xs t-b" x="43" y="80">soru</text>

      <rect class="n-accent" x="80" y="60" width="90" height="40" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="125" y="80">[Retrieval]</text>

      <rect class="n-info" x="176" y="60" width="104" height="40" rx="6" />
      <text class="t-xs t-on-info" x="228" y="74">pasaj d1</text>
      <text class="t-xs t-mono t-on-info" x="228" y="90">&lt;paragraph&gt;</text>

      <rect class="n-accent" x="286" y="60" width="84" height="40" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="328" y="80">[Relevant]</text>

      <rect class="n" x="376" y="60" width="86" height="40" rx="6" />
      <text class="t-xs t-b" x="419" y="80">cümle y1</text>

      <rect class="n-accent" x="468" y="60" width="134" height="40" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="535" y="80">[Fully supported]</text>

      <rect class="n-accent" x="608" y="60" width="96" height="40" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="656" y="80">[Utility:5]</text>

      <path class="l l-dash" d="M125 100 V130" />
      <path class="l l-dash" d="M328 100 V130" />
      <path class="l l-dash" d="M535 100 V130" />
      <path class="l l-dash" d="M656 100 V130" />

      <text class="t-sm t-b t-accent" x="125" y="146">Retrieve</text>
      <text class="t-xs t-muted" x="125" y="166">getireyim mi?</text>
      <text class="t-xs t-muted" x="125" y="184">yes / no / continue</text>

      <text class="t-sm t-b t-accent" x="328" y="146">IsRel</text>
      <text class="t-xs t-muted" x="328" y="166">pasaj ilgili mi?</text>
      <text class="t-xs t-muted" x="328" y="184">relevant / irrelevant</text>

      <text class="t-sm t-b t-accent" x="520" y="146">IsSup</text>
      <text class="t-xs t-muted" x="520" y="166">cümle destekleniyor mu?</text>
      <text class="t-xs t-muted" x="520" y="184">tam / kısmen / destek yok</text>

      <text class="t-sm t-b t-accent" x="656" y="146">IsUse</text>
      <text class="t-xs t-muted" x="656" y="166">yararlı mı?</text>
      <text class="t-xs t-muted" x="656" y="184">5 ... 1</text>

      <text class="t-xs t-muted" x="360" y="214">pasaj cevaba girdi olur; IsSup ve IsUse üretilen cümleye bakar</text>
    </svg>
  </DiagramFrame>
</template>
