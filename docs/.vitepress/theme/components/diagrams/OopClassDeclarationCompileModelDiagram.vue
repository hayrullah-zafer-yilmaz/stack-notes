<template>
  <DiagramFrame caption="C++ ile C# sınıfları derleyiciye farklı yollarla tanıtır. C++'ta her .cpp dosyası ayrı derlenir; bir dosyanın başka dosyadaki sınıfı görebilmesi için sınıfın bildirimi başlık dosyasından #include ile kopyalanır ve bağlayıcı tanımları sonradan eşleştirir. C#'ta projedeki bütün dosyalar birlikte derlenir; ortaya çıkan derleme, kodun yanında tür bilgisini de taşır.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="c301c-title c301c-desc">
      <title id="c301c-title">C++ ve C# derleme modelleri</title>
      <desc id="c301c-desc">Solda C++: ders.h başlık dosyası include oklarıyla main.cpp ve ders.cpp dosyalarına kopyalanır. Her biri ayrı derlenip main.o ve ders.o dosyalarına dönüşür, bağlayıcı ikisini birleştirir. Sağda C#: Program.cs, Ders.cs ve Ogrenci.cs dosyaları tek bir derleyici çalışmasına girer ve kod ile tür bilgisini taşıyan bir dll üretir.</desc>
      <defs>
        <marker id="c301c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="180" y="18">C++: her dosya ayrı derlenir</text>
      <text class="t-sm t-b" x="545" y="18">C#: bütün dosyalar birlikte</text>
      <path class="l l-thin l-dash" d="M360 10 V300" />

      <rect class="n-info" x="105" y="34" width="150" height="44" rx="6" />
      <text class="t-sm t-mono t-b t-on-info" x="180" y="50">ders.h</text>
      <text class="t-xs t-on-info" x="180" y="68">sınıf tanımı, bildirimler</text>

      <path class="l" d="M150 78 V96 H100 V112" marker-end="url(#c301c-ah)" />
      <path class="l" d="M210 78 V96 H260 V112" marker-end="url(#c301c-ah)" />
      <text class="t-xs t-mono t-muted" x="180" y="104">#include</text>

      <rect class="n" x="30" y="114" width="140" height="44" rx="6" />
      <text class="t-sm t-mono t-b" x="100" y="130">main.cpp</text>
      <text class="t-xs t-muted" x="100" y="148">sınıfı kullanır</text>
      <rect class="n" x="190" y="114" width="140" height="44" rx="6" />
      <text class="t-sm t-mono t-b" x="260" y="130">ders.cpp</text>
      <text class="t-xs t-muted" x="260" y="148">üye tanımları</text>

      <path class="l" d="M100 158 V180" marker-end="url(#c301c-ah)" />
      <path class="l" d="M260 158 V180" marker-end="url(#c301c-ah)" />
      <text class="t-xs t-muted" x="180" y="170">ayrı ayrı derlenir</text>

      <rect class="n" x="40" y="182" width="120" height="34" rx="6" />
      <text class="t-sm t-mono" x="100" y="199">main.o</text>
      <rect class="n" x="200" y="182" width="120" height="34" rx="6" />
      <text class="t-sm t-mono" x="260" y="199">ders.o</text>

      <path class="l" d="M100 216 V232 H160 V244" marker-end="url(#c301c-ah)" />
      <path class="l" d="M260 216 V232 H200 V244" marker-end="url(#c301c-ah)" />

      <rect class="n-warn" x="80" y="246" width="200" height="44" rx="6" />
      <text class="t-sm t-b t-on-warn" x="180" y="262">bağlayıcı (linker)</text>
      <text class="t-xs t-on-warn" x="180" y="280">bildirimleri tanımlarla eşler</text>

      <rect class="n" x="392" y="46" width="96" height="40" rx="6" />
      <text class="t-xs t-mono t-b" x="440" y="66">Program.cs</text>
      <rect class="n" x="497" y="46" width="96" height="40" rx="6" />
      <text class="t-xs t-mono t-b" x="545" y="66">Ders.cs</text>
      <rect class="n" x="602" y="46" width="96" height="40" rx="6" />
      <text class="t-xs t-mono t-b" x="650" y="66">Ogrenci.cs</text>

      <path class="l" d="M440 86 V104 H520 V122" marker-end="url(#c301c-ah)" />
      <path class="l" d="M545 86 V122" marker-end="url(#c301c-ah)" />
      <path class="l" d="M650 86 V104 H570 V122" marker-end="url(#c301c-ah)" />

      <rect class="n-accent" x="425" y="124" width="240" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="545" y="141">C# derleyicisi</text>
      <text class="t-xs t-on-accent" x="545" y="160">hepsini tek seferde okur</text>

      <path class="l" d="M545 174 V204" marker-end="url(#c301c-ah)" />

      <rect class="n-tip" x="445" y="206" width="200" height="50" rx="6" />
      <text class="t-sm t-mono t-b t-on-tip" x="545" y="223">Okul.dll</text>
      <text class="t-xs t-on-tip" x="545" y="242">kod + tür bilgisi (metadata)</text>

      <text class="t-xs t-muted" x="545" y="282">ön bildirim ve başlık dosyası yok</text>
    </svg>
  </DiagramFrame>
</template>
