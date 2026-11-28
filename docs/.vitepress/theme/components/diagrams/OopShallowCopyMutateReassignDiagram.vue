<template>
  <DiagramFrame caption="Solda paylaşılan listeyi değiştirmek: kopya.Dersler.Add çağrısı iki nesnenin ortak gösterdiği listeye eleman ekler, değişiklik asılda da görünür. Sağda alanı yeniden atamak: kopya.Dersler yeni bir listeyi göstermeye başlar, asılın alanı eski listeyi göstermeye devam eder.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="c406b-title c406b-desc">
      <title id="c406b-title">Paylaşılan nesneyi değiştirmek ve alanı yeniden atamak</title>
      <desc id="c406b-desc">Sol panelde asil.Dersler ve kopya.Dersler aynı listeyi gösteriyor ve Add çağrısı bu listeyi değiştiriyor. Sağ panelde asil.Dersler eski listeyi, kopya.Dersler ise yeni oluşturulan Kimya listesini gösteriyor.</desc>
      <defs>
        <marker id="c406b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c406b-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c406b-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="330" height="260" rx="10" />
      <rect class="n-ghost" x="370" y="10" width="330" height="260" rx="10" />
      <text class="t-sm t-b t-danger" x="185" y="34">Değiştirmek</text>
      <text class="t-xs t-mono t-danger" x="185" y="54">kopya.Dersler.Add("Fizik")</text>
      <text class="t-sm t-b t-tip" x="535" y="34">Yeniden atamak</text>
      <text class="t-xs t-mono t-tip" x="535" y="54">kopya.Dersler = ["Kimya"]</text>

      <rect class="n" x="36" y="76" width="130" height="36" rx="6" />
      <text class="t-xs t-mono" x="101" y="98">asil.Dersler</text>
      <rect class="n" x="204" y="76" width="130" height="36" rx="6" />
      <text class="t-xs t-mono" x="269" y="98">kopya.Dersler</text>
      <path class="l-danger" d="M101 112 L162 168" marker-end="url(#c406b-ahd)" />
      <path class="l-danger" d="M269 112 L208 168" marker-end="url(#c406b-ahd)" />
      <rect class="n-danger" x="90" y="172" width="190" height="52" rx="8" />
      <text class="t-xs t-b t-on-danger" x="185" y="193">tek List&lt;string&gt;</text>
      <text class="t-xs t-on-danger" x="185" y="212">Matematik, Fizik</text>
      <text class="t-xs t-danger" x="185" y="252">asıl da değişir</text>

      <rect class="n" x="386" y="76" width="130" height="36" rx="6" />
      <text class="t-xs t-mono" x="451" y="98">asil.Dersler</text>
      <rect class="n" x="554" y="76" width="130" height="36" rx="6" />
      <text class="t-xs t-mono" x="619" y="98">kopya.Dersler</text>
      <path class="l" d="M451 112 V168" marker-end="url(#c406b-ah)" />
      <path class="l-tip" d="M619 112 V168" marker-end="url(#c406b-aht)" />
      <rect class="n" x="386" y="172" width="130" height="52" rx="8" />
      <text class="t-xs t-b" x="451" y="193">eski liste</text>
      <text class="t-xs" x="451" y="212">Matematik, Fizik</text>
      <rect class="n-tip" x="554" y="172" width="130" height="52" rx="8" />
      <text class="t-xs t-b t-on-tip" x="619" y="193">yeni liste</text>
      <text class="t-xs t-on-tip" x="619" y="212">Kimya</text>
      <text class="t-xs t-tip" x="535" y="252">asıl etkilenmez</text>
    </svg>
  </DiagramFrame>
</template>
