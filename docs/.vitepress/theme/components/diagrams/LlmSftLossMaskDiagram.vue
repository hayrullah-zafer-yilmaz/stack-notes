<template>
  <DiagramFrame caption="Bir sohbet örneğinin token'ları ve kayıp maskesi. Sistem ve kullanıcı mesajları, ayrıca asistan rol işareti modele bağlam olarak verilir ama kayba girmez: maskeleri 0, etiketleri -100'dür. Yalnızca asistanın cevabı ve onu bitiren işaret (maske 1) kayba girer. Token'lar ve kimlik numaraları sayfadaki Python örneğinden gelir.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="lmm11-title lmm11-desc">
      <title id="lmm11-title">SFT'de yalnızca cevap token'larını sayan kayıp maskesi</title>
      <desc id="lmm11-desc">Üç satır: system, user ve assistant mesajlarının token'ları. Her token'ın altında maske değeri ve etiket yazar. System ve user satırlarındaki bütün token'ların maskesi 0, etiketi -100'dür. Assistant satırında rol işaretinin maskesi 0, Başkent, Ankara ve bitiş işaretinin maskesi 1, etiketleri 10, 11 ve 4'tür.</desc>

      <text class="t-sm t-b t-start" x="20" y="59">system</text>
      <text class="t-xs t-muted t-end" x="128" y="92">maske</text>
      <text class="t-xs t-muted t-end" x="128" y="110">etiket</text>
      <rect class="n" x="140" y="44" width="82" height="30" rx="4" />
      <text class="t-xs t-mono" x="181" y="59">&lt;|system|&gt;</text>
      <text class="t-sm t-muted" x="181" y="92">0</text>
      <text class="t-xs t-muted" x="181" y="110">-100</text>
      <rect class="n" x="230" y="44" width="48" height="30" rx="4" />
      <text class="t-xs t-mono" x="254" y="59">Kısa</text>
      <text class="t-sm t-muted" x="254" y="92">0</text>
      <text class="t-xs t-muted" x="254" y="110">-100</text>
      <rect class="n" x="286" y="44" width="49" height="30" rx="4" />
      <text class="t-xs t-mono" x="310" y="59">cevap</text>
      <text class="t-sm t-muted" x="310" y="92">0</text>
      <text class="t-xs t-muted" x="310" y="110">-100</text>
      <rect class="n" x="343" y="44" width="48" height="30" rx="4" />
      <text class="t-xs t-mono" x="367" y="59">ver.</text>
      <text class="t-sm t-muted" x="367" y="92">0</text>
      <text class="t-xs t-muted" x="367" y="110">-100</text>
      <rect class="n" x="399" y="44" width="62" height="30" rx="4" />
      <text class="t-xs t-mono" x="430" y="59">&lt;|end|&gt;</text>
      <text class="t-sm t-muted" x="430" y="92">0</text>
      <text class="t-xs t-muted" x="430" y="110">-100</text>

      <text class="t-sm t-b t-start" x="20" y="151">user</text>
      <text class="t-xs t-muted t-end" x="128" y="184">maske</text>
      <text class="t-xs t-muted t-end" x="128" y="202">etiket</text>
      <rect class="n" x="140" y="136" width="69" height="30" rx="4" />
      <text class="t-xs t-mono" x="174" y="151">&lt;|user|&gt;</text>
      <text class="t-sm t-muted" x="174" y="184">0</text>
      <text class="t-xs t-muted" x="174" y="202">-100</text>
      <rect class="n" x="217" y="136" width="89" height="30" rx="4" />
      <text class="t-xs t-mono" x="262" y="151">Türkiye'nin</text>
      <text class="t-sm t-muted" x="262" y="184">0</text>
      <text class="t-xs t-muted" x="262" y="202">-100</text>
      <rect class="n" x="314" y="136" width="69" height="30" rx="4" />
      <text class="t-xs t-mono" x="348" y="151">başkenti</text>
      <text class="t-sm t-muted" x="348" y="184">0</text>
      <text class="t-xs t-muted" x="348" y="202">-100</text>
      <rect class="n" x="391" y="136" width="62" height="30" rx="4" />
      <text class="t-xs t-mono" x="422" y="151">neresi?</text>
      <text class="t-sm t-muted" x="422" y="184">0</text>
      <text class="t-xs t-muted" x="422" y="202">-100</text>
      <rect class="n" x="461" y="136" width="62" height="30" rx="4" />
      <text class="t-xs t-mono" x="492" y="151">&lt;|end|&gt;</text>
      <text class="t-sm t-muted" x="492" y="184">0</text>
      <text class="t-xs t-muted" x="492" y="202">-100</text>

      <text class="t-sm t-b t-start" x="20" y="243">assistant</text>
      <text class="t-xs t-muted t-end" x="128" y="276">maske</text>
      <text class="t-xs t-muted t-end" x="128" y="294">etiket</text>
      <rect class="n" x="140" y="228" width="102" height="30" rx="4" />
      <text class="t-xs t-mono" x="191" y="243">&lt;|assistant|&gt;</text>
      <text class="t-sm t-muted" x="191" y="276">0</text>
      <text class="t-xs t-muted" x="191" y="294">-100</text>
      <rect class="n-accent" x="250" y="228" width="62" height="30" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="281" y="243">Başkent</text>
      <text class="t-sm t-b t-accent" x="281" y="276">1</text>
      <text class="t-xs t-b t-accent" x="281" y="294">10</text>
      <rect class="n-accent" x="320" y="228" width="62" height="30" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="351" y="243">Ankara.</text>
      <text class="t-sm t-b t-accent" x="351" y="276">1</text>
      <text class="t-xs t-b t-accent" x="351" y="294">11</text>
      <rect class="n-accent" x="390" y="228" width="62" height="30" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="421" y="243">&lt;|end|&gt;</text>
      <text class="t-sm t-b t-accent" x="421" y="276">1</text>
      <text class="t-xs t-b t-accent" x="421" y="294">4</text>

      <text class="t-xs t-muted t-start" x="20" y="326">Toplam 14 token'dan yalnızca 3'ü kayba girer. -100, "bu konumu kayıpta atla" anlamına gelen bir işarettir.</text>
    </svg>
  </DiagramFrame>
</template>
