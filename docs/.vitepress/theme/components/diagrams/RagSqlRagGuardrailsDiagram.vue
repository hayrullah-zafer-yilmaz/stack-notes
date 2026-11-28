<template>
  <DiagramFrame caption="SQL ile RAG hattı ve modelin yazdığı SQL'in geçtiği güvenlik katmanları. Prompt'a yalnızca izinli tabloların şeması ve birkaç örnek satır girer. Modelin yazdığı SQL dört engelle sınırlanır: tek ifade kuralı, tablo, sütun ve fonksiyon izin listesi uygulayan yetkilendirici, salt okunur bağlantı ve süre ile satır sınırı. Engellerden biri reddederse sorgu çalışmaz ya da yarıda kesilir. Geçen sorgunun satırları ve SQL'in kendisi cevapla birlikte gösterilir.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="r11j-title r11j-desc">
      <title id="r11j-title">Metinden SQL'e: akış ve güvenlik katmanları</title>
      <desc id="r11j-desc">Üst sırada soru, izinli tabloların şeması ve örnek satırlar, LLM ve SQL kutuları soldan sağa bağlı. SQL kutusundan aşağı, dört katmanlı bir engel yığınına ok iniyor: tek ifade, yetkilendirici izin listesi, salt okunur bağlantı, süre ve satır sınırı. Yığından sola kırmızı kesikli bir ok reddedilen sorgu kutusuna gidiyor. Yığının altında veritabanı kutusu var; oradan sola satırlar ve SQL ile cevap kutusuna ok gidiyor.</desc>
      <defs>
        <marker id="r11j-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="r11j-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="14" y="20" width="100" height="48" rx="8" />
      <text class="t-sm t-b" x="64" y="49">Soru</text>
      <path class="l" d="M114 44 H136" marker-end="url(#r11j-ah)" />
      <rect class="n-info" x="140" y="20" width="190" height="48" rx="8" />
      <text class="t-xs t-b t-on-info" x="235" y="40">şema + 3 örnek satır</text>
      <text class="t-xs t-on-info" x="235" y="56">yalnızca izinli tablolar</text>
      <path class="l" d="M330 44 H352" marker-end="url(#r11j-ah)" />
      <rect class="n-tip" x="356" y="20" width="90" height="48" rx="8" />
      <text class="t-sm t-b t-on-tip" x="401" y="49">LLM</text>
      <path class="l" d="M446 44 H468" marker-end="url(#r11j-ah)" />
      <rect class="n" x="472" y="20" width="234" height="48" rx="8" />
      <text class="t-xs t-b" x="589" y="40">modelin yazdığı SQL</text>
      <text class="t-xs t-muted" x="589" y="56">güvenilmeyen girdi</text>

      <path class="l" d="M589 68 V88" marker-end="url(#r11j-ah)" />
      <rect class="n-warn" x="472" y="92" width="234" height="30" rx="6" />
      <text class="t-xs t-on-warn" x="589" y="111">1. tek ifade</text>
      <rect class="n-warn" x="472" y="128" width="234" height="30" rx="6" />
      <text class="t-xs t-on-warn" x="589" y="147">2. yetkilendirici: izin listesi</text>
      <rect class="n-warn" x="472" y="164" width="234" height="30" rx="6" />
      <text class="t-xs t-on-warn" x="589" y="183">3. salt okunur bağlantı</text>
      <rect class="n-warn" x="472" y="200" width="234" height="30" rx="6" />
      <text class="t-xs t-on-warn" x="589" y="219">4. süre ve satır sınırı</text>

      <path class="l-danger l-dash" d="M472 160 H364" marker-end="url(#r11j-ahd)" />
      <rect class="n-danger" x="140" y="130" width="220" height="60" rx="8" />
      <text class="t-xs t-b t-on-danger" x="250" y="152">reddedildi: sorgu çalışmaz</text>
      <text class="t-xs t-on-danger" x="250" y="170">hata kaydı, kullanıcıya açıklama</text>

      <path class="l" d="M589 230 V250" marker-end="url(#r11j-ah)" />
      <rect class="n" x="472" y="254" width="234" height="48" rx="8" />
      <text class="t-sm t-b" x="589" y="283">Veritabanı</text>

      <path class="l" d="M472 278 H364" marker-end="url(#r11j-ah)" />
      <rect class="n-tip" x="140" y="254" width="220" height="48" rx="8" />
      <text class="t-xs t-b t-on-tip" x="250" y="274">satırlar → LLM → cevap</text>
      <text class="t-xs t-on-tip" x="250" y="290">SQL de kullanıcıya gösterilir</text>
    </svg>
  </DiagramFrame>
</template>
