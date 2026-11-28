<template>
  <DiagramFrame caption="Bir LLM'in hayatı aşamalar halinde ilerler. Ön eğitim, ham metinden bir taban model çıkarır. Talimat ayarı ve tercih eğitimi onu istenen işi yapan bir modele, sohbet verisi de çok turlu konuşabilen bir modele çevirir. Akıl yürütme eğitimi, cevaptan önce uzun uzun düşünen modeller üretir. Her aşamanın çıktısı ayrı bir model olarak yayımlanabilir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="lma2-title lma2-desc">
      <title id="lma2-title">Eğitim derleminden akıl yürüten modele LLM aşamaları</title>
      <desc id="lma2-desc">Üst sırada soldan sağa: eğitim derlemi, ön eğitim okuyla taban model, talimat ayarı okuyla talimatla ayarlanmış model. Aşağı inen okla sohbet modeli, sola giden okla akıl yürüten model ve en solda uygulamalar kutusu.</desc>
      <defs>
        <marker id="lma2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lma2-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="30" width="170" height="70" rx="6" />
      <text class="t-b" x="105" y="50">Eğitim derlemi</text>
      <text class="t-xs t-muted" x="105" y="70">web, kitap, kod</text>
      <text class="t-xs t-muted" x="105" y="86">trilyonlarca token</text>

      <path class="l-accent" d="M190 65 H271" marker-end="url(#lma2-ah-accent)" />
      <text class="t-xs t-accent" x="232" y="52">ön eğitim</text>

      <rect class="n" x="275" y="30" width="170" height="70" rx="6" />
      <text class="t-b" x="360" y="54">Taban model</text>
      <text class="t-xs t-muted" x="360" y="76">metni sürdürür · 10.4</text>

      <path class="l-accent" d="M445 65 H526" marker-end="url(#lma2-ah-accent)" />
      <text class="t-xs t-accent" x="487" y="40">talimat</text>
      <text class="t-xs t-accent" x="487" y="53">ayarı</text>

      <rect class="n" x="530" y="30" width="170" height="70" rx="6" />
      <text class="t-sm t-b" x="615" y="54">Talimatla ayarlanmış</text>
      <text class="t-xs t-muted" x="615" y="76">istenen işi yapar · 10.5</text>

      <path class="l-accent" d="M615 100 V166" marker-end="url(#lma2-ah-accent)" />
      <text class="t-xs t-accent t-end" x="603" y="124">sohbet verisi,</text>
      <text class="t-xs t-accent t-end" x="603" y="142">tercih eğitimi</text>

      <rect class="n" x="530" y="170" width="170" height="70" rx="6" />
      <text class="t-b" x="615" y="194">Sohbet modeli</text>
      <text class="t-xs t-muted" x="615" y="216">roller, çok tur · 10.6</text>

      <path class="l-accent" d="M530 205 H449" marker-end="url(#lma2-ah-accent)" />
      <text class="t-xs t-accent" x="487" y="178">akıl yürütme</text>
      <text class="t-xs t-accent" x="487" y="191">için RL</text>

      <rect class="n-accent" x="275" y="170" width="170" height="70" rx="6" />
      <text class="t-b t-on-accent" x="360" y="194">Akıl yürüten model</text>
      <text class="t-xs t-on-accent" x="360" y="216">önce düşünür · 10.7</text>

      <path class="l l-dash" d="M275 205 H194" marker-end="url(#lma2-ah)" />
      <text class="t-xs t-muted" x="232" y="192">çıkarım</text>

      <rect class="n-tip" x="20" y="170" width="170" height="70" rx="6" />
      <text class="t-b t-on-tip" x="105" y="194">Uygulamalar</text>
      <text class="t-xs t-on-tip" x="105" y="216">API, sohbet botu, ajan</text>
    </svg>
  </DiagramFrame>
</template>
