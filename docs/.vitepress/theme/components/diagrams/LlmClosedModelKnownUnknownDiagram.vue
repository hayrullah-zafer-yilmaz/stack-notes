<template>
  <DiagramFrame caption="Kapalı modeller için bilinenler ve bilinmeyenler, Kasım 2026 itibarıyla. Sol sütundaki her madde Google'ın teknik raporlarında ve model kartlarında ya da Anthropic'in belgelerinde yazılıdır. Sağ sütundakiler resmi olarak açıklanmamıştır; bu konularda dolaşan sayılar tahmindir.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="lml9-title lml9-desc">
      <title id="lml9-title">Gemini ve Claude mimarisi hakkında açıklananlar ve açıklanmayanlar</title>
      <desc id="lml9-desc">İki sütunlu tablo. Solda resmi olarak açıklananlar: Gemini 1.0'ın yalnızca kod çözücü Transformer olduğu, Gemini 1.5 Pro ve 4 Argon'un seyrek MoE Transformer olduğu, 1M token bağlam ve 1.5'te 10M token'a kadar test, doğal çok modlu girdi ve TPU, JAX, Pathways ile eğitim. Claude için 1M token bağlam ve 128K çıktı, metin ve görsel girdi, ön eğitim ve ardından kapsamlı son eğitim, son eğitimde Claude'un anayasası, veri türleri. Sağda açıklanmayanlar: parametre sayıları, uzman sayısı ve yönlendirme, katman sayısı ve boyutlar, Claude'un yoğun mu MoE mi olduğu, eğitim token'ı, hesap ve maliyet, veri karışımının ayrıntıları.</desc>

      <rect class="n-tip" x="20" y="14" width="330" height="34" rx="6" />
      <text class="t-b t-on-tip" x="185" y="31">Resmi olarak açıklananlar</text>
      <rect class="n-warn" x="370" y="14" width="330" height="34" rx="6" />
      <text class="t-b t-on-warn" x="535" y="31">Açıklanmayanlar</text>

      <rect class="n-plain" x="20" y="58" width="330" height="238" rx="6" />
      <rect class="n-plain" x="370" y="58" width="330" height="238" rx="6" />
      <path class="l l-thin l-dash" d="M30 170 H340" />
      <path class="l l-thin l-dash" d="M380 170 H690" />

      <text class="t-sm t-b t-start" x="36" y="80">Gemini (Google)</text>
      <text class="t-xs t-start" x="36" y="100">1.0: yalnızca kod çözücü Transformer</text>
      <text class="t-xs t-start" x="36" y="118">1.5 Pro ve 4 Argon: seyrek MoE</text>
      <text class="t-xs t-start" x="36" y="136">Bağlam 1M token; 1.5'te 10M'ye kadar test</text>
      <text class="t-xs t-start" x="36" y="154">Doğal çok modlu girdi; TPU, JAX, Pathways</text>
      <text class="t-sm t-b t-start" x="36" y="186">Claude (Anthropic)</text>
      <text class="t-xs t-start" x="36" y="206">Bağlam 1M token, çıktı 128K (Kasım 2026)</text>
      <text class="t-xs t-start" x="36" y="224">Metin ve görsel girdi, metin çıktı</text>
      <text class="t-xs t-start" x="36" y="242">Ön eğitim, ardından kapsamlı son eğitim</text>
      <text class="t-xs t-start" x="36" y="260">Son eğitimde ölçüt: Claude'un anayasası</text>
      <text class="t-xs t-start" x="36" y="278">Veri: web, veri kümeleri, kullanıcı, sentetik</text>

      <text class="t-sm t-b t-start" x="386" y="80">Gemini (Google)</text>
      <text class="t-xs t-start" x="386" y="100">Toplam ve etkin parametre sayısı</text>
      <text class="t-xs t-start" x="386" y="118">Uzman sayısı ve yönlendirme ayrıntısı</text>
      <text class="t-xs t-start" x="386" y="136">Katman sayısı, gizli boyut, başlık sayısı</text>
      <text class="t-xs t-start" x="386" y="154">Verinin kaynak oranları ve miktarı</text>
      <text class="t-sm t-b t-start" x="386" y="186">Claude (Anthropic)</text>
      <text class="t-xs t-start" x="386" y="206">Parametre sayısı</text>
      <text class="t-xs t-start" x="386" y="224">Yoğun mu, MoE mi?</text>
      <text class="t-xs t-start" x="386" y="242">Katman sayısı ve boyutlar</text>
      <text class="t-xs t-start" x="386" y="260">Eğitim token'ı, hesap ve maliyet</text>
      <text class="t-xs t-start" x="386" y="278">Veri karışımının ayrıntıları</text>

    </svg>
  </DiagramFrame>
</template>
