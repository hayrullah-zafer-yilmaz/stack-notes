<template>
  <DiagramFrame caption="Kurumsal RAG'de yetkinin yolu. Üstte veri alımı: bağlayıcılar kaynak sistemlerden içeriği, izin listelerini ve silmeleri sürekli eşitler; her parça indekse kendi izinli gruplarıyla yazılır. Altta sorgu anı: kullanıcının grupları kimlik sağlayıcıdan çözülür, getirme bu gruplarla filtrelenir. İzin değişikliğinin indekse ulaşması zaman alabileceği için, bağlama girecek az sayıdaki parça için kaynağa son bir kez sorulur. Her adım denetim kaydına yazılır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r12j-title r12j-desc">
      <title id="r12j-title">İzinlerin kaynaktan eşitlenmesi ve sorgu anında uygulanması</title>
      <desc id="r12j-desc">Üst satırda sağdan sola kaynaklar, bağlayıcılar ve indeks kutuları oklarla bağlıdır. İndeksten aşağı inen ok, alt satırdaki getirme kutusuna gider. Alt satırda soldan sağa kullanıcı, kimlik sağlayıcı, getirme, son kontrol ve LLM kutuları vardır. Son kontrol kutusundan kaynaklara uzanan kesikli bir ok, iznin hala geçerli olup olmadığını sorar. En altta, getirme, son kontrol ve LLM kutularından kesikli çizgilerle beslenen bir denetim kaydı şeridi vardır.</desc>
      <defs>
        <marker id="r12j-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-muted" x="140" y="50">veri alımı: sürekli eşitleme</text>
      <text class="t-sm t-b t-muted" x="140" y="70">(içerik + izin + silme)</text>

      <rect class="n-info" x="290" y="30" width="130" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="355" y="50">İndeks</text>
      <text class="t-xs t-on-info" x="355" y="70">parça + izinler</text>

      <path class="l" d="M450 58 H424" marker-end="url(#r12j-ah)" />
      <rect class="n" x="450" y="30" width="110" height="56" rx="8" />
      <text class="t-sm t-b" x="505" y="50">Bağlayıcılar</text>
      <text class="t-xs t-muted" x="505" y="70">içerik, izin</text>

      <path class="l" d="M590 58 H564" marker-end="url(#r12j-ah)" />
      <rect class="n" x="590" y="30" width="110" height="56" rx="8" />
      <text class="t-sm t-b" x="645" y="50">Kaynaklar</text>
      <text class="t-xs t-muted" x="645" y="70">SharePoint, wiki</text>

      <path class="l" d="M355 86 V156" marker-end="url(#r12j-ah)" />

      <text class="t-xs t-b t-muted t-start" x="20" y="146">sorgu anı</text>
      <rect class="n-accent" x="20" y="160" width="90" height="56" rx="8" />
      <text class="t-sm t-b t-on-accent" x="65" y="180">Kullanıcı</text>
      <text class="t-xs t-on-accent" x="65" y="200">murat</text>
      <path class="l" d="M110 188 H136" marker-end="url(#r12j-ah)" />

      <rect class="n" x="140" y="160" width="130" height="56" rx="8" />
      <text class="t-sm t-b" x="205" y="180">Kimlik sağlayıcı</text>
      <text class="t-xs t-muted" x="205" y="200">gruplar, iç içe</text>
      <path class="l" d="M270 188 H286" marker-end="url(#r12j-ah)" />

      <rect class="n-info" x="290" y="160" width="130" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="355" y="180">Getirme</text>
      <text class="t-xs t-on-info" x="355" y="200">filtre: gruplar</text>
      <path class="l" d="M420 188 H446" marker-end="url(#r12j-ah)" />

      <rect class="n-warn" x="450" y="160" width="110" height="56" rx="8" />
      <text class="t-sm t-b t-on-warn" x="505" y="180">Son kontrol</text>
      <text class="t-xs t-on-warn" x="505" y="200">kaynağa sor</text>
      <path class="l" d="M560 188 H586" marker-end="url(#r12j-ah)" />

      <rect class="n-tip" x="590" y="160" width="110" height="56" rx="8" />
      <text class="t-sm t-b t-on-tip" x="645" y="180">LLM</text>
      <text class="t-xs t-on-tip" x="645" y="200">cevap</text>

      <path class="l-warn l-dash" d="M505 160 V122 H645 V90" marker-end="url(#r12j-ah)" />
      <text class="t-xs t-warn" x="575" y="112">izin hala geçerli mi?</text>

      <path class="l l-thin l-dash" d="M355 216 V246 M505 216 V246 M645 216 V246" />
      <rect class="n-plain" x="290" y="246" width="410" height="30" rx="6" />
      <text class="t-xs t-b" x="495" y="261">Denetim kaydı: kim, ne zaman, hangi filtre ve parçalar</text>
    </svg>
  </DiagramFrame>
</template>
