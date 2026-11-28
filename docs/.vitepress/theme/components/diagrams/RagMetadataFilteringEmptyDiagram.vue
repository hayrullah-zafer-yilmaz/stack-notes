<template>
  <DiagramFrame caption="Filtre sonucu boşaltınca cevap adımı. Her turda yetki koşulu ve aktif koşullarla arama yapılır; benzerlik eşiğini geçen sonuç varsa parçalar modele gider ve gevşetilen koşul varsa kullanıcıya bildirilir. Sonuç yoksa isteğe bağlı koşullardan sıradaki kaldırılıp arama tekrarlanır. Gevşetilecek koşul kalmazsa model hiç çağrılmaz ve sabit bir 'bulunamadı' mesajı döner. Yetki koşulu bu döngüde hiç yer almaz.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r08k-title r08k-desc">
      <title id="r08k-title">Boş sonuçta filtre gevşetme döngüsü</title>
      <desc id="r08k-desc">Filtreli getirme kutusundan eşiği geçen sonuç var mı sorusuna ok gider. Evet ise LLM'e gönder kutusuna gidilir. Hayır ise gevşetilecek koşul var mı sorusuna inilir. Evet ise sıradaki koşulu kaldır kutusuna, oradan da geri filtreli getirmeye dönülür. Hayır ise LLM çağrılmaz ve uygun belge bulamadım mesajı döner. Filtreli getirme kutusunun altında yetkinin asla gevşetilmediği yazar.</desc>
      <defs>
        <marker id="r08k-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="40" width="150" height="54" rx="8" />
      <text class="t-sm t-b t-on-info" x="95" y="60">Filtreli getirme</text>
      <text class="t-xs t-on-info" x="95" y="78">yetki + aktif koşullar</text>
      <text class="t-xs t-b t-accent t-start" x="68" y="122">yetki asla gevşetilmez</text>

      <path class="l" d="M170 67 H206" marker-end="url(#r08k-ah)" />

      <rect class="n-plain" x="210" y="40" width="200" height="54" rx="27" />
      <text class="t-sm" x="310" y="67">Eşiği geçen sonuç var mı?</text>

      <path class="l" d="M410 67 H466" marker-end="url(#r08k-ah)" />
      <text class="t-xs t-b" x="438" y="57">evet</text>

      <rect class="n-tip" x="470" y="40" width="230" height="54" rx="8" />
      <text class="t-sm t-b t-on-tip" x="585" y="60">LLM'e gönder</text>
      <text class="t-xs t-on-tip" x="585" y="78">gevşetildiyse kullanıcıya not</text>

      <path class="l" d="M310 94 V146" marker-end="url(#r08k-ah)" />
      <text class="t-xs t-b t-start" x="318" y="120">hayır</text>

      <rect class="n-plain" x="210" y="150" width="200" height="54" rx="27" />
      <text class="t-sm" x="310" y="177">Gevşetilecek koşul var mı?</text>

      <path class="l" d="M410 177 H466" marker-end="url(#r08k-ah)" />
      <text class="t-xs t-b" x="438" y="167">hayır</text>

      <rect class="n-warn" x="470" y="150" width="230" height="54" rx="8" />
      <text class="t-sm t-b t-on-warn" x="585" y="170">LLM çağrılmaz</text>
      <text class="t-xs t-on-warn" x="585" y="188">"Uygun belge bulamadım."</text>

      <path class="l" d="M310 204 V236" marker-end="url(#r08k-ah)" />
      <text class="t-xs t-b t-start" x="318" y="220">evet</text>

      <rect class="n-plain" x="210" y="240" width="200" height="48" rx="8" />
      <text class="t-sm t-b" x="310" y="257">Sıradaki koşulu kaldır</text>
      <text class="t-xs t-muted" x="310" y="274">önce yıl, sonra birim</text>

      <path class="l" d="M210 264 H60 V98" marker-end="url(#r08k-ah)" />
    </svg>
  </DiagramFrame>
</template>
