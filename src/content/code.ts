/**
 * Código e saídas de terminal mostrados no site. Tudo copiado de verdade, só encurtado com "…".
 * O HTML já vem com as cores (classes de src/components/Code.astro).
 */

/** NOCT: crates/noct-app/src/file_changes.rs, função approve(). */
export const lumeApprove = `<span class="c">/// Approves a pending change and writes its content. The file must still hold the base the change</span>
<span class="c">/// was proposed against; if it does not, nothing is written and the change stays pending.</span>
<span class="k">pub fn</span> <span class="f">approve</span>(
    persistence: &amp;<span class="t">Persistence</span>,
    blocked: &amp;[<span class="t">PathBuf</span>],
    id: &amp;<span class="t">str</span>,
) -&gt; <span class="t">Result</span>&lt;<span class="t">FileChange</span>, <span class="t">CommandError</span>&gt; {
    <span class="c">…</span>
    <span class="k">let</span> change = <span class="f">find</span>(&amp;journal, id)?;
    <span class="c">…</span>
    <span class="f">authorize</span>(persistence, blocked, &amp;change.workspace)?;
    <span class="k">let</span> target = <span class="f">target_of</span>(&amp;change)?;
    <span class="k">match</span> <span class="f">read_base</span>(&amp;target) {
        <span class="t">Ok</span>(current) <span class="k">if</span> current == change.base =&gt; {}
        <span class="t">Err</span>(<span class="t">CommandError</span>::Persistence) =&gt; <span class="k">return</span> <span class="t">Err</span>(<span class="t">CommandError</span>::Persistence),
        _ =&gt; <span class="k">return</span> <span class="t">Err</span>(<span class="t">CommandError</span>::ChangeConflict),
    }
    <span class="c">…</span>
}`;

/** NOCT: crates/noct-app/src/file_changes.rs, função undo(). */
export const lumeUndo = `<span class="c">/// Undoes an applied change. The file must still hold the content the change wrote; if it changed since, nothing is written.</span>
<span class="c">/// An undone change that created its file removes it; otherwise the base is written back.</span>
<span class="k">pub fn</span> <span class="f">undo</span>(
    persistence: &amp;<span class="t">Persistence</span>,
    blocked: &amp;[<span class="t">PathBuf</span>],
    id: &amp;<span class="t">str</span>,
) -&gt; <span class="t">Result</span>&lt;<span class="t">FileChange</span>, <span class="t">CommandError</span>&gt; {
    <span class="c">…</span>
    <span class="k">match</span> <span class="f">read_base</span>(&amp;target) {
        <span class="t">Ok</span>(<span class="t">Some</span>(current)) <span class="k">if</span> current == change.content =&gt; {}
        <span class="t">Err</span>(<span class="t">CommandError</span>::Persistence) =&gt; <span class="k">return</span> <span class="t">Err</span>(<span class="t">CommandError</span>::Persistence),
        _ =&gt; <span class="k">return</span> <span class="t">Err</span>(<span class="t">CommandError</span>::ChangeConflict),
    }
    <span class="c">…</span>
    <span class="k">let</span> written = <span class="k">match</span> &amp;change.base {
        <span class="t">Some</span>(base) =&gt; <span class="f">write_content</span>(&amp;target, base, mode),
        <span class="t">None</span> =&gt; fs::<span class="f">remove_file</span>(&amp;target).<span class="f">map_err</span>(|_| <span class="t">CommandError</span>::ChangeWrite),
    };
    <span class="c">…</span>
}`;

/** Saída real de: gh release view rust-v0.1.0 -R gustavomfg/NOCT (só os nomes dos arquivos). */
export const lumeRelease = `<span class="p">$</span> gh release view rust-v0.1.0 -R gustavomfg/NOCT --json assets --jq '.assets[].name'
<span class="o">NOCT_0.1.0_aarch64.dmg
NOCT_0.1.0_amd64.AppImage
NOCT_0.1.0_amd64.deb
NOCT_0.1.0_linux-x86_64.tar.gz
NOCT_0.1.0_x64-setup.exe
NOCT_0.1.0_x64.dmg
SHA256SUMS</span>`;

/** prototype-u01: src/main/java/ultron/tools/Gate.java. */
export const ecoGate = `<span class="k">public</span> <span class="t">String</span> <span class="f">handle</span>(<span class="t">String</span> name, <span class="t">JsonNode</span> args) {
    <span class="k">try</span> {
        <span class="k">return switch</span> (name) {
            <span class="k">case</span> <span class="s">"abrir_aplicativo"</span> -&gt; <span class="f">openApp</span>(args);
            <span class="k">case</span> <span class="s">"ler_arquivo"</span> -&gt; <span class="f">readFile</span>(args);
            <span class="k">case</span> <span class="s">"rodar_comando"</span> -&gt; <span class="f">runCommand</span>(args);
            <span class="k">default</span> -&gt; <span class="s">"Ferramenta desconhecida: "</span> + name;
        };
    } <span class="k">catch</span> (<span class="t">Blocked</span> b) {
        <span class="k">return</span> <span class="s">"Bloqueado pela trava (Gustavo nem foi consultado): "</span> + b.<span class="f">getMessage</span>();
    } <span class="c">…</span>
}

<span class="c">// em cada ferramenta, depois de montar a proposta:</span>
<span class="k">if</span> (!approver.<span class="f">approve</span>(p)) <span class="k">return</span> <span class="s">"Gustavo negou."</span>;`;
