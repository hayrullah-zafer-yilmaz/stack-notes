<template>
  <DiagramFrame caption="Sayfadaki C# programının 2-11 numaralı adımları, ait oldukları sınıfa göre iki sütunda. Önce Konser'in statik adımları ve alan başlatıcısı çalışır. Konser(string) yapıcısının örtük base() çağrısıyla sıra Etkinlik'e geçer: statik adımları, alan başlatıcısı ve yapıcı gövdesi. Taban yapıcı dönünce Konser'in gövdeleri zincirin sonundan başına doğru çalışır, en son nesne başlatıcı Sanatci'yi atar. Statik adımlar yalnızca sınıfın ilk kullanımında görünür.">
    <svg viewBox="0 0 720 396" role="img" aria-labelledby="c509a-title c509a-desc">
      <title id="c509a-title">new Konser nesnesinin bütün kurulum sırası</title>
      <desc id="c509a-desc">İki sütun var: solda Konser (türetilmiş), sağda Etkinlik (taban). Adımlar yukarıdan aşağı numaralı. Solda 2 statik alan başlatıcısı, 3 statik yapıcı, 4 alan başlatıcısı. Bir ok base() etiketiyle sağa geçiyor: 5 statik alan başlatıcısı, 6 statik yapıcı, 7 alan başlatıcısı, 8 yapıcı gövdesi. Bir ok dönüş etiketiyle sola dönüyor: 9 Konser("genel") gövdesi, 10 Konser() gövdesi, 11 nesne başlatıcı. Altta renk açıklaması: statik adım, alan başlatıcısı, yapıcı gövdesi, nesne başlatıcı.</desc>
      <defs>
        <marker id="c509a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="170" y="20">Konser (türetilmiş)</text>
      <text class="t-sm t-b" x="550" y="20">Etkinlik (taban)</text>
      <rect class="n-ghost" x="30" y="32" width="280" height="328" rx="8" />
      <rect class="n-ghost" x="410" y="32" width="280" height="328" rx="8" />

      <rect class="n-info" x="40" y="40" width="260" height="24" rx="5" />
      <text class="t-xs t-on-info" x="170" y="52">2. statik alan başlatıcısı</text>
      <rect class="n-info" x="40" y="72" width="260" height="24" rx="5" />
      <text class="t-xs t-on-info" x="170" y="84">3. statik yapıcı</text>
      <rect class="n-plain" x="40" y="104" width="260" height="24" rx="5" />
      <text class="t-xs" x="170" y="116">4. alan başlatıcısı</text>

      <path class="l-accent" d="M302 116 L360 116 L360 148 L416 148" marker-end="url(#c509a-ah)" />
      <text class="t-xs t-mono t-accent t-start" x="366" y="132">base()</text>

      <rect class="n-info" x="420" y="136" width="260" height="24" rx="5" />
      <text class="t-xs t-on-info" x="550" y="148">5. statik alan başlatıcısı</text>
      <rect class="n-info" x="420" y="168" width="260" height="24" rx="5" />
      <text class="t-xs t-on-info" x="550" y="180">6. statik yapıcı</text>
      <rect class="n-plain" x="420" y="200" width="260" height="24" rx="5" />
      <text class="t-xs" x="550" y="212">7. alan başlatıcısı</text>
      <rect class="n-tip" x="420" y="232" width="260" height="24" rx="5" />
      <text class="t-xs t-on-tip" x="550" y="244">8. yapıcı gövdesi</text>

      <path class="l-accent" d="M418 244 L360 244 L360 276 L304 276" marker-end="url(#c509a-ah)" />
      <text class="t-xs t-muted t-end" x="354" y="260">dönüş</text>

      <rect class="n-tip" x="40" y="264" width="260" height="24" rx="5" />
      <text class="t-xs t-on-tip" x="170" y="276">9. Konser("genel") gövdesi</text>
      <rect class="n-tip" x="40" y="296" width="260" height="24" rx="5" />
      <text class="t-xs t-on-tip" x="170" y="308">10. Konser() gövdesi</text>
      <rect class="n-accent" x="40" y="328" width="260" height="24" rx="5" />
      <text class="t-xs t-on-accent" x="170" y="340">11. nesne başlatıcı</text>

      <rect class="n-info" x="40" y="374" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="60" y="381">statik adım, yalnızca ilk kullanımda</text>
      <rect class="n-plain" x="300" y="374" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="320" y="381">alan başlatıcısı</text>
      <rect class="n-tip" x="440" y="374" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="460" y="381">yapıcı gövdesi</text>
      <rect class="n-accent" x="568" y="374" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="588" y="381">nesne başlatıcı</text>
    </svg>
  </DiagramFrame>
</template>
