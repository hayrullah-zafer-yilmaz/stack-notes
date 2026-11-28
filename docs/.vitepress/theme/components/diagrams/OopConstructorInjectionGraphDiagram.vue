<template>
  <DiagramFrame caption="Solda bileşim kökü: Programın giriş noktasındaki birkaç satır bütün somut nesneleri new ile kurar ve her birini ihtiyacı olan yapıcıya verir. Sağda ortaya çıkan nesne grafiği: HatirlatmaServisi yalnızca soyutlamaları tanır, hangi somut nesnenin arkalarında durduğunu bileşim kökü belirler.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="c510a-title c510a-desc">
      <title id="c510a-title">Bileşim kökü ve kurduğu nesne grafiği</title>
      <desc id="c510a-desc">Soldaki büyük kutu Program.cs'teki bileşim köküdür ve sırayla depoyu, SMS ayarlarını, SMS göndericisini, saati ve en son HatirlatmaServisi'ni kuran satırları içerir. Sağa giden bir ok sağdaki grafiği gösterir: Üstte HatirlatmaServisi, ondan aşağı inen bir hattan üç kutuya oklar gider: IRandevuDeposu arkasında BellekRandevuDeposu, IBildirimGonderici arkasında SmsGonderici, TimeProvider arkasında TimeProvider.System.</desc>
      <defs>
        <marker id="c510a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c510a-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="30" width="290" height="240" rx="8" />
      <text class="t-sm t-b t-on-accent" x="165" y="54">Bileşim kökü (Program.cs)</text>
      <text class="t-xs t-mono t-start t-on-accent" x="34" y="88">depo = new BellekRandevuDeposu(...)</text>
      <text class="t-xs t-mono t-start t-on-accent" x="34" y="112">ayarlar = new SmsAyarlari("KLINIK")</text>
      <text class="t-xs t-mono t-start t-on-accent" x="34" y="136">gonderici = new SmsGonderici(ayarlar)</text>
      <text class="t-xs t-mono t-start t-on-accent" x="34" y="160">saat = TimeProvider.System</text>
      <text class="t-xs t-mono t-start t-on-accent" x="34" y="184">servis = new HatirlatmaServisi(</text>
      <text class="t-xs t-mono t-start t-on-accent" x="34" y="204">    depo, gonderici, saat)</text>
      <text class="t-xs t-on-accent" x="165" y="246">bütün new çağrıları burada</text>

      <path class="l-accent" d="M310 150 H376" marker-end="url(#c510a-aha)" />
      <text class="t-xs t-accent" x="343" y="138">kurar</text>

      <rect class="n-strong" x="380" y="30" width="320" height="64" rx="8" />
      <text class="t-sm t-b" x="540" y="52">HatirlatmaServisi</text>
      <text class="t-xs t-muted" x="540" y="76">readonly alanlarında yalnızca soyutlamalar</text>

      <path class="l" d="M410 94 V244" />
      <path class="l" d="M410 132 H438" marker-end="url(#c510a-ah)" />
      <path class="l" d="M410 188 H438" marker-end="url(#c510a-ah)" />
      <path class="l" d="M410 244 H438" marker-end="url(#c510a-ah)" />

      <rect class="n-info" x="440" y="110" width="260" height="44" rx="6" />
      <text class="t-xs t-mono t-b t-on-info" x="570" y="125">IRandevuDeposu</text>
      <text class="t-xs t-on-info" x="570" y="143">BellekRandevuDeposu</text>

      <rect class="n-info" x="440" y="166" width="260" height="44" rx="6" />
      <text class="t-xs t-mono t-b t-on-info" x="570" y="181">IBildirimGonderici</text>
      <text class="t-xs t-on-info" x="570" y="199">SmsGonderici (SmsAyarlari ile)</text>

      <rect class="n-info" x="440" y="222" width="260" height="44" rx="6" />
      <text class="t-xs t-mono t-b t-on-info" x="570" y="237">TimeProvider</text>
      <text class="t-xs t-on-info" x="570" y="255">TimeProvider.System</text>
    </svg>
  </DiagramFrame>
</template>
