$bundleContent = [System.IO.File]::ReadAllText("js/bundle.js", [System.Text.Encoding]::UTF8)

$html = @"
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Test Tenda Async Click</title>
</head>
<body>
<div id="navbar-container"></div>
<main id="main-content"></main>
<div id="modal-container"></div>
<pre id="log"></pre>

<script>
var logs = [];
function addLog(msg) {
    logs.push(msg);
    console.log(msg);
    document.getElementById('log').innerText = logs.join('\n');
}

window.onerror = function(msg, src, line, col, err) {
    addLog('ERROR: ' + msg + ' at ' + line + ':' + col);
};
</script>

<script>
$bundleContent
</script>

<script>
// Simulate student login
state.currentStudent = state.students[0];
state.setView('dashboard');

window.addEventListener('hashchange', function() {
    addLog('EVENT hashchange fired! location.hash=' + window.location.hash + ', currentView=' + state.currentView);
});

state.subscribe(function() {
    addLog('EVENT state notify fired! currentView=' + state.currentView);
});

addLog('INITIAL: currentView=' + state.currentView + ', hash=' + window.location.hash);

var btnTenda = document.getElementById('nav-btn-tenda');
addLog('CLICK 1: clicking nav-btn-tenda...');
btnTenda.click();

setTimeout(function() {
    addLog('AFTER 200ms: currentView=' + state.currentView + ', hash=' + window.location.hash);
    addLog('main has Tenda: ' + (document.getElementById('main-content').innerHTML.indexOf('Tenda Oficial') !== -1));
    addLog('main has Dashboard: ' + (document.getElementById('main-content').innerHTML.indexOf('Missió') !== -1 || document.getElementById('main-content').innerHTML.indexOf('Bloc') !== -1));
    
    // Now click 2nd time
    addLog('CLICK 2: clicking nav-btn-tenda 2nd time...');
    var btnTenda2 = document.getElementById('nav-btn-tenda') || document.getElementById('btn-nav-coins');
    if (btnTenda2) btnTenda2.click();
    
    setTimeout(function() {
        addLog('AFTER CLICK 2 (200ms): currentView=' + state.currentView + ', hash=' + window.location.hash);
        addLog('main has Tenda: ' + (document.getElementById('main-content').innerHTML.indexOf('Tenda Oficial') !== -1));
        document.getElementById('done-flag').innerText = 'DONE';
    }, 200);
}, 200);
</script>
<div id="done-flag">WAITING</div>
</body>
</html>
"@

$htmlPath = Join-Path $PWD "scratch_test_tenda_async.html"
[System.IO.File]::WriteAllText($htmlPath, $html, [System.Text.Encoding]::UTF8)

$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$domOut = Join-Path $PWD "scratch_dom_tenda_async.html"
$errOut = Join-Path $PWD "scratch_err_tenda_async.txt"

$p = Start-Process -FilePath $edge -ArgumentList "--headless=new", "--virtual-time-budget=2000", "--dump-dom", "--no-sandbox", "--disable-gpu", "`"$htmlPath`"" -PassThru -NoNewWindow -RedirectStandardOutput $domOut -RedirectStandardError $errOut
$p.WaitForExit(10000)

$content = Get-Content $domOut | Select-String -Pattern '<pre id="log">([\s\S]*?)</pre>'
if ($content) {
    Write-Output $content.Matches[0].Groups[1].Value
} else {
    Get-Content $domOut -Head 40
}

Remove-Item -Path $htmlPath, $domOut, $errOut -Force -ErrorAction SilentlyContinue
