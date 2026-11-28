<template>
  <DiagramFrame caption="Bildirimsel dillerin her birinin altında bir motor çalışır. Siz istenen sonucu yazarsınız; veritabanı, tarayıcı, düzenli ifade motoru ya da LINQ kütüphanesi bu tarifi buyurgan adımlara çevirir. Bildirimsel kod buyurgan kodu ortadan kaldırmaz, onu yazma işini motora devreder.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="opa8-title opa8-desc">
      <title id="opa8-title">Bildirimsel kodun altındaki motorlar</title>
      <desc id="opa8-desc">Dört sütun var: SQL, CSS, düzenli ifade ve LINQ. Her sütunun üstünde sizin yazdığınız kısa bir örnek var. Ortada onu işleyen motor var: veritabanı motoru sorgu planı seçer, tarayıcı yerleşimi hesaplar, düzenli ifade motoru bir eşleştirici kurar, LINQ kütüphanesi döngüleri çalıştırır. Altta motorun ürettiği buyurgan işler var: indeks mi tarama mı kararı, piksel konumları, karakter karakter deneme, foreach ve if.</desc>
      <defs>
        <marker id="opa8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="360" y="16">siz yazarsınız: ne istendiği; motor seçer: nasıl yapılacağı</text>

      <rect class="n-tip" x="16" y="28" width="160" height="66" rx="6" />
      <text class="t-sm t-b t-on-tip" x="96" y="48">SQL</text>
      <text class="t-xs t-mono t-on-tip" x="96" y="74">WHERE puan &gt;= 50</text>

      <rect class="n-tip" x="192" y="28" width="160" height="66" rx="6" />
      <text class="t-sm t-b t-on-tip" x="272" y="48">CSS</text>
      <text class="t-xs t-mono t-on-tip" x="272" y="74">nav { display: flex }</text>

      <rect class="n-tip" x="368" y="28" width="160" height="66" rx="6" />
      <text class="t-sm t-b t-on-tip" x="448" y="48">Düzenli ifade</text>
      <text class="t-xs t-mono t-on-tip" x="448" y="74">\d{2}\.\d{2}\.\d{4}</text>

      <rect class="n-tip" x="544" y="28" width="160" height="66" rx="6" />
      <text class="t-sm t-b t-on-tip" x="624" y="48">LINQ</text>
      <text class="t-xs t-mono t-on-tip" x="624" y="74">where o.Puan &gt;= 50</text>

      <path class="l" d="M96 94 V126" marker-end="url(#opa8-ah)" />
      <path class="l" d="M272 94 V126" marker-end="url(#opa8-ah)" />
      <path class="l" d="M448 94 V126" marker-end="url(#opa8-ah)" />
      <path class="l" d="M624 94 V126" marker-end="url(#opa8-ah)" />


      <rect class="n-strong" x="16" y="130" width="160" height="62" rx="6" />
      <text class="t-sm t-b" x="96" y="150">Veritabanı motoru</text>
      <text class="t-xs t-muted" x="96" y="174">sorgu planı seçer</text>

      <rect class="n-strong" x="192" y="130" width="160" height="62" rx="6" />
      <text class="t-sm t-b" x="272" y="150">Tarayıcı</text>
      <text class="t-xs t-muted" x="272" y="174">yerleşimi hesaplar</text>

      <rect class="n-strong" x="368" y="130" width="160" height="62" rx="6" />
      <text class="t-sm t-b" x="448" y="150">Regex motoru</text>
      <text class="t-xs t-muted" x="448" y="174">eşleştirici kurar</text>

      <rect class="n-strong" x="544" y="130" width="160" height="62" rx="6" />
      <text class="t-sm t-b" x="624" y="150">LINQ kütüphanesi</text>
      <text class="t-xs t-muted" x="624" y="174">döngüleri çalıştırır</text>

      <path class="l" d="M96 192 V224" marker-end="url(#opa8-ah)" />
      <path class="l" d="M272 192 V224" marker-end="url(#opa8-ah)" />
      <path class="l" d="M448 192 V224" marker-end="url(#opa8-ah)" />
      <path class="l" d="M624 192 V224" marker-end="url(#opa8-ah)" />

      <rect class="n-info" x="16" y="228" width="160" height="50" rx="6" />
      <text class="t-xs t-on-info" x="96" y="253">indeks mi, tarama mı?</text>

      <rect class="n-info" x="192" y="228" width="160" height="50" rx="6" />
      <text class="t-xs t-on-info" x="272" y="253">piksel konumları</text>

      <rect class="n-info" x="368" y="228" width="160" height="50" rx="6" />
      <text class="t-xs t-on-info" x="448" y="253">karakter karakter dener</text>

      <rect class="n-info" x="544" y="228" width="160" height="50" rx="6" />
      <text class="t-xs t-mono t-on-info" x="624" y="253">foreach, if</text>

      <text class="t-xs t-muted" x="360" y="302">en altta her zaman buyurgan adımlar çalışır; farkı, o adımları sizin değil motorun yazmasıdır</text>
    </svg>
  </DiagramFrame>
</template>
