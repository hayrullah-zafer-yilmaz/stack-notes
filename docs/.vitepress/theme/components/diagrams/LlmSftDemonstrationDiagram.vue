<template>
  <DiagramFrame caption="InstructGPT'nin ilk adımı olan denetimli ince ayar (Ouyang ve ark. 2022). Prompt'lar OpenAI API'sine gelen isteklerden ve etiketleyicilerin yazdıklarından toplanır. Yaklaşık 40 kişilik bir ekip bunlara örnek cevaplar yazar. GPT-3 bu örneklerle 16 tur eğitilir. Ödül modeli ve pekiştirmeli öğrenme adımları ileriki bir bölümün konusudur.">
    <svg viewBox="0 0 720 160" role="img" aria-labelledby="lmm12-title lmm12-desc">
      <title id="lmm12-title">InstructGPT'de SFT verisinin ve modelinin oluşturulması</title>
      <desc id="lmm12-desc">Soldan sağa beş kutu: prompt'lar, etiketleyiciler, SFT verisi, ince ayar ve SFT modeli. SFT modelinden sonra kesikli bir ok, ödül modeli ve PPO adımlarının ileride geldiğini gösterir.</desc>
      <defs>
        <marker id="lmm12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="30" width="116" height="80" rx="6" />
      <text class="t-sm t-b" x="78" y="52">Prompt'lar</text>
      <text class="t-xs t-muted" x="78" y="74">API'den ve</text>
      <text class="t-xs t-muted" x="78" y="91">elle yazılmış</text>

      <rect class="n" x="161" y="30" width="116" height="80" rx="6" />
      <text class="t-sm t-b" x="219" y="52">Etiketleyiciler</text>
      <text class="t-xs t-muted" x="219" y="74">yaklaşık 40 kişi</text>
      <text class="t-xs t-muted" x="219" y="91">cevap yazar</text>

      <rect class="n-info" x="302" y="30" width="116" height="80" rx="6" />
      <text class="t-sm t-b t-on-info" x="360" y="52">SFT verisi</text>
      <text class="t-xs t-on-info" x="360" y="74">yaklaşık 13 bin</text>
      <text class="t-xs t-on-info" x="360" y="91">eğitim prompt'u</text>

      <rect class="n-accent" x="443" y="30" width="116" height="80" rx="6" />
      <text class="t-sm t-b t-on-accent" x="501" y="52">İnce ayar</text>
      <text class="t-xs t-on-accent" x="501" y="74">GPT-3 üzerinde</text>
      <text class="t-xs t-on-accent" x="501" y="91">16 tur</text>

      <rect class="n-tip" x="584" y="30" width="116" height="80" rx="6" />
      <text class="t-sm t-b t-on-tip" x="642" y="52">SFT modeli</text>
      <text class="t-xs t-on-tip" x="642" y="74">talimat izler,</text>
      <text class="t-xs t-on-tip" x="642" y="91">RLHF öncesi</text>

      <path class="l" d="M136 70 H157" marker-end="url(#lmm12-ah)" />
      <path class="l" d="M277 70 H298" marker-end="url(#lmm12-ah)" />
      <path class="l" d="M418 70 H439" marker-end="url(#lmm12-ah)" />
      <path class="l" d="M559 70 H580" marker-end="url(#lmm12-ah)" />

      <path class="l l-dash" d="M642 110 V140 H520" marker-end="url(#lmm12-ah)" />
      <text class="t-xs t-muted t-end" x="512" y="140">sonraki adımlar: ödül modeli ve PPO (ileriki bölüm)</text>
    </svg>
  </DiagramFrame>
</template>
