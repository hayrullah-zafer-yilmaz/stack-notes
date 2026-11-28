<template>
  <DiagramFrame caption="Çok kiracılı bir uygulamada Beta şirketinden Ayşe arama yapıyor. Üstte API, kiracı filtresini istemcinin gönderdiği istekten alıyor; Ayşe isteği değiştirip başka bir şirketin belgelerini görebiliyor. Altta API kiracıyı doğrulanmış oturumdan alıyor ve istemcinin gönderdiği değeri eziyor.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="vce12-title vce12-desc">
      <title id="vce12-title">Kiracı filtresini kimin belirlediği</title>
      <desc id="vce12-desc">İki sıra. Üst sırada istemci kiraci eşittir acme filtresi gönderiyor, API filtreyi aynen geçiriyor, veritabanı acme belgelerini Beta kullanıcısına döndürüyor. Alt sırada API kiracıyı oturumdan beta olarak alıyor ve yalnız Beta belgeleri dönüyor.</desc>
      <defs>
        <marker id="vce12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="24">Yanlış: kiracı filtresini istemci belirliyor</text>
      <rect class="n-strong" x="20" y="42" width="150" height="64" rx="6" />
      <text class="t-sm t-b" x="95" y="64">İstemci isteği</text>
      <text class="t-xs t-mono t-muted" x="95" y="86">kiraci = acme</text>
      <path class="l" d="M170 74 H192" marker-end="url(#vce12-ah)" />
      <rect class="n" x="196" y="42" width="150" height="64" rx="6" />
      <text class="t-sm t-b" x="271" y="64">API</text>
      <text class="t-xs t-muted" x="271" y="86">filtreyi aynen geçirir</text>
      <path class="l" d="M346 74 H368" marker-end="url(#vce12-ah)" />
      <rect class="n" x="372" y="42" width="150" height="64" rx="6" />
      <text class="t-sm t-b" x="447" y="64">Vektör veritabanı</text>
      <text class="t-xs t-muted" x="447" y="86">kiraci = acme ile arar</text>
      <path class="l" d="M522 74 H544" marker-end="url(#vce12-ah)" />
      <rect class="n-danger" x="548" y="42" width="150" height="64" rx="6" />
      <text class="t-sm t-b t-on-danger" x="623" y="64">Sızıntı</text>
      <text class="t-xs t-on-danger" x="623" y="86">Acme belgeleri Beta'ya</text>

      <text class="t-sm t-b t-start" x="20" y="144">Doğru: kiracıyı sunucu oturumdan alıyor</text>
      <rect class="n-strong" x="20" y="162" width="150" height="64" rx="6" />
      <text class="t-sm t-b" x="95" y="184">İstemci isteği</text>
      <text class="t-xs t-mono t-muted" x="95" y="206">kiraci = acme</text>
      <path class="l" d="M170 194 H192" marker-end="url(#vce12-ah)" />
      <rect class="n-info" x="196" y="162" width="150" height="64" rx="6" />
      <text class="t-sm t-b t-on-info" x="271" y="184">API</text>
      <text class="t-xs t-on-info" x="271" y="206">oturum: kiraci = beta</text>
      <path class="l" d="M346 194 H368" marker-end="url(#vce12-ah)" />
      <rect class="n" x="372" y="162" width="150" height="64" rx="6" />
      <text class="t-sm t-b" x="447" y="184">Vektör veritabanı</text>
      <text class="t-xs t-muted" x="447" y="206">kiraci = beta ile arar</text>
      <path class="l" d="M522 194 H544" marker-end="url(#vce12-ah)" />
      <rect class="n-tip" x="548" y="162" width="150" height="64" rx="6" />
      <text class="t-sm t-b t-on-tip" x="623" y="184">Güvenli</text>
      <text class="t-xs t-on-tip" x="623" y="206">yalnız Beta belgeleri</text>
    </svg>
  </DiagramFrame>
</template>
