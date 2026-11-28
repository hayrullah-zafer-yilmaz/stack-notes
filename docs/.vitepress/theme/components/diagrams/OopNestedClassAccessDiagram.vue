<template>
  <DiagramFrame caption="Kuyruk sınıfı ve içindeki iki tür. Gezgin, dış sınıfın private alanı _bas'ı bir Kuyruk referansı üzerinden okuyabilir ve private Dugum türünü kullanabilir. Dışarıdaki kod public olan Kuyruk.Gezgin'e ulaşır, private olan Kuyruk.Dugum'a ise ulaşamaz ve CS0122 hatası alır.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="c315a-title c315a-desc">
      <title id="c315a-title">İç içe türlerde erişim</title>
      <desc id="c315a-desc">Solda Kuyruk sınıfını temsil eden büyük bir kutu var. İçinde private _bas alanı, public Gezgin sınıfı ve private Dugum sınıfı duruyor. Gezgin'den _bas alanına ve Dugum'a izinli oklar gidiyor. Sağdaki Program kutusundan Gezgin'e izinli bir ok, Dugum'a ise kesik çizgili, CS0122 hatasıyla reddedilen bir ok gidiyor.</desc>
      <defs>
        <marker id="c315a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c315a-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="20" width="440" height="250" rx="8" />
      <text class="t-sm t-b t-mono t-start" x="40" y="42">class Kuyruk</text>

      <rect class="n-warn" x="44" y="64" width="190" height="34" rx="6" />
      <text class="t-xs t-mono t-on-warn" x="139" y="81">private Dugum? _bas</text>

      <rect class="n-tip" x="44" y="150" width="190" height="60" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="139" y="170">public class Gezgin</text>
      <text class="t-xs t-on-tip" x="139" y="192">Current, MoveNext()</text>

      <rect class="n-info" x="270" y="150" width="170" height="60" rx="6" />
      <text class="t-xs t-mono t-on-info" x="355" y="170">private class Dugum</text>
      <text class="t-xs t-on-info" x="355" y="192">Deger, Sonraki</text>

      <path class="l-tip" d="M139 150 V102" marker-end="url(#c315a-ah)" />
      <text class="t-xs t-tip t-start" x="149" y="126">kuyruk._bas ile okur</text>

      <path class="l-tip" d="M234 180 H266" marker-end="url(#c315a-ah)" />
      <text class="t-xs t-muted" x="252" y="226">kullanır</text>

      <rect class="n" x="540" y="150" width="160" height="60" rx="6" />
      <text class="t-sm t-b" x="620" y="170">Program</text>
      <text class="t-xs t-muted" x="620" y="192">dışarıdaki kod</text>

      <path class="l-danger l-dash" d="M540 180 H444" marker-end="url(#c315a-ahd)" />
      <text class="t-xs t-mono t-danger" x="492" y="166">Kuyruk.Dugum</text>
      <text class="t-xs t-danger" x="492" y="196">private: CS0122</text>

      <path class="l-tip" d="M620 210 V246 H139 V214" marker-end="url(#c315a-ah)" />
      <text class="t-xs t-mono t-tip" x="540" y="236">Kuyruk.Gezgin: public</text>

      <text class="t-xs t-muted" x="360" y="296">İç içe türler dış sınıfın üyesidir: özel üyelere erişir, ama dış nesneyi yapıcısından alır.</text>
    </svg>
  </DiagramFrame>
</template>
