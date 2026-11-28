<template>
  <DiagramFrame caption="JavaScript'teki yorum türleri. Dilin iki temel türü tek satırlık (//) ve çok satırlı (/* */) yorumdur. Hashbang yalnızca dosyanın başında, HTML benzeri yorumlar yalnızca klasik betiklerde geçerlidir. /** */ ve /*! */ ise dil kuralı değil, araçların tanıdığı çok satırlı yorum gelenekleridir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c2-title c2-desc">
      <title id="c2-title">Yorum türleri ağacı</title>
      <desc id="c2-desc">Kökte "Yorum (Comment)" kutusu vardır. Altında dört tür sıralanır: tek satırlık yorum (// ile başlar, satır sonuna kadar sürer, ES1), çok satırlı yorum (/* ile açılır, */ görülünce biter, ES1), hashbang (#! ile başlar, yalnızca ilk satırda, ES2023) ve HTML benzeri yorum (Annex B, yalnızca klasik betik). Çok satırlı yorumun altında iki gelenek yer alır: JSDoc belge yorumu /** */ ve önemli (lisans) yorumu /*! */.</desc>

      <rect class="n-strong" x="260" y="16" width="200" height="40" rx="6" />
      <text class="t-b" x="360" y="36">Yorum (Comment)</text>

      <path class="l" d="M360 56 V76" />
      <path class="l" d="M100.5 76 H619.5" />
      <path class="l" d="M100.5 76 V96" />
      <path class="l" d="M273.5 76 V96" />
      <path class="l" d="M446.5 76 V96" />
      <path class="l" d="M619.5 76 V96" />

      <rect class="n-accent" x="20" y="96" width="161" height="90" rx="6" />
      <text class="t-b t-on-accent" x="100.5" y="114">Tek satırlık</text>
      <text class="t-mono t-on-accent" x="100.5" y="136">// …</text>
      <text class="t-xs t-on-accent" x="100.5" y="158">satır sonuna kadar</text>
      <text class="t-xs t-on-accent" x="100.5" y="174">ES1 (1997)</text>

      <rect class="n-accent" x="193" y="96" width="161" height="90" rx="6" />
      <text class="t-b t-on-accent" x="273.5" y="114">Çok satırlı</text>
      <text class="t-mono t-on-accent" x="273.5" y="136">/* … */</text>
      <text class="t-xs t-on-accent" x="273.5" y="158">ilk */ görülünce biter</text>
      <text class="t-xs t-on-accent" x="273.5" y="174">ES1 (1997)</text>

      <rect class="n-info" x="366" y="96" width="161" height="90" rx="6" />
      <text class="t-b t-on-info" x="446.5" y="114">Hashbang</text>
      <text class="t-mono t-on-info" x="446.5" y="136">#! …</text>
      <text class="t-xs t-on-info" x="446.5" y="158">yalnızca ilk satırda</text>
      <text class="t-xs t-on-info" x="446.5" y="174">ES2023</text>

      <rect class="n-warn" x="539" y="96" width="161" height="90" rx="6" />
      <text class="t-b t-on-warn" x="619.5" y="114">HTML benzeri</text>
      <text class="t-mono t-on-warn" x="619.5" y="136">&lt;!--  --&gt;</text>
      <text class="t-xs t-on-warn" x="619.5" y="158">yalnızca klasik betikte</text>
      <text class="t-xs t-on-warn" x="619.5" y="174">Annex B, eski web mirası</text>

      <path class="l l-dash" d="M273.5 186 V206 H210 V226" />
      <path class="l l-dash" d="M273.5 206 H430 V226" />

      <rect class="n-ghost" x="110" y="226" width="200" height="56" rx="6" />
      <text class="t-b" x="210" y="244">JSDoc belge yorumu</text>
      <text class="t-sm t-mono" x="210" y="266">/** … */</text>

      <rect class="n-ghost" x="330" y="226" width="200" height="56" rx="6" />
      <text class="t-b" x="430" y="244">Önemli (lisans) yorumu</text>
      <text class="t-sm t-mono" x="430" y="266">/*! … */</text>

      <text class="t-xs t-muted t-start" x="550" y="238">Dil kuralı değil, araç</text>
      <text class="t-xs t-muted t-start" x="550" y="254">geleneği: motor için</text>
      <text class="t-xs t-muted t-start" x="550" y="270">ikisi de sıradan /* */</text>
    </svg>
  </DiagramFrame>
</template>
