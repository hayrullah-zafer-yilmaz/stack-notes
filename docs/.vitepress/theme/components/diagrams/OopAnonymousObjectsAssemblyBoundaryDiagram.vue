<template>
  <DiagramFrame caption="Anonim nesne derleme birimi sınırında. Kutuphane derlemesindeki metot anonim nesneyi object olarak döndürür; nesnenin türü o derlemeye ait, public olmayan bir sınıftır. Program derlemesinden ToString ve yansıma nesneye ulaşır, ama dynamic çağrısı türün üyelerini göremez ve RuntimeBinderException fırlatır.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="c414c-title c414c-desc">
      <title id="c414c-title">Anonim tür, derleme birimi sınırında dynamic ile görünmez</title>
      <desc id="c414c-desc">Solda Kutuphane derlemesi paneli var. İçinde Kaynak.EnGenc metodu ve onun döndürdüğü, public olmayan, mühürlü anonim tür kutusu duruyor. Sağda Program derlemesi paneli var. İçinde üç çağrı kutusu alt alta: ToString çağrısı yeşil ve sonucu Ad = Can, Yas = 19; yansıma ile GetProperty çağrısı yeşil ve sonucu Can; dynamic ile ogrenci.Ad çağrısı kırmızı ve sonucu RuntimeBinderException. Üç kutudan da sol paneldeki nesneye ok gidiyor; kırmızı ok kesik çizgili.</desc>
      <defs>
        <marker id="c414c-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c414c-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="290" height="230" rx="10" />
      <text class="t-sm t-b" x="165" y="36">Kutuphane derlemesi</text>
      <rect class="n" x="45" y="56" width="240" height="40" rx="6" />
      <text class="t-xs t-mono" x="165" y="80">object Kaynak.EnGenc()</text>
      <path class="l l-thin" d="M165 96 V116" />
      <rect class="n-strong" x="45" y="118" width="240" height="96" rx="6" />
      <text class="t-xs t-b" x="165" y="140">anonim tür</text>
      <text class="t-xs t-mono" x="165" y="162">&lt;&gt;f__AnonymousType0`2</text>
      <text class="t-xs" x="165" y="184">public değil, mühürlü</text>
      <text class="t-xs t-mono" x="165" y="204">Ad = Can, Yas = 19</text>

      <rect class="n-ghost" x="400" y="10" width="300" height="230" rx="10" />
      <text class="t-sm t-b" x="550" y="36">Program derlemesi</text>

      <rect class="n-tip" x="420" y="56" width="260" height="44" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="550" y="74">nesne.ToString()</text>
      <text class="t-xs t-on-tip" x="550" y="92">çalışır: { Ad = Can, Yas = 19 }</text>

      <rect class="n-tip" x="420" y="116" width="260" height="44" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="550" y="134">GetType().GetProperty("Ad")</text>
      <text class="t-xs t-on-tip" x="550" y="152">çalışır: Can</text>

      <rect class="n-danger" x="420" y="176" width="260" height="44" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="550" y="194">dynamic: ogrenci.Ad</text>
      <text class="t-xs t-on-danger" x="550" y="212">RuntimeBinderException</text>

      <path class="l-tip" d="M420 78 C360 78 350 140 288 145" marker-end="url(#c414c-aht)" />
      <path class="l-tip" d="M420 138 C360 138 350 160 288 162" marker-end="url(#c414c-aht)" />
      <path class="l-danger l-dash" d="M420 198 C360 198 350 186 288 186" marker-end="url(#c414c-ahd)" />

      <text class="t-xs t-muted" x="360" y="266">dynamic, üyeleri çağıran derlemenin erişim haklarıyla arar; public olmayan tür ona object görünür.</text>
    </svg>
  </DiagramFrame>
</template>
