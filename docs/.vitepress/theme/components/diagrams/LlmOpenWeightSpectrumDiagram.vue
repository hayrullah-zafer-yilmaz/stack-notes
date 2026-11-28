<template>
  <DiagramFrame caption="Açıklık tek bir evet ya da hayır değil, bir yelpazedir. Soldan sağa gidildikçe paylaşılan bileşenler artar ve lisans koşulları gevşer. OSI'nin Ekim 2024'te yayımladığı Açık Kaynak YZ Tanımı (OSAID 1.0), açık kaynak sayılmak için ağırlıklara ek olarak eğitim ve çalıştırma kodunu ve eğitim verisi hakkında ayrıntılı bilgiyi de ister. Örnekler Kasım 2026 itibarıyladır.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="lmb3-title lmb3-desc">
      <title id="lmb3-title">Kapalı modelden açık kaynak yapay zekaya açıklık yelpazesi</title>
      <desc id="lmb3-desc">Dört kutu soldan sağa: kapalı ağırlıklı modeller yalnızca API ile kullanılır. Özel lisanslı açık ağırlıklı modellerde ağırlıklar vardır ama kullanım koşulları vardır. İzinli lisanslı açık ağırlıklı modeller Apache 2.0 ya da MIT ile gelir. Açık kaynak yapay zeka ağırlık, kod ve ayrıntılı veri bilgisini OSI onaylı koşullarla paylaşır.</desc>
      <defs>
        <marker id="lmb3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted t-start" x="20" y="14">daha kapalı</text>
      <text class="t-xs t-muted t-end" x="700" y="14">daha açık</text>
      <path class="l" d="M20 30 H696" marker-end="url(#lmb3-ah)" />

      <rect class="n" x="20" y="46" width="160" height="170" rx="6" />
      <text class="t-b" x="100" y="68">Kapalı ağırlıklı</text>
      <text class="t-sm t-muted" x="100" y="88">yalnızca API</text>
      <text class="t-xs" x="100" y="118">ağırlıklar: yok</text>
      <text class="t-xs" x="100" y="136">eğitim kodu: yok</text>
      <text class="t-xs" x="100" y="154">veri bilgisi: yok</text>
      <text class="t-xs t-muted" x="100" y="184">ör. GPT, Gemini,</text>
      <text class="t-xs t-muted" x="100" y="200">Claude</text>

      <rect class="n-warn" x="193" y="46" width="160" height="170" rx="6" />
      <text class="t-b t-on-warn" x="273" y="68">Açık ağırlık</text>
      <text class="t-sm t-on-warn" x="273" y="88">özel lisans</text>
      <text class="t-xs t-on-warn" x="273" y="118">ağırlıklar: var</text>
      <text class="t-xs t-on-warn" x="273" y="136">kullanım koşulları</text>
      <text class="t-xs t-on-warn" x="273" y="154">veri bilgisi: kısıtlı</text>
      <text class="t-xs t-on-warn" x="273" y="184">ör. Llama 4,</text>
      <text class="t-xs t-on-warn" x="273" y="200">Gemma 3</text>

      <rect class="n-info" x="366" y="46" width="160" height="170" rx="6" />
      <text class="t-b t-on-info" x="446" y="68">Açık ağırlık</text>
      <text class="t-sm t-on-info" x="446" y="88">izinli lisans</text>
      <text class="t-xs t-on-info" x="446" y="118">Apache 2.0 ya da MIT</text>
      <text class="t-xs t-on-info" x="446" y="136">her amaçla kullanım</text>
      <text class="t-xs t-on-info" x="446" y="154">veri bilgisi: kısıtlı</text>
      <text class="t-xs t-on-info" x="446" y="184">ör. Qwen3, gpt-oss,</text>
      <text class="t-xs t-on-info" x="446" y="200">DeepSeek-R1, Gemma 4</text>

      <rect class="n-tip" x="539" y="46" width="160" height="170" rx="6" />
      <text class="t-b t-on-tip" x="619" y="68">Açık kaynak YZ</text>
      <text class="t-sm t-on-tip" x="619" y="88">OSI tanımı</text>
      <text class="t-xs t-on-tip" x="619" y="118">ağırlık + kod</text>
      <text class="t-xs t-on-tip" x="619" y="136">veri: ayrıntılı bilgi</text>
      <text class="t-xs t-on-tip" x="619" y="154">OSI onaylı koşullar</text>
      <text class="t-xs t-on-tip" x="619" y="184">ör. OLMo, Pythia</text>

      <text class="t-xs t-muted" x="360" y="242">Bir modeli indirebilmek onu açık kaynak yapmaz: belirleyici olan lisans ve paylaşılan bileşenlerdir.</text>
    </svg>
  </DiagramFrame>
</template>
