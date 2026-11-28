<template>
  <DiagramFrame caption="Statik yapıcı başlatmanın zamanını sabitler. Statik yapıcı varsa ilk nesne ya da ilk statik üye erişimi başlatmayı tetikler: önce alan başlatıcıları yazılış sırasıyla, sonra statik yapıcının gövdesi çalışır. Statik yapıcı yoksa tür beforefieldinit olarak işaretlenir ve başlatıcılar ilk statik alan okumasından önce, çalışma zamanının seçtiği herhangi bir anda çalışabilir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c507a-title c507a-desc">
      <title id="c507a-title">Statik yapıcı varken ve yokken statik başlatmanın zamanı</title>
      <desc id="c507a-desc">Üstteki satırda statik yapıcısı olan bir tür için dört adım soldan sağa sıralanmış: ilk erişim, alan başlatıcıları, statik yapıcının gövdesi, tetikleyen satırın devam etmesi. Alttaki satırda statik yapıcısı olmayan tür için program başlangıcı ile ilk statik alan okuması arasında kesik çizgili bir aralık var; başlatıcılar bu aralığın herhangi bir anında çalışabilir ve statik metot çağrısı başlatmayı tetiklemez.</desc>
      <defs>
        <marker id="c507a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="28">Statik yapıcı var: zaman kesin</text>

      <rect class="n" x="20" y="44" width="150" height="60" rx="6" />
      <text class="t-xs t-b" x="95" y="64">1. ilk erişim</text>
      <text class="t-xs" x="95" y="86">new ya da statik üye</text>

      <rect class="n-info" x="196" y="44" width="150" height="60" rx="6" />
      <text class="t-xs t-b t-on-info" x="271" y="64">2. alan başlatıcıları</text>
      <text class="t-xs t-on-info" x="271" y="86">yazılış sırasıyla</text>

      <rect class="n-accent" x="372" y="44" width="150" height="60" rx="6" />
      <text class="t-xs t-b t-on-accent" x="447" y="64">3. statik yapıcı</text>
      <text class="t-xs t-on-accent" x="447" y="86">bir kez, kilit altında</text>

      <rect class="n" x="548" y="44" width="152" height="60" rx="6" />
      <text class="t-xs t-b" x="624" y="64">4. tetikleyen satır</text>
      <text class="t-xs" x="624" y="86">kaldığı yerden sürer</text>

      <path class="l" d="M170 74 H194" marker-end="url(#c507a-ah)" />
      <path class="l" d="M346 74 H370" marker-end="url(#c507a-ah)" />
      <path class="l" d="M522 74 H546" marker-end="url(#c507a-ah)" />

      <path class="l l-dash l-thin" d="M20 136 H700" />

      <text class="t-sm t-b t-start" x="20" y="166">Statik yapıcı yok (beforefieldinit): zaman esnek</text>

      <rect class="n" x="20" y="182" width="150" height="60" rx="6" />
      <text class="t-xs t-b" x="95" y="202">program başladı</text>
      <text class="t-xs" x="95" y="224">tür henüz hazır değil</text>

      <rect class="n-ghost" x="196" y="182" width="326" height="60" rx="6" />
      <text class="t-xs t-b" x="359" y="202">alan başlatıcıları bu aralıkta, herhangi bir anda</text>
      <text class="t-xs t-muted" x="359" y="224">statik metot çağrısı başlatmayı tetiklemez</text>

      <rect class="n-warn" x="548" y="182" width="152" height="60" rx="6" />
      <text class="t-xs t-b t-on-warn" x="624" y="202">ilk statik alan</text>
      <text class="t-xs t-on-warn" x="624" y="224">okumasından önce</text>

      <path class="l" d="M170 212 H194" marker-end="url(#c507a-ah)" />
      <path class="l" d="M522 212 H546" marker-end="url(#c507a-ah)" />

      <text class="t-xs t-muted" x="360" y="272">.NET 11'de gözlenen: başlatıcılar ilk alan okumasından hemen önce çalıştı</text>
      <text class="t-xs t-muted" x="360" y="290">belirtim yalnızca "ilk alan kullanımından önce" der</text>
    </svg>
  </DiagramFrame>
</template>
