<template>
  <DiagramFrame caption="Kapsüllenmiş versiyonda dışarıdaki kod yalnızca metotları çağırabilir. Para çıkaran her metot aynı private kural metodundan geçer; yeni bir kural yalnızca oraya eklenir. Veriye doğrudan yazma girişimini derleyici reddeder.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="opb7-title opb7-desc">
      <title id="opb7-title">Kapsüllenmiş hesap: kural tek bir yerde</title>
      <desc id="opb7-desc">Solda üç çağrı var: ayse.ParaCek, ayse.HavaleYap ve ayse._bakiye alanına doğrudan yazma girişimi. İlk ikisi Hesap nesnesinin ParaCek ve HavaleYap metotlarına ulaşır. Bu iki metot private EngelVarMi metoduna gider; EngelVarMi gizli _bakiye ve _donduruldu alanlarını korur. ParaYatir metodu da alanlara bağlıdır. Doğrudan yazma girişimi nesnenin sınırında CS0122 hatasıyla durur.</desc>
      <defs>
        <marker id="opb7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opb7-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="58" width="196" height="44" rx="6" />
      <text class="t-xs t-mono" x="118" y="80">ayse.ParaCek(40m)</text>
      <rect class="n-strong" x="20" y="118" width="196" height="44" rx="6" />
      <text class="t-xs t-mono" x="118" y="140">ayse.HavaleYap(mert, 40m)</text>
      <rect class="n-danger" x="20" y="214" width="196" height="44" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="118" y="236">ayse._bakiye = -5000m</text>

      <rect class="n" x="256" y="20" width="444" height="262" rx="10" />
      <text class="t-sm t-b" x="478" y="40">Hesap nesnesi</text>

      <rect class="n-info" x="276" y="58" width="150" height="44" rx="6" />
      <text class="t-xs t-mono t-on-info" x="351" y="80">ParaCek</text>
      <rect class="n-info" x="276" y="118" width="150" height="44" rx="6" />
      <text class="t-xs t-mono t-on-info" x="351" y="140">HavaleYap</text>
      <rect class="n-info" x="276" y="214" width="150" height="44" rx="6" />
      <text class="t-xs t-mono t-on-info" x="351" y="236">ParaYatir</text>

      <rect class="n-warn" x="466" y="70" width="214" height="60" rx="6" />
      <text class="t-sm t-b t-mono t-on-warn" x="573" y="92">EngelVarMi</text>
      <text class="t-xs t-on-warn" x="573" y="112">private, tek kural noktası</text>
      <text class="t-xs t-warn" x="590" y="149">yeni kural yalnızca buraya</text>

      <rect class="n-accent" x="466" y="168" width="214" height="90" rx="6" />
      <text class="t-sm t-b t-on-accent" x="573" y="190">private alanlar</text>
      <text class="t-xs t-mono t-on-accent" x="573" y="216">_bakiye</text>
      <text class="t-xs t-mono t-on-accent" x="573" y="238">_donduruldu</text>

      <path class="l" d="M216 80 H274" marker-end="url(#opb7-ah)" />
      <path class="l" d="M216 140 H274" marker-end="url(#opb7-ah)" />
      <path class="l" d="M426 80 L464 92" marker-end="url(#opb7-ah)" />
      <path class="l" d="M426 140 L464 112" marker-end="url(#opb7-ah)" />
      <path class="l" d="M486 130 V166" marker-end="url(#opb7-ah)" />
      <path class="l" d="M426 236 H464" marker-end="url(#opb7-ah)" />

      <path class="l-danger l-dash" d="M216 236 H252" marker-end="url(#opb7-ahd)" />
      <text class="t-xs t-danger" x="236" y="272">✗ CS0122</text>
    </svg>
  </DiagramFrame>
</template>
