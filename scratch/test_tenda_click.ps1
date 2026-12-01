$bundleContent = [System.IO.File]::ReadAllText("js/bundle.js", [System.Text.Encoding]::UTF8)

$html = @"
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Test Tenda Click</title>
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
addLog('1. Setting student session...');
state.currentStudent = state.students[0];
state.setView('dashboard');
addLog('Dashboard view: ' + state.currentView + ', hash: ' + window.location.hash);

// Check if nav-btn-tenda exists
var btnTenda = document.getElementById('nav-btn-tenda');
addLog('2. nav-btn-tenda found: ' + (btnTenda ? 'YES' : 'NO'));

// Now click nav-btn-tenda FIRST TIME
addLog('3. Clicking nav-btn-tenda 1st time...');
btnTenda.click();
addLog('After 1st click: currentView=' + state.currentView + ', hash=' + window.location.hash);
addLog('main-content has Tenda: ' + (document.getElementById('main-content').innerHTML.indexOf('Tenda Oficial') !== -1));

// Now click nav-btn-tenda SECOND TIME
addLog('4. Clicking nav-btn-tenda 2nd time...');
btnTenda = document.getElementById('nav-btn-tenda');
btnTenda.click();
addLog('After 2nd click: currentView=' + state.currentView + ', hash=' + window.location.hash);
addLog('main-content has Tenda: ' + (document.getElementById('main-content').innerHTML.indexOf('Tenda Oficial') !== -1));
</script>
</body>
</html>
"@

$htmlPath = Join-Path $PWD "scratch_test_tenda.html"
[System.IO.File]::WriteAllText($htmlPath, $html, [System.Text.Encoding]::UTF8)

$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$domOut = Join-Path $PWD "scratch_dom_tenda.html"
$errOut = Join-Path $PWD "scratch_err_tenda.txt"

$p = Start-Process -FilePath $edge -ArgumentList "--headless", "--dump-dom", "--no-sandbox", "--disable-gpu", "`"$htmlPath`"" -PassThru -NoNewWindow -RedirectStandardOutput $domOut -RedirectStandardError $errOut
$p.WaitForExit(10000)

$content = Get-Content $domOut | Select-String -Pattern '<pre id="log">([\s\S]*?)</pre>'
if ($content) {
    Write-Output $content.Matches[0].Groups[1].Value
} else {
    Get-Content $domOut -Head 40
}

Remove-Item -Path $htmlPath, $domOut, $errOut -Force -ErrorAction SilentlyContinue
