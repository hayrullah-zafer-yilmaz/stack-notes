<template>
  <DiagramFrame caption="Yapılandırılmış çıktının yolu: istem ve şema modele gider, model yalnızca bir metin üretir. Program bu metni önce JSON olarak ayrıştırır, sonra şemaya göre doğrular. İki adımdan biri başarısız olursa hata mesajı istemin sonuna eklenip yeniden istenir. Deneme sayısı sınırlıdır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="lmi1-title lmi1-desc">
      <title id="lmi1-title">Yapılandırılmış çıktı akışı ve yeniden deneme döngüsü</title>
      <desc id="lmi1-desc">Soldan sağa beş kutu: istem ve şema, LLM, ham çıktı metni, json.loads ile ayrıştırma ve şema doğrulama. Doğrulamadan aşağıya, geçerli veriyi kullanan programa bir ok iner. Ayrıştırma ve doğrulama kutularından yukarı çıkan kesikli bir ok, hata mesajıyla yeniden istemek için LLM kutusuna döner. Programın solunda en fazla N deneme kuralını anlatan kesikli bir not kutusu vardır.</desc>
      <defs>
        <marker id="lmi1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmi1-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmi1-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-warn" x="430" y="16">geçersiz JSON ya da şema hatası: hata mesajını ekleyip yeniden iste</text>
      <path class="l-warn l-dash" d="M505 60 V30 H215 V56" marker-end="url(#lmi1-ah-warn)" />
      <path class="l-warn l-dash" d="M650 60 V30" />

      <rect class="n" x="8" y="60" width="125" height="64" rx="6" />
      <text class="t-b" x="70" y="82">İstem</text>
      <text class="t-xs t-muted" x="70" y="104">talimat + şema</text>

      <rect class="n-accent" x="153" y="60" width="125" height="64" rx="6" />
      <text class="t-b t-on-accent" x="215" y="82">LLM</text>
      <text class="t-xs t-on-accent" x="215" y="104">metni üretir</text>

      <rect class="n" x="298" y="60" width="125" height="64" rx="6" />
      <text class="t-b" x="360" y="82">Ham çıktı</text>
      <text class="t-xs t-muted" x="360" y="104">yalnızca metin</text>

      <rect class="n" x="443" y="60" width="125" height="64" rx="6" />
      <text class="t-b t-mono" x="505" y="82">json.loads</text>
      <text class="t-xs t-muted" x="505" y="104">sözdizimi</text>

      <rect class="n-info" x="588" y="60" width="125" height="64" rx="6" />
      <text class="t-b t-on-info" x="650" y="82">Doğrulama</text>
      <text class="t-xs t-on-info" x="650" y="104">alanlar, tipler</text>

      <path class="l" d="M133 92 H149" marker-end="url(#lmi1-ah)" />
      <path class="l" d="M278 92 H294" marker-end="url(#lmi1-ah)" />
      <path class="l" d="M423 92 H439" marker-end="url(#lmi1-ah)" />
      <path class="l" d="M568 92 H584" marker-end="url(#lmi1-ah)" />

      <path class="l-tip" d="M650 124 V166" marker-end="url(#lmi1-ah-tip)" />
      <text class="t-xs t-tip t-start" x="658" y="145">geçerli</text>

      <rect class="n-tip" x="588" y="170" width="125" height="58" rx="6" />
      <text class="t-b t-on-tip" x="650" y="190">Program</text>
      <text class="t-xs t-on-tip" x="650" y="210">veriyi kullanır</text>

      <rect class="n-ghost" x="250" y="170" width="318" height="58" rx="6" />
      <text class="t-sm" x="409" y="190">En fazla N deneme</text>
      <text class="t-xs t-muted" x="409" y="210">sonra hata ver ya da işi bir insana devret</text>
    </svg>
  </DiagramFrame>
</template>
