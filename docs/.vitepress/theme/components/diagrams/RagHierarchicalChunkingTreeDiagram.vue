<template>
  <DiagramFrame caption="Hiyerarşik parçalama belgeyi bir ağaç olarak okur. Paragrafı olan her bölüm bir parça üretir ve parça, kökten kendi bölümüne kadar olan başlık yolunu taşır. Yalnızca başlığı olan “1. Yıllık izin” düğümü parça üretmez, ama başlığı çocuklarının yolunda yaşamaya devam eder.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r06a-title r06a-desc">
      <title id="r06a-title">Belge ağacından bölüm yollu parçalara</title>
      <desc id="r06a-desc">Solda izin politikasının ağacı: kök İzin Politikası, altında 1. Yıllık izin ve 2. Hastalık izni, onların altında 1.1 Hak edilen süre, 1.2 Devretme ve 2.1 Rapor teslimi. Sağda her satırın karşısında bir parça kartı: p0, p1, p2, p3 ve p4; her kartta düzey ve bölüm yolu yazar. 1. Yıllık izin satırının karşısında kesikli bir kutu var: paragraf yok, parça üretilmez.</desc>
      <defs>
        <marker id="r06a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="14">Belge ağacı</text>
      <text class="t-sm t-b t-start" x="365" y="14">Parçalar (kimlik · düzey · bölüm yolu)</text>

      <path class="l l-thin" d="M32 54 V244 H70" />
      <path class="l l-thin" d="M32 98 H50" />
      <path class="l l-thin" d="M62 98 V174 H90" />
      <path class="l l-thin" d="M62 130 H90" />
      <path class="l l-thin" d="M82 258 V278 H100" />

      <rect class="n-strong" x="20" y="26" width="170" height="28" rx="6" />
      <text class="t-xs t-b" x="105" y="40">İzin Politikası</text>

      <rect class="n" x="50" y="84" width="170" height="28" rx="6" />
      <text class="t-xs" x="135" y="98">1. Yıllık izin</text>

      <rect class="n" x="90" y="116" width="170" height="28" rx="6" />
      <text class="t-xs" x="175" y="130">1.1 Hak edilen süre</text>

      <rect class="n" x="90" y="160" width="170" height="28" rx="6" />
      <text class="t-xs" x="175" y="174">1.2 Devretme</text>

      <rect class="n" x="70" y="230" width="170" height="28" rx="6" />
      <text class="t-xs" x="155" y="244">2. Hastalık izni</text>

      <rect class="n" x="100" y="264" width="170" height="28" rx="6" />
      <text class="t-xs" x="185" y="278">2.1 Rapor teslimi</text>

      <path class="l l-dash" d="M190 40 H361" marker-end="url(#r06a-ah)" />
      <path class="l l-dash" d="M260 130 H361" marker-end="url(#r06a-ah)" />
      <path class="l l-dash" d="M260 174 H361" marker-end="url(#r06a-ah)" />
      <path class="l l-dash" d="M240 244 H361" marker-end="url(#r06a-ah)" />
      <path class="l l-dash" d="M270 278 H361" marker-end="url(#r06a-ah)" />

      <rect class="n-info" x="365" y="24" width="340" height="32" rx="6" />
      <text class="t-xs t-on-info t-start" x="375" y="40">p0 · 1 · İzin Politikası</text>

      <rect class="n-ghost" x="365" y="82" width="340" height="32" rx="6" />
      <text class="t-xs t-muted" x="535" y="98">paragraf yok: parça üretilmez</text>

      <rect class="n-info" x="365" y="114" width="340" height="32" rx="6" />
      <text class="t-xs t-on-info t-start" x="375" y="130">p1 · 3 · İzin Politikası &gt; 1. Yıllık izin &gt; 1.1 …</text>

      <rect class="n-info" x="365" y="158" width="340" height="32" rx="6" />
      <text class="t-xs t-on-info t-start" x="375" y="174">p2 · 3 · İzin Politikası &gt; 1. Yıllık izin &gt; 1.2 …</text>

      <rect class="n-info" x="365" y="228" width="340" height="32" rx="6" />
      <text class="t-xs t-on-info t-start" x="375" y="244">p3 · 2 · İzin Politikası &gt; 2. Hastalık izni</text>

      <rect class="n-info" x="365" y="262" width="340" height="32" rx="6" />
      <text class="t-xs t-on-info t-start" x="375" y="278">p4 · 3 · İzin Politikası &gt; 2. Hastalık izni &gt; 2.1 …</text>

      <text class="t-xs t-muted t-start" x="285" y="208">her parça yolunu taşır</text>
    </svg>
  </DiagramFrame>
</template>
