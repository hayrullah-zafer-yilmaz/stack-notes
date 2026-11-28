<template>
  <DiagramFrame caption="Düşünce zincirini istemenin dört yolu. Üçü prompt'a bir şey ekler: adımları yazılmış örnekler, tek bir tetikleyici cümle ya da modele ürettirilmiş örnekler. Akıl yürüten modellerde ise adımlar modelin kendi düşünce bölümündedir. Hangisini seçerseniz seçin, adımları ve cevabı ayrı bölümlere yazdırmak programın cevabı güvenle okumasını sağlar.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="ped2-title ped2-desc">
      <title id="ped2-title">Düşünce zinciri türleri</title>
      <desc id="ped2-desc">Dört sütun: az örnekli CoT (Wei ve arkadaşları, 2022), örneksiz CoT (Kojima ve arkadaşları, 2022), otomatik CoT (Zhang ve arkadaşları, 2022) ve akıl yürüten model (2024 ve sonrası). Her sütunda prompt'ta ne olduğu, bir artı ve bir eksi yazılı. Altta yatay bir kutu: yapılandırılmış CoT, adımlar dusunce etiketinde, cevap cevap etiketinde.</desc>

      <rect class="n-accent" x="20" y="20" width="160" height="196" rx="6" />
      <text class="t-sm t-b t-on-accent" x="100" y="42">Az örnekli CoT</text>
      <text class="t-xs t-on-accent" x="100" y="60">Wei vd., 2022</text>
      <text class="t-xs t-on-accent" x="100" y="98">Adımları yazılmış</text>
      <text class="t-xs t-on-accent" x="100" y="114">birkaç örnek</text>
      <text class="t-xs t-on-accent" x="100" y="160">+ biçimi siz belirlersiniz</text>
      <text class="t-xs t-on-accent" x="100" y="182">− örnek yazmak emek ister</text>

      <rect class="n-info" x="193" y="20" width="160" height="196" rx="6" />
      <text class="t-sm t-b t-on-info" x="273" y="42">Örneksiz CoT</text>
      <text class="t-xs t-on-info" x="273" y="60">Kojima vd., 2022</text>
      <text class="t-xs t-on-info" x="273" y="98">Tek bir cümle:</text>
      <text class="t-xs t-on-info" x="273" y="114">"Adım adım düşünelim"</text>
      <text class="t-xs t-on-info" x="273" y="160">+ en ucuz yol</text>
      <text class="t-xs t-on-info" x="273" y="182">− biçim kontrol edilemez</text>

      <rect class="n-tip" x="366" y="20" width="160" height="196" rx="6" />
      <text class="t-sm t-b t-on-tip" x="446" y="42">Otomatik CoT</text>
      <text class="t-xs t-on-tip" x="446" y="60">Zhang vd., 2022</text>
      <text class="t-xs t-on-tip" x="446" y="98">Modelin ürettiği</text>
      <text class="t-xs t-on-tip" x="446" y="114">örnek çözümler</text>
      <text class="t-xs t-on-tip" x="446" y="160">+ elle örnek gerekmez</text>
      <text class="t-xs t-on-tip" x="446" y="182">− örnekler hatalı olabilir</text>

      <rect class="n-strong" x="539" y="20" width="160" height="196" rx="6" />
      <text class="t-sm t-b" x="619" y="42">Akıl yürüten model</text>
      <text class="t-xs t-muted" x="619" y="60">2024 ve sonrası</text>
      <text class="t-xs" x="619" y="98">CoT modelin içinde,</text>
      <text class="t-xs" x="619" y="114">prompt'ta istenmez</text>
      <text class="t-xs" x="619" y="160">+ hedef ve kısıt yeter</text>
      <text class="t-xs" x="619" y="182">− düşünce gizli, ücretli</text>

      <rect class="n-ghost" x="20" y="236" width="679" height="46" rx="6" />
      <text class="t-sm t-b" x="360" y="252">Her durumda: yapılandırılmış CoT</text>
      <text class="t-xs t-mono" x="360" y="270">adımlar &lt;dusunce&gt; ... &lt;/dusunce&gt;   cevap &lt;cevap&gt; ... &lt;/cevap&gt;</text>
    </svg>
  </DiagramFrame>
</template>
