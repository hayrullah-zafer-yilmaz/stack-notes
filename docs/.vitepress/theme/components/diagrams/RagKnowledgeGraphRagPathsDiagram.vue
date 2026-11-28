<template>
  <DiagramFrame caption="Hazır bir bilgi grafından bağlam getirmenin iki yolu. Üstteki yolda sorudaki adlar graf düğümlerine bağlanır, bu düğümlerin çevresinden bir alt graf alınır ve üçlüler metne çevrilip prompt'a eklenir. Alttaki yolda bir LLM sorudan bir graf sorgusu (Cypher ya da SPARQL) üretir; sorgu çalıştırılmadan önce kodla doğrulanır ve yalnızca okuma yetkisi olan bir kullanıcıyla çalıştırılır. İki yolda da LLM, cevabı graftan gelen olgulara dayanarak yazar.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="r10m-title r10m-desc">
      <title id="r10m-title">Bilgi grafıyla RAG: alt graf getirme ve metinden sorguya</title>
      <desc id="r10m-desc">İki satır. Üst satır: soru, varlık bağlama, k adımlık alt graf, üçlüleri metne çevirme, LLM cevabı. Alt satır: soru, LLM'in Cypher üretmesi, doğrulayıcı, salt okuma kullanıcısıyla graf veritabanı, sonuç satırları ve LLM cevabı. Doğrulayıcı kutusundan aşağı inen bir ok reddedildi kutusuna gider.</desc>
      <defs>
        <marker id="r10m-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="12" y="22">1. Varlıktan alt grafa</text>
      <rect class="n" x="12" y="36" width="80" height="50" rx="8" />
      <text class="t-xs t-b" x="52" y="61">Soru</text>
      <path class="l" d="M92 61 H110" marker-end="url(#r10m-ah)" />
      <rect class="n-info" x="112" y="36" width="120" height="50" rx="8" />
      <text class="t-xs t-b t-on-info" x="172" y="54">Varlık bağlama</text>
      <text class="t-xs t-on-info" x="172" y="72">ad → düğüm</text>
      <path class="l" d="M232 61 H250" marker-end="url(#r10m-ah)" />
      <rect class="n-info" x="252" y="36" width="130" height="50" rx="8" />
      <text class="t-xs t-b t-on-info" x="317" y="54">Alt graf</text>
      <text class="t-xs t-on-info" x="317" y="72">k adım, üçlü bütçesi</text>
      <path class="l" d="M382 61 H400" marker-end="url(#r10m-ah)" />
      <rect class="n" x="402" y="36" width="140" height="50" rx="8" />
      <text class="t-xs t-b" x="472" y="54">Metne çevir</text>
      <text class="t-xs t-muted" x="472" y="72">(A) -[ilişki]-&gt; (B)</text>
      <path class="l" d="M542 61 H600" marker-end="url(#r10m-ah)" />

      <text class="t-sm t-b t-start" x="12" y="124">2. Metinden sorguya</text>
      <rect class="n" x="12" y="138" width="80" height="50" rx="8" />
      <text class="t-xs t-b" x="52" y="163">Soru</text>
      <path class="l" d="M92 163 H110" marker-end="url(#r10m-ah)" />
      <rect class="n-accent" x="112" y="138" width="120" height="50" rx="8" />
      <text class="t-xs t-b t-on-accent" x="172" y="156">LLM: Cypher üret</text>
      <text class="t-xs t-on-accent" x="172" y="174">şema + örnekler</text>
      <path class="l" d="M232 163 H250" marker-end="url(#r10m-ah)" />
      <rect class="n-warn" x="252" y="138" width="130" height="50" rx="8" />
      <text class="t-xs t-b t-on-warn" x="317" y="156">Doğrulayıcı</text>
      <text class="t-xs t-on-warn" x="317" y="174">şema, LIMIT, okuma</text>
      <path class="l" d="M382 163 H400" marker-end="url(#r10m-ah)" />
      <rect class="n" x="402" y="138" width="140" height="50" rx="8" />
      <text class="t-xs t-b" x="472" y="156">Graf veritabanı</text>
      <text class="t-xs t-muted" x="472" y="174">salt okuma kullanıcısı</text>
      <path class="l" d="M542 163 H600" marker-end="url(#r10m-ah)" />
      <text class="t-xs t-muted" x="571" y="150">satırlar</text>

      <path class="l" d="M317 188 V218" marker-end="url(#r10m-ah)" />
      <rect class="n-danger" x="262" y="220" width="110" height="34" rx="8" />
      <text class="t-xs t-b t-on-danger" x="317" y="237">reddet</text>

      <rect class="n-tip" x="602" y="36" width="106" height="152" rx="8" />
      <text class="t-sm t-b t-on-tip" x="655" y="100">LLM</text>
      <text class="t-xs t-on-tip" x="655" y="120">olgulara</text>
      <text class="t-xs t-on-tip" x="655" y="136">dayalı cevap</text>
    </svg>
  </DiagramFrame>
</template>
