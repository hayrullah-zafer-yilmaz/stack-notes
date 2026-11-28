<template>
  <DiagramFrame caption="Yapıcı yarıda kaldığında iki dilin davranışı. Solda C#: Nesnenin belleği yapıcıdan önce ayrılmıştı; yapıcı istisna fırlatınca new referans döndürmez, ama çöp toplayıcı daha sonra yarım nesnenin sonlandırıcısını yine çalıştırır ve _tampon null'dır. Sağda C++: Taban sınıf ve ilk iki üye kurulduktan sonra dipnot istisna fırlatır; kurulmuş parçalar ters sırayla yıkılır, ek hiç kurulmaz ve Rapor tam kurulmadığı için ~Rapor() çalışmaz.">
    <svg viewBox="0 0 720 264" role="img" aria-labelledby="c509c-title c509c-desc">
      <title id="c509c-title">Kurulumun ortasında istisna: C# ve C++</title>
      <desc id="c509c-desc">İki panel var. Solda C#: bellek ayrıldı ve alanlar null; yapıcıda _dosyaAdi atandı; ThrowIfNegativeOrZero istisna fırlattı; new referans döndürmedi; daha sonra çöp toplayıcı sonlandırıcıyı çalıştırdı ve _tampon yine null. Sağda C++: Belge (taban), baslik ve govde kuruldu; dipnot istisna fırlattı; ek hiç kurulmadı. Dipnottan yukarı giden bir ok geri sarmayı gösteriyor: önce govde, sonra baslik, en son Belge yıkıldı. Altta ~Rapor() çalışmaz yazıyor.</desc>
      <defs>
        <marker id="c509c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c509c-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="8" width="330" height="248" rx="8" />
      <text class="t-sm t-b" x="185" y="26">C#: RaporYazici</text>

      <rect class="n-plain" x="40" y="44" width="290" height="26" rx="5" />
      <text class="t-xs" x="185" y="57">bellek ayrıldı, alanlar null</text>
      <path class="l" d="M185 70 L185 82" marker-end="url(#c509c-ah)" />
      <rect class="n-plain" x="40" y="84" width="290" height="26" rx="5" />
      <text class="t-xs" x="185" y="97">yapıcı: _dosyaAdi = aylik.txt</text>
      <path class="l" d="M185 110 L185 122" marker-end="url(#c509c-ah)" />
      <rect class="n-danger" x="40" y="124" width="290" height="26" rx="5" />
      <text class="t-xs t-on-danger" x="185" y="137">istisna: sayfaBoyu 0</text>
      <path class="l" d="M185 150 L185 162" marker-end="url(#c509c-ah)" />
      <rect class="n-plain" x="40" y="164" width="290" height="26" rx="5" />
      <text class="t-xs" x="185" y="177">new referans döndürmez</text>
      <path class="l-dash" d="M185 190 L185 202" marker-end="url(#c509c-ah)" />
      <rect class="n-warn" x="40" y="204" width="290" height="40" rx="5" />
      <text class="t-xs t-on-warn" x="185" y="217">daha sonra: sonlandırıcı çalışır</text>
      <text class="t-xs t-on-warn" x="185" y="233">_tampon yine null</text>

      <rect class="n-ghost" x="370" y="8" width="330" height="248" rx="8" />
      <text class="t-sm t-b" x="535" y="26">C++: Rapor</text>

      <rect class="n-tip" x="390" y="44" width="150" height="26" rx="5" />
      <text class="t-xs t-on-tip" x="465" y="57">Belge (taban) kuruldu</text>
      <rect class="n-tip" x="390" y="78" width="150" height="26" rx="5" />
      <text class="t-xs t-on-tip" x="465" y="91">baslik kuruldu</text>
      <rect class="n-tip" x="390" y="112" width="150" height="26" rx="5" />
      <text class="t-xs t-on-tip" x="465" y="125">govde kuruldu</text>
      <rect class="n-danger" x="390" y="146" width="150" height="26" rx="5" />
      <text class="t-xs t-on-danger" x="465" y="159">dipnot: istisna</text>
      <rect class="n-ghost" x="390" y="180" width="150" height="26" rx="5" />
      <text class="t-xs t-muted" x="465" y="193">ek: hiç kurulmadı</text>

      <path class="l-warn" d="M542 159 L560 159 L560 57 L546 57" marker-end="url(#c509c-ahw)" />
      <text class="t-xs t-warn t-start" x="568" y="125">1. yıkıldı</text>
      <text class="t-xs t-warn t-start" x="568" y="91">2. yıkıldı</text>
      <text class="t-xs t-warn t-start" x="568" y="57">3. yıkıldı</text>
      <text class="t-xs t-warn t-start" x="568" y="159">geri sarma</text>

      <text class="t-xs t-mono" x="535" y="232">~Rapor() çalışmaz</text>
    </svg>
  </DiagramFrame>
</template>
