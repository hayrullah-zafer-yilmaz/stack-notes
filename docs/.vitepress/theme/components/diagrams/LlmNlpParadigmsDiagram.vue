<template>
  <DiagramFrame caption="Liu ve arkadaşlarının 2021 taramasına göre doğal dil işlemede dört dönem. Her dönemde araştırmacının emeği başka bir yere kayar: önce elle seçilen özelliklere, sonra ağ mimarisine, sonra ön eğitim amacına, en sonunda da görevin prompt olarak nasıl yazılacağına.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="lme8-title lme8-desc">
      <title id="lme8-title">Doğal dil işlemede dört paradigma</title>
      <desc id="lme8-desc">Yukarıdan aşağı dört kutu oklarla bağlanır. Birinci: tam denetimli öğrenme, sinir ağı öncesi, özellik mühendisliği. İkinci: tam denetimli öğrenme, sinir ağlarıyla, mimari mühendisliği. Üçüncü: ön eğit ve ince ayar yap, 2017 ile 2019 arası, amaç mühendisliği. Dördüncü ve vurgulu olan: ön eğit, prompt ver, tahmin et, 2021, prompt mühendisliği.</desc>
      <defs>
        <marker id="lme8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="20" width="680" height="56" rx="6" />
      <text class="t-b t-start" x="36" y="38">Tam denetimli öğrenme, sinir ağı öncesi</text>
      <text class="t-sm t-muted t-start" x="36" y="60">Özellik mühendisliği: elle özellik seçimi</text>
      <text class="t-sm t-end" x="684" y="48">Örnek: kelime, sözcük türü, cümle uzunluğu</text>

      <rect class="n" x="20" y="92" width="680" height="56" rx="6" />
      <text class="t-b t-start" x="36" y="110">Tam denetimli öğrenme, sinir ağlarıyla</text>
      <text class="t-sm t-muted t-start" x="36" y="132">Mimari mühendisliği: hangi ağ yapısı?</text>
      <text class="t-sm t-end" x="684" y="120">Örnek: evrişimli, yinelemeli ağlar</text>

      <rect class="n-info" x="20" y="164" width="680" height="56" rx="6" />
      <text class="t-b t-start t-on-info" x="36" y="182">Ön eğit, ince ayar yap (2017–2019)</text>
      <text class="t-sm t-start t-on-info" x="36" y="204">Amaç mühendisliği: hangi eğitim amacı?</text>
      <text class="t-sm t-end t-on-info" x="684" y="192">Örnek: BERT'in maskeli dil modeli amacı</text>

      <rect class="n-accent" x="20" y="236" width="680" height="56" rx="6" />
      <text class="t-b t-start t-on-accent" x="36" y="254">Ön eğit, prompt ver, tahmin et (2021)</text>
      <text class="t-sm t-start t-on-accent" x="36" y="276">Prompt mühendisliği: görev nasıl yazılır?</text>
      <text class="t-sm t-end t-on-accent" x="684" y="264">Örnek: elle yazılmış ya da aranmış şablonlar</text>

      <path class="l" d="M360 76 V88" marker-end="url(#lme8-ah)" />
      <path class="l" d="M360 148 V160" marker-end="url(#lme8-ah)" />
      <path class="l" d="M360 220 V232" marker-end="url(#lme8-ah)" />
    </svg>
  </DiagramFrame>
</template>
