<template>
  <DiagramFrame caption="System.Text.Json bir nesnenin hangi üyelerini yazar? Public ve okunabilen özellikler, hesaplananlar da dahil, yazılır. Public alan yalnızca IncludeFields ya da [JsonInclude] ile yazılır. Private alan, internal özellik, statik özellik ve [JsonIgnore] ile işaretlenen özellik yazılmaz. JSON, nesnenin iç durumunu değil dışarıya açtığı yüzü taşır.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="c408b-title c408b-desc">
      <title id="c408b-title">Hesap nesnesinin üyeleri ve JSON'a geçenler</title>
      <desc id="c408b-desc">Solda Hesap sınıfının dokuz üyesi satır satır listelenmiş, her satırın yanında yazılır, yalnızca IncludeFields ile ya da yazılmaz etiketi var. Sağda yalnızca yazılan dört özelliği içeren JSON çıktısı duruyor ve soldan ona bir ok gidiyor.</desc>
      <defs>
        <marker id="c408b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="20" width="440" height="300" rx="8" />
      <text class="t-sm t-b t-start" x="36" y="42">Hesap nesnesi</text>

      <text class="t-xs t-mono t-start" x="36" y="74">public string No { get; }</text>
      <rect class="n-tip" x="320" y="62" width="132" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="386" y="74">yazılır</text>

      <text class="t-xs t-mono t-start" x="36" y="102">public string Sahip { get; set; }</text>
      <rect class="n-tip" x="320" y="90" width="132" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="386" y="102">yazılır</text>

      <text class="t-xs t-mono t-start" x="36" y="130">public decimal Bakiye =&gt; _bakiye;</text>
      <rect class="n-tip" x="320" y="118" width="132" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="386" y="130">yazılır (hesaplanan)</text>

      <text class="t-xs t-mono t-start" x="36" y="158">public bool Bos =&gt; _bakiye == 0;</text>
      <rect class="n-tip" x="320" y="146" width="132" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="386" y="158">yazılır (hesaplanan)</text>

      <text class="t-xs t-mono t-start" x="36" y="186">public string Sube;</text>
      <rect class="n-warn" x="320" y="174" width="132" height="24" rx="4" />
      <text class="t-xs t-on-warn" x="386" y="186">IncludeFields ile</text>

      <text class="t-xs t-mono t-start" x="36" y="214">private decimal _bakiye;</text>
      <rect class="n-danger" x="320" y="202" width="132" height="24" rx="4" />
      <text class="t-xs t-on-danger" x="386" y="214">yazılmaz</text>

      <text class="t-xs t-mono t-start" x="36" y="242">internal int IslemSayisi</text>
      <rect class="n-danger" x="320" y="230" width="132" height="24" rx="4" />
      <text class="t-xs t-on-danger" x="386" y="242">yazılmaz</text>

      <text class="t-xs t-mono t-start" x="36" y="270">public static int AcikHesap { get; set; }</text>
      <rect class="n-danger" x="320" y="258" width="132" height="24" rx="4" />
      <text class="t-xs t-on-danger" x="386" y="270">yazılmaz</text>

      <text class="t-xs t-mono t-start" x="36" y="298">[JsonIgnore] public string Sifre</text>
      <rect class="n-danger" x="320" y="286" width="132" height="24" rx="4" />
      <text class="t-xs t-on-danger" x="386" y="298">yazılmaz</text>

      <path class="l-tip" d="M464 116 H508" marker-end="url(#c408b-ah)" />

      <rect class="n-plain" x="512" y="40" width="188" height="152" rx="6" />
      <text class="t-sm t-b" x="606" y="58">JSON çıktısı</text>
      <text class="t-xs t-mono t-start" x="526" y="88">{</text>
      <text class="t-xs t-mono t-start" x="526" y="108">  "No": "TR-01",</text>
      <text class="t-xs t-mono t-start" x="526" y="128">  "Sahip": "Mert",</text>
      <text class="t-xs t-mono t-start" x="526" y="148">  "Bakiye": 500,</text>
      <text class="t-xs t-mono t-start" x="526" y="168">  "Bos": false</text>
      <text class="t-xs t-mono t-start" x="526" y="184">}</text>

      <text class="t-xs t-muted" x="606" y="222">iç durum (_bakiye) değil,</text>
      <text class="t-xs t-muted" x="606" y="240">dışarıya açılan yüz yazılır</text>
    </svg>
  </DiagramFrame>
</template>
