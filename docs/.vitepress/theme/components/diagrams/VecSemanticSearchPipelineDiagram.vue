<template>
  <DiagramFrame caption="Anlamsal arama iki aşamada çalışır. Hazırlık aşamasında belgeler parçalara bölünür, her parça gömme modeliyle vektöre çevrilir, normalleştirilir ve üst verisiyle birlikte bir indekste saklanır. Bu iş belgeler değiştikçe yapılır. Sorgu aşamasında yalnızca sorgu vektöre çevrilir, indekste en yakın k vektör bulunur ve istenirse bu adaylar daha dikkatli bir modelle yeniden sıralanır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vcc19-title vcc19-desc">
      <title id="vcc19-title">Anlamsal aramanın iki aşaması</title>
      <desc id="vcc19-desc">Üst satır, hazırlık: belgeler, parçalara böl, gömme modeli, normalleştir, vektör indeksi ve üst veri. Alt satır, sorgu anı: kullanıcı sorgusu, aynı gömme modeli, en yakın k vektörü bul, isteğe bağlı yeniden sıralama, sonuçlar. İndeksten "en yakın k" kutusuna kesikli bir ok iner.</desc>
      <defs>
        <marker id="vcc19-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="22">Hazırlık: belgeler eklendikçe ya da değiştikçe</text>
      <rect class="n" x="20" y="38" width="100" height="56" rx="6" />
      <text class="t-sm" x="70" y="66">belgeler</text>
      <rect class="n" x="160" y="38" width="110" height="56" rx="6" />
      <text class="t-sm" x="215" y="58">parçalara</text>
      <text class="t-sm" x="215" y="76">böl</text>
      <rect class="n-accent" x="310" y="38" width="110" height="56" rx="6" />
      <text class="t-sm t-on-accent" x="365" y="58">gömme</text>
      <text class="t-sm t-on-accent" x="365" y="76">modeli</text>
      <rect class="n" x="460" y="38" width="100" height="56" rx="6" />
      <text class="t-sm" x="510" y="66">normalleştir</text>
      <rect class="n-strong" x="600" y="38" width="100" height="56" rx="6" />
      <text class="t-sm t-b" x="650" y="58">indeks</text>
      <text class="t-xs t-muted" x="650" y="78">vektör + üst veri</text>
      <path class="l" d="M120 66 H156" marker-end="url(#vcc19-ah)" />
      <path class="l" d="M270 66 H306" marker-end="url(#vcc19-ah)" />
      <path class="l" d="M420 66 H456" marker-end="url(#vcc19-ah)" />
      <path class="l" d="M560 66 H596" marker-end="url(#vcc19-ah)" />

      <text class="t-sm t-b t-start" x="20" y="152">Sorgu anı: her aramada</text>
      <rect class="n-info" x="20" y="168" width="100" height="56" rx="6" />
      <text class="t-sm t-on-info" x="70" y="186">sorgu</text>
      <text class="t-xs t-mono t-on-info" x="70" y="206">kargom gelmedi</text>
      <rect class="n-accent" x="160" y="168" width="110" height="56" rx="6" />
      <text class="t-sm t-on-accent" x="215" y="188">aynı gömme</text>
      <text class="t-sm t-on-accent" x="215" y="206">modeli</text>
      <rect class="n-tip" x="310" y="168" width="110" height="56" rx="6" />
      <text class="t-sm t-on-tip" x="365" y="188">en yakın k</text>
      <text class="t-sm t-on-tip" x="365" y="206">vektör</text>
      <rect class="n-ghost" x="460" y="168" width="100" height="56" rx="6" />
      <text class="t-sm" x="510" y="188">yeniden</text>
      <text class="t-sm" x="510" y="206">sıralama</text>
      <rect class="n-strong" x="600" y="168" width="100" height="56" rx="6" />
      <text class="t-sm t-b" x="650" y="196">sonuçlar</text>
      <path class="l" d="M120 196 H156" marker-end="url(#vcc19-ah)" />
      <path class="l" d="M270 196 H306" marker-end="url(#vcc19-ah)" />
      <path class="l" d="M420 196 H456" marker-end="url(#vcc19-ah)" />
      <path class="l" d="M560 196 H596" marker-end="url(#vcc19-ah)" />
      <path class="l l-dash" d="M650 94 V130 H365 V164" marker-end="url(#vcc19-ah)" />

      <text class="t-xs t-muted" x="510" y="240">isteğe bağlı</text>
      <text class="t-xs t-muted" x="360" y="270">Sorgu ve belgeler aynı gömme modeliyle vektöre çevrilmelidir.</text>
    </svg>
  </DiagramFrame>
</template>
