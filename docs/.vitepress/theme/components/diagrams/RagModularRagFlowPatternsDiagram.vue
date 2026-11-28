<template>
  <DiagramFrame caption="Modüler RAG'in dört temel akış kalıbı. Doğrusal akışta modüller sabit bir sırayla çalışır. Koşullu akışta bir yönlendirici sorguyu farklı akışlardan birine gönderir. Dallanan akışta aynı adım birkaç kolda paralel çalışır ve sonuçlar birleştirilir. Döngülü akışta bir yargıç modülü sonucun yetip yetmediğine bakar ve gerekirse getirmeyi tekrarlatır. Gerçek sistemler bu kalıpları iç içe kullanır.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="r10b-title r10b-desc">
      <title id="r10b-title">Modüler RAG'de doğrusal, koşullu, dallanan ve döngülü akışlar</title>
      <desc id="r10b-desc">İki satır iki sütunluk dört panel. Doğrusal panelde ön işlem, getir, son işlem ve üret kutuları tek sırada. Koşullu panelde yönlendirici iki akıştan birini seçer, ikisi de üretime gider. Dallanan panelde sorgu üç getirme koluna ayrılır, kollar birleştirme kutusunda toplanır, sonra üretime gider. Döngülü panelde getir, üret ve yargıç kutuları vardır; yargıç yeterli bulursa cevaba geçer, bulmazsa ok getir kutusuna geri döner.</desc>
      <defs>
        <marker id="r10b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="r10b-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="14" y="20" width="340" height="140" rx="10" />
      <text class="t-sm t-b t-start" x="26" y="38">1. Doğrusal</text>
      <rect class="n" x="30" y="70" width="64" height="34" rx="6" />
      <text class="t-xs" x="62" y="87">Ön işlem</text>
      <path class="l" d="M94 87 H108" marker-end="url(#r10b-ah)" />
      <rect class="n-info" x="110" y="70" width="64" height="34" rx="6" />
      <text class="t-xs t-on-info" x="142" y="87">Getir</text>
      <path class="l" d="M174 87 H188" marker-end="url(#r10b-ah)" />
      <rect class="n" x="190" y="70" width="64" height="34" rx="6" />
      <text class="t-xs" x="222" y="87">Son işlem</text>
      <path class="l" d="M254 87 H268" marker-end="url(#r10b-ah)" />
      <rect class="n-tip" x="270" y="70" width="64" height="34" rx="6" />
      <text class="t-xs t-on-tip" x="302" y="87">Üret</text>
      <text class="t-xs t-muted" x="184" y="140">örnek: Rewrite-Retrieve-Read</text>

      <rect class="n-ghost" x="366" y="20" width="340" height="140" rx="10" />
      <text class="t-sm t-b t-start" x="378" y="38">2. Koşullu</text>
      <rect class="n-accent" x="380" y="70" width="80" height="34" rx="6" />
      <text class="t-xs t-on-accent" x="420" y="87">Yönlendirici</text>
      <path class="l" d="M460 87 L490 64" marker-end="url(#r10b-ah)" />
      <path class="l" d="M460 87 L490 110" marker-end="url(#r10b-ah)" />
      <rect class="n-info" x="492" y="48" width="90" height="30" rx="6" />
      <text class="t-xs t-on-info" x="537" y="63">Akış A</text>
      <rect class="n-info" x="492" y="96" width="90" height="30" rx="6" />
      <text class="t-xs t-on-info" x="537" y="111">Akış B</text>
      <path class="l" d="M582 63 L610 82" marker-end="url(#r10b-ah)" />
      <path class="l" d="M582 111 L610 92" marker-end="url(#r10b-ah)" />
      <rect class="n-tip" x="612" y="70" width="80" height="34" rx="6" />
      <text class="t-xs t-on-tip" x="652" y="87">Üret</text>
      <text class="t-xs t-muted" x="536" y="146">örnek: konuya göre farklı kaynak</text>

      <rect class="n-ghost" x="14" y="180" width="340" height="140" rx="10" />
      <text class="t-sm t-b t-start" x="26" y="198">3. Dallanan</text>
      <rect class="n" x="28" y="223" width="56" height="34" rx="6" />
      <text class="t-xs" x="56" y="240">Sorgu</text>
      <path class="l" d="M84 240 L108 212" marker-end="url(#r10b-ah)" />
      <path class="l" d="M84 240 H108" marker-end="url(#r10b-ah)" />
      <path class="l" d="M84 240 L108 268" marker-end="url(#r10b-ah)" />
      <rect class="n-info" x="110" y="200" width="70" height="22" rx="5" />
      <text class="t-xs t-on-info" x="145" y="211">Getir 1</text>
      <rect class="n-info" x="110" y="229" width="70" height="22" rx="5" />
      <text class="t-xs t-on-info" x="145" y="240">Getir 2</text>
      <rect class="n-info" x="110" y="258" width="70" height="22" rx="5" />
      <text class="t-xs t-on-info" x="145" y="269">Getir 3</text>
      <path class="l" d="M180 211 L204 236" marker-end="url(#r10b-ah)" />
      <path class="l" d="M180 240 H204" marker-end="url(#r10b-ah)" />
      <path class="l" d="M180 269 L204 244" marker-end="url(#r10b-ah)" />
      <rect class="n-accent" x="206" y="223" width="70" height="34" rx="6" />
      <text class="t-xs t-on-accent" x="241" y="240">Birleştir</text>
      <path class="l" d="M276 240 H294" marker-end="url(#r10b-ah)" />
      <rect class="n-tip" x="296" y="223" width="48" height="34" rx="6" />
      <text class="t-xs t-on-tip" x="320" y="240">Üret</text>
      <text class="t-xs t-muted" x="184" y="304">örnek: çoklu sorgu ve RRF</text>

      <rect class="n-ghost" x="366" y="180" width="340" height="140" rx="10" />
      <text class="t-sm t-b t-start" x="378" y="198">4. Döngülü</text>
      <rect class="n-info" x="380" y="223" width="64" height="34" rx="6" />
      <text class="t-xs t-on-info" x="412" y="240">Getir</text>
      <path class="l" d="M444 240 H466" marker-end="url(#r10b-ah)" />
      <rect class="n-tip" x="468" y="223" width="64" height="34" rx="6" />
      <text class="t-xs t-on-tip" x="500" y="240">Üret</text>
      <path class="l" d="M532 240 H554" marker-end="url(#r10b-ah)" />
      <rect class="n-accent" x="556" y="223" width="64" height="34" rx="6" />
      <text class="t-xs t-on-accent" x="588" y="240">Yargıç</text>
      <path class="l" d="M620 240 H642" marker-end="url(#r10b-ah)" />
      <text class="t-xs t-muted" x="631" y="213">yeter</text>
      <rect class="n" x="644" y="223" width="56" height="34" rx="6" />
      <text class="t-xs" x="672" y="240">Cevap</text>
      <path class="l-warn" d="M588 257 V280 H412 V259" marker-end="url(#r10b-ahw)" />
      <text class="t-xs t-warn" x="500" y="270">yetmez: yeniden getir</text>
      <text class="t-xs t-muted" x="536" y="304">örnek: ITER-RETGEN, FLARE, Self-RAG</text>
    </svg>
  </DiagramFrame>
</template>
