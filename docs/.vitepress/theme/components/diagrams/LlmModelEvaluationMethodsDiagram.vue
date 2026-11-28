<template>
  <DiagramFrame caption="Üç değerlendirme yolu ve ödünleşimleri. Kıyaslama testleri ucuz ve tekrarlanabilirdir ama yalnızca anahtarı olan soruları ölçer. LLM hakemler açık uçlu cevapları ölçeklenebilir biçimde puanlar ama yanlılıkları vardır. İnsan oylaması gerçek tercihleri yakalar ama yavaştır ve sıralama sistemi oynanabilir.">
    <svg viewBox="0 0 720 324" role="img" aria-labelledby="lmq8-title lmq8-desc">
      <title id="lmq8-title">Kıyaslama testi, LLM hakem ve insan oylaması</title>
      <desc id="lmq8-desc">Üç sütun yan yanadır: kıyaslama testi, LLM hakem ve insan oylaması. Her sütunda nasıl ölçtüğü, güçlü yanı ve zayıf yanı alt alta yazar. Kıyaslama testi cevabı anahtarla karşılaştırır; ucuz ve tekrarlanabilirdir ama ezberlenebilir. LLM hakem cevaplara not verir; açık uçlu cevapları ucuza puanlar ama konum, uzunluk ve kendini kayırma yanlılıkları taşır. İnsan oylamasında kullanıcılar iki cevaptan iyisini seçer; gerçek tercihleri ölçer ama yavaş ve pahalıdır, sıralaması oynanabilir.</desc>

      <rect class="n-accent" x="20" y="20" width="210" height="54" rx="6" />
      <text class="t-b t-on-accent" x="125" y="40">Kıyaslama testi</text>
      <text class="t-xs t-on-accent" x="125" y="59">MMLU, GSM8K, HumanEval</text>
      <rect class="n" x="20" y="86" width="210" height="66" rx="6" />
      <text class="t-xs t-muted" x="125" y="101">nasıl ölçer</text>
      <text class="t-sm" x="125" y="120">cevabı anahtarla</text>
      <text class="t-sm" x="125" y="137">otomatik karşılaştırır</text>
      <rect class="n" x="20" y="162" width="210" height="66" rx="6" />
      <text class="t-xs t-muted" x="125" y="177">güçlü yanı</text>
      <text class="t-sm" x="125" y="196">ucuz, hızlı ve</text>
      <text class="t-sm" x="125" y="213">tekrarlanabilir</text>
      <rect class="n-warn" x="20" y="238" width="210" height="66" rx="6" />
      <text class="t-xs t-on-warn" x="125" y="253">zayıf yanı</text>
      <text class="t-sm t-on-warn" x="125" y="272">ezberlenebilir; açık</text>
      <text class="t-sm t-on-warn" x="125" y="289">uçlu cevabı ölçemez</text>

      <rect class="n-info" x="255" y="20" width="210" height="54" rx="6" />
      <text class="t-b t-on-info" x="360" y="40">LLM hakem</text>
      <text class="t-xs t-on-info" x="360" y="59">MT-Bench (Zheng vd., 2023)</text>
      <rect class="n" x="255" y="86" width="210" height="66" rx="6" />
      <text class="t-xs t-muted" x="360" y="101">nasıl ölçer</text>
      <text class="t-sm" x="360" y="120">güçlü bir model</text>
      <text class="t-sm" x="360" y="137">cevaplara not verir</text>
      <rect class="n" x="255" y="162" width="210" height="66" rx="6" />
      <text class="t-xs t-muted" x="360" y="177">güçlü yanı</text>
      <text class="t-sm" x="360" y="196">açık uçlu cevapları</text>
      <text class="t-sm" x="360" y="213">ucuza puanlar</text>
      <rect class="n-warn" x="255" y="238" width="210" height="66" rx="6" />
      <text class="t-xs t-on-warn" x="360" y="253">zayıf yanı</text>
      <text class="t-sm t-on-warn" x="360" y="272">konum, uzunluk ve</text>
      <text class="t-sm t-on-warn" x="360" y="289">kendini kayırma yanlılığı</text>

      <rect class="n-tip" x="490" y="20" width="210" height="54" rx="6" />
      <text class="t-b t-on-tip" x="595" y="40">İnsan oylaması</text>
      <text class="t-xs t-on-tip" x="595" y="59">Chatbot Arena (2023)</text>
      <rect class="n" x="490" y="86" width="210" height="66" rx="6" />
      <text class="t-xs t-muted" x="595" y="101">nasıl ölçer</text>
      <text class="t-sm" x="595" y="120">kullanıcılar iki cevaptan</text>
      <text class="t-sm" x="595" y="137">iyi olanı seçer</text>
      <rect class="n" x="490" y="162" width="210" height="66" rx="6" />
      <text class="t-xs t-muted" x="595" y="177">güçlü yanı</text>
      <text class="t-sm" x="595" y="196">gerçek tercihleri</text>
      <text class="t-sm" x="595" y="213">doğrudan ölçer</text>
      <rect class="n-warn" x="490" y="238" width="210" height="66" rx="6" />
      <text class="t-xs t-on-warn" x="595" y="253">zayıf yanı</text>
      <text class="t-sm t-on-warn" x="595" y="272">yavaş ve pahalı;</text>
      <text class="t-sm t-on-warn" x="595" y="289">sıralama oynanabilir</text>
    </svg>
  </DiagramFrame>
</template>
