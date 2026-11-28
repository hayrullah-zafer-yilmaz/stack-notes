<template>
  <DiagramFrame caption="Server-side JavaScript: istemciler (tarayıcı, mobil uygulama, başka servisler) sunucuya istek gönderir; sunucudaki JavaScript çalışma zamanı isteği işler, gerekirse veritabanına, dosya sistemine ve başka servislere erişir ve bir yanıt döndürür.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="sr-title sr-desc">
      <title id="sr-title">Server-side JavaScript çalışma zamanı ve bağlantıları</title>
      <desc id="sr-desc">Solda üç istemci: tarayıcı, mobil uygulama, başka bir servis. Ortada server-side JavaScript kutusu: Node.js, Deno, Bun, Workers; içinde HTTP sunucusu ve yönlendirme, iş mantığı ve doğrulama, kimlik doğrulama. Sağda kaynaklar: veritabanı, dosya sistemi, harici API'ler, önbellek ve kuyruk.</desc>
      <defs>
        <marker id="sr-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="sr-ah-info" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-muted" x="95" y="34">İstemciler</text>
      <rect class="n" x="20" y="60" width="150" height="44" rx="6" />
      <text class="t-sm" x="95" y="82">Tarayıcı</text>
      <rect class="n" x="20" y="124" width="150" height="44" rx="6" />
      <text class="t-sm" x="95" y="146">Mobil uygulama</text>
      <rect class="n" x="20" y="188" width="150" height="44" rx="6" />
      <text class="t-sm" x="95" y="210">Başka bir servis</text>

      <rect class="n-accent" x="220" y="40" width="260" height="230" rx="6" />
      <text class="t-b t-on-accent" x="350" y="62">Server-side JavaScript</text>
      <text class="t-xs t-on-accent" x="350" y="82">Node.js · Deno · Bun · Workers</text>
      <rect class="n-plain" x="240" y="100" width="220" height="36" rx="6" />
      <text class="t-sm" x="350" y="118">HTTP sunucusu, yönlendirme</text>
      <rect class="n-plain" x="240" y="146" width="220" height="36" rx="6" />
      <text class="t-sm" x="350" y="164">İş mantığı ve doğrulama</text>
      <rect class="n-plain" x="240" y="192" width="220" height="36" rx="6" />
      <text class="t-sm" x="350" y="210">Kimlik doğrulama, oturum</text>
      <text class="t-xs t-on-accent" x="350" y="250">Olay döngüsü · engellemeyen G/Ç</text>

      <text class="t-sm t-b t-muted" x="615" y="34">Kaynaklar</text>
      <rect class="n-info" x="530" y="52" width="170" height="40" rx="6" />
      <text class="t-sm t-on-info" x="615" y="72">Veritabanı</text>
      <rect class="n-info" x="530" y="104" width="170" height="40" rx="6" />
      <text class="t-sm t-on-info" x="615" y="124">Dosya sistemi</text>
      <rect class="n-info" x="530" y="156" width="170" height="40" rx="6" />
      <text class="t-sm t-on-info" x="615" y="176">Harici API'ler</text>
      <rect class="n-info" x="530" y="208" width="170" height="40" rx="6" />
      <text class="t-sm t-on-info" x="615" y="228">Önbellek / kuyruk</text>

      <path class="l" d="M170 82 H216" marker-start="url(#sr-ah)" marker-end="url(#sr-ah)" />
      <path class="l" d="M170 146 H216" marker-start="url(#sr-ah)" marker-end="url(#sr-ah)" />
      <path class="l" d="M170 210 H216" marker-start="url(#sr-ah)" marker-end="url(#sr-ah)" />

      <path class="l-info" d="M480 72 H526" marker-end="url(#sr-ah-info)" />
      <path class="l-info" d="M480 124 H526" marker-end="url(#sr-ah-info)" />
      <path class="l-info" d="M480 176 H526" marker-end="url(#sr-ah-info)" />
      <path class="l-info" d="M480 228 H526" marker-end="url(#sr-ah-info)" />

      <text class="t-sm t-muted" x="360" y="300">İstemci yalnızca HTTP yanıtını görür; sunucudaki kod ve gizli anahtarlar sunucuda kalır</text>
    </svg>
  </DiagramFrame>
</template>
