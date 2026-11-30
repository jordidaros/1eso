$files = @(
    @{ Header = "// 1. DADES INICIALS D'ALUMNES I CLASSES"; Path = "js/data/defaultStudents.js" },
    @{ Header = "// 2. DADES DE MECANOGRAFIA (15 NIVELLS PROGRESSIUS)"; Path = "js/data/mecanografiaData.js" },
    @{ Header = "// 3. CONTINGUTS DIDÀCTICS (CURRÍCULUM DOGV I IES BENIGASLÓ)"; Path = "js/data/continguts.js" },
    @{ Header = "// 4. SINTETITZADOR DE SO (WEB AUDIO API)"; Path = "js/audio.js" },
    @{ Header = "// 5. CLIENT SUPABASE"; Path = "js/supabaseClient.js" },
    @{ Header = "// 5.5 SISTEMA DE GAMIFICACIÓ (NIVELLS I INSÍGNIES)"; Path = "js/data/gamificacio.js" },
    @{ Header = "// 6. ESTAT GLOBAL (STATE)"; Path = "js/state.js" },
    @{ Header = "// 7.1 NAVBAR"; Path = "js/components/navbar.js" },
    @{ Header = "// 7.2 DASHBOARD"; Path = "js/components/dashboard.js" },
    @{ Header = "// 7.3 VITRINA"; Path = "js/components/vitrina.js" },
    @{ Header = "// 7.3.5 TENDA DE RECOMPENSES"; Path = "js/components/tenda.js" },
    @{ Header = "// 7.4 MOTOR DE REPTES I ESCAPE ROOM"; Path = "js/components/repteEngine.js" },
    @{ Header = "// 7.5 MECANOGRAFIA"; Path = "js/components/mecanografia.js" },
    @{ Header = "// 7.6 RANQUING"; Path = "js/components/ranquing.js" },
    @{ Header = "// 7.7 ADMIN"; Path = "js/components/admin.js" },
    @{ Header = "// 7.8 MODALS D'AUTENTICACIÓ I GESTIÓ"; Path = "js/components/authModal.js" }
)

$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine("// BUNDLE AUTÒNOM PER A FUNCIONAR SENSE RESTRICCIONS CORS (FILE:// I HTTP)")
[void]$sb.AppendLine("(() => {")

foreach ($item in $files) {
    [void]$sb.AppendLine("    // -------------------------------------------------------------")
    [void]$sb.AppendLine("    " + $item.Header)
    [void]$sb.AppendLine("    // -------------------------------------------------------------")
    
    $fullPath = Join-Path $PWD $item.Path
    $lines = [System.IO.File]::ReadAllLines($fullPath, [System.Text.Encoding]::UTF8)
    foreach ($line in $lines) {
        if ($line -match '^\s*import\b') {
            continue
        }
        $cleaned = $line -replace '^(\s*)export\s+default\s+', '$1'
        $cleaned = $cleaned -replace '^(\s*)export\s+', '$1'
        [void]$sb.AppendLine($cleaned)
    }
    [void]$sb.AppendLine("")
}

$section8 = @'
    // -------------------------------------------------------------
    // 8. RENDERITZACIÓ PRINCIPAL I INICIALITZACIÓ
    // -------------------------------------------------------------
    // Exposem per a ús en consola / debug si cal
    window.state = state;
    window.sound = sound;

    function renderApp() {
        renderNavbar();
        if (!state.isAuthenticated()) {
            renderLoginGate();
            return;
        }
        switch (state.currentView) {
            case 'dashboard': renderDashboard(); break;
            case 'repte': renderRepteEngine(); break;
            case 'mecanografia': renderMecanografia(); break;
            case 'ranquing': renderRanquing(); break;
            case 'admin': renderAdmin(); break;
            case 'vitrina': renderVitrina(); break;
            case 'tenda': renderTenda(); break;
            default: renderDashboard(); break;
        }
    }

    // Subscriure renderització a canvis d'estat
    state.subscribe(() => renderApp());

    // Inicialització
    setupModals();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            renderApp();
            if (state.currentStudent && !state.isTeacherMode && !state.previewStudent) {
                setTimeout(() => checkAndShowStudentNewsModal(state.currentStudent), 600);
            }
        });
    } else {
        renderApp();
        if (state.currentStudent && !state.isTeacherMode && !state.previewStudent) {
            setTimeout(() => checkAndShowStudentNewsModal(state.currentStudent), 600);
        }
    }
})();
'@

[void]$sb.AppendLine($section8)
$target = Join-Path $PWD "js/bundle.js"
[System.IO.File]::WriteAllText($target, $sb.ToString(), [System.Text.Encoding]::UTF8)
Write-Output "bundle.js generat correctament. Mida: $((Get-Item $target).Length) bytes"
