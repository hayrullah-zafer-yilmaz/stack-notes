<template>
  <DiagramFrame caption="Bir C# nesnesinin doğabileceği yollar ve her yolda çalışan kod. new, fabrika metodu, Activator ve System.Text.Json yer ayırdıktan sonra alan başlatıcılarını ve yapıcıyı çalıştırır; nesne sınıfın kuralından geçer. MemberwiseClone yapıcı çalıştırmaz, alanları asıl nesneden kopyalar. GetUninitializedObject yalnızca yer ayırıp sıfırlar; hiçbir kod çalışmadığı için kural hiç denetlenmez.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="c401a-title c401a-desc">
      <title id="c401a-title">Nesne oluşturma yolları ve yapıcının çalışıp çalışmadığı</title>
      <desc id="c401a-desc">Solda altı oluşturma yolu var. İlk dört yol (new, fabrika metodu, Activator.CreateInstance, JsonSerializer.Deserialize) aynı dört adımlı kutuya gider: yer ayır ve sıfırla, alan başlatıcıları, yapıcı, referans; sonuç kuralı denetlenmiş geçerli bir nesnedir. MemberwiseClone, alanları asıldan kopyalayan bir kutuya gider; sonuç asıl kadar geçerlidir. GetUninitializedObject yalnızca yer ayırıp sıfırlayan bir kutuya gider; sonuçta kural denetlenmemiştir.</desc>
      <defs>
        <marker id="c401a-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c401a-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c401a-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="115" y="16">oluşturma yolu</text>
      <text class="t-xs t-muted" x="395" y="16">çalışan kod</text>
      <text class="t-xs t-muted" x="637" y="16">sonuç</text>

      <rect class="n" x="20" y="34" width="190" height="28" rx="6" />
      <text class="t-xs t-mono" x="115" y="48">new Hesap(...)</text>
      <rect class="n" x="20" y="68" width="190" height="28" rx="6" />
      <text class="t-xs t-mono" x="115" y="82">Hesap.Olustur(...)</text>
      <rect class="n" x="20" y="102" width="190" height="28" rx="6" />
      <text class="t-xs t-mono" x="115" y="116">Activator.CreateInstance</text>
      <rect class="n" x="20" y="136" width="190" height="28" rx="6" />
      <text class="t-xs t-mono" x="115" y="150">JsonSerializer.Deserialize</text>

      <rect class="n-tip" x="250" y="34" width="290" height="130" rx="8" />
      <text class="t-xs t-on-tip t-start" x="268" y="56">1. heap'te yer ayır, alanları sıfırla</text>
      <text class="t-xs t-on-tip t-start" x="268" y="84">2. alan başlatıcıları çalışır</text>
      <text class="t-xs t-on-tip t-b t-start" x="268" y="112">3. yapıcı çalışır, kuralı denetler</text>
      <text class="t-xs t-on-tip t-start" x="268" y="140">4. referans döner</text>

      <rect class="n-tip" x="570" y="72" width="134" height="54" rx="8" />
      <text class="t-sm t-b t-on-tip" x="637" y="90">geçerli nesne</text>
      <text class="t-xs t-on-tip" x="637" y="110">kural denetlendi</text>

      <path class="l-tip" d="M210 48 H248" marker-end="url(#c401a-aht)" />
      <path class="l-tip" d="M210 82 H248" marker-end="url(#c401a-aht)" />
      <path class="l-tip" d="M210 116 H248" marker-end="url(#c401a-aht)" />
      <path class="l-tip" d="M210 150 H248" marker-end="url(#c401a-aht)" />
      <path class="l-tip" d="M540 99 H568" marker-end="url(#c401a-aht)" />

      <rect class="n" x="20" y="188" width="190" height="28" rx="6" />
      <text class="t-xs t-mono" x="115" y="202">MemberwiseClone()</text>
      <rect class="n-warn" x="250" y="184" width="290" height="36" rx="8" />
      <text class="t-xs t-on-warn" x="395" y="202">yer ayır, alanları asıl nesneden kopyala</text>
      <rect class="n-warn" x="570" y="184" width="134" height="36" rx="8" />
      <text class="t-xs t-on-warn" x="637" y="202">asıl kadar geçerli</text>
      <path class="l-warn" d="M210 202 H248" marker-end="url(#c401a-ahw)" />
      <path class="l-warn" d="M540 202 H568" marker-end="url(#c401a-ahw)" />

      <rect class="n" x="20" y="242" width="190" height="28" rx="6" />
      <text class="t-xs t-mono" x="115" y="256">GetUninitializedObject</text>
      <rect class="n-danger" x="250" y="238" width="290" height="36" rx="8" />
      <text class="t-xs t-on-danger" x="395" y="256">yalnızca yer ayır ve sıfırla, başka kod yok</text>
      <rect class="n-danger" x="570" y="238" width="134" height="36" rx="8" />
      <text class="t-xs t-on-danger" x="637" y="256">kural denetlenmedi</text>
      <path class="l-danger" d="M210 256 H248" marker-end="url(#c401a-ahd)" />
      <path class="l-danger" d="M540 256 H568" marker-end="url(#c401a-ahd)" />

      <text class="t-xs t-muted" x="360" y="302">Üstteki dört yolda nesne yapıcıdan geçer; alttaki iki yolda yapıcı hiç çalışmaz.</text>
    </svg>
  </DiagramFrame>
</template>
