<template>
  <DiagramFrame caption="Değiştirilebilir BankaHesabi sınıfında durum değişir, ama yalnızca sınıfın kapılarından. Dışarıdaki kod iş adı taşıyan metotları çağırır; metotlar önce doğrular, sonra değiştirir. Bakiye'ye doğrudan yazmak derlenmez. Durum dışarıya salt okunur bir görünümle çıkar ve her değişiklik bir bildirim olayıyla duyurulur.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="c321b-title c321b-desc">
      <title id="c321b-title">Değişikliği denetim altında tutan bir sınıf</title>
      <desc id="c321b-desc">Solda dışarıdaki kod var. Oklar onu sınıfın içindeki ParaYatir ve ParaCek metotlarına, metotlar da özel durum kutusuna götürüyor. Özel durumdan iki çıkış var: salt okunur Hareketler görünümü ve PropertyChanged bildirimi; ikisi de dışarıdaki koda dönüyor. Üstte dışarıdan Bakiye'ye doğrudan yazma denemesi sınıfın duvarında duruyor.</desc>
      <defs>
        <marker id="c321b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c321b-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c321b-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-danger" x="350" y="22">hesap.Bakiye = 0 yazılamaz (CS0272)</text>
      <path class="l-danger l-dash" d="M95 140 V30 H600 V46" marker-end="url(#c321b-ahd)" />

      <rect class="n-ghost" x="210" y="50" width="490" height="270" rx="10" />
      <text class="t-xs t-muted t-end" x="690" y="312">BankaHesabi sınıfı</text>

      <rect class="n" x="20" y="140" width="150" height="80" rx="8" />
      <text class="t-sm t-b" x="95" y="172">Dışarıdaki kod</text>
      <text class="t-xs t-mono" x="95" y="196">hesap.ParaCek(120m)</text>

      <rect class="n-accent" x="230" y="70" width="180" height="46" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="320" y="90">ParaYatir(tutar)</text>
      <text class="t-xs t-on-accent" x="320" y="106">doğrula, sonra değiştir</text>

      <rect class="n-accent" x="230" y="130" width="180" height="46" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="320" y="150">ParaCek(tutar)</text>
      <text class="t-xs t-on-accent" x="320" y="166">bakiye yetmezse reddet</text>

      <rect class="n-strong" x="470" y="70" width="210" height="106" rx="8" />
      <text class="t-xs t-muted" x="575" y="90">özel durum</text>
      <text class="t-xs t-mono" x="575" y="116">Bakiye { get; private set; }</text>
      <text class="t-xs t-mono" x="575" y="138">List&lt;string&gt; _hareketler</text>
      <text class="t-xs" x="575" y="162">Bakiye hiçbir zaman eksi olmaz</text>

      <rect class="n-info" x="230" y="210" width="180" height="46" rx="6" />
      <text class="t-xs t-mono t-b t-on-info" x="320" y="230">Hareketler</text>
      <text class="t-xs t-on-info" x="320" y="246">salt okunur görünüm</text>

      <rect class="n-info" x="470" y="210" width="210" height="46" rx="6" />
      <text class="t-xs t-mono t-b t-on-info" x="575" y="230">PropertyChanged</text>
      <text class="t-xs t-on-info" x="575" y="246">değişiklik bildirimi</text>

      <path class="l-accent" d="M170 165 L226 95" marker-end="url(#c321b-ah)" />
      <path class="l-accent" d="M170 185 L226 155" marker-end="url(#c321b-ah)" />
      <path class="l-accent" d="M410 93 H466" marker-end="url(#c321b-ah)" />
      <path class="l-accent" d="M410 153 H466" marker-end="url(#c321b-ah)" />

      <path class="l-info" d="M480 176 L384 206" marker-end="url(#c321b-ahi)" />
      <path class="l-info" d="M575 176 V206" marker-end="url(#c321b-ahi)" />
      <path class="l-info" d="M230 233 L174 212" marker-end="url(#c321b-ahi)" />
      <path class="l-info" d="M575 256 V296 H95 V224" marker-end="url(#c321b-ahi)" />
    </svg>
  </DiagramFrame>
</template>
