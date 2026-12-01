$bundleContent = [System.IO.File]::ReadAllText("js/bundle.js", [System.Text.Encoding]::UTF8)

$html = @"
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Inspect Main Content</title>
</head>
<body>
<div id="navbar-container"></div>
<main id="main-content"></main>
<div id="modal-container"></div>
<pre id="main-dump"></pre>

<script>
$bundleContent
</script>

<script>
state.currentStudent = state.students[0];
state.setView('dashboard');

// Click Tenda
var btnTenda = document.getElementById('nav-btn-tenda');
btnTenda.click();

setTimeout(function() {
    var main = document.getElementById('main-content');
    document.getElementById('main-dump').innerText = main.innerHTML.substring(0, 1000);
}, 200);
</script>
</body>
</html>
"@

$htmlPath = Join-Path $PWD "scratch_inspect_main.html"
[System.IO.File]::WriteAllText($htmlPath, $html, [System.Text.Encoding]::UTF8)

$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$domOut = Join-Path $PWD "scratch_dom_inspect.html"
$errOut = Join-Path $PWD "scratch_err_inspect.txt"

$p = Start-Process -FilePath $edge -ArgumentList "--headless=new", "--virtual-time-budget=2000", "--dump-dom", "--no-sandbox", "--disable-gpu", "`"$htmlPath`"" -PassThru -NoNewWindow -RedirectStandardOutput $domOut -RedirectStandardError $errOut
$p.WaitForExit(10000)

$content = Get-Content $domOut | Select-String -Pattern '<pre id="main-dump">([\s\S]*?)</pre>'
if ($content) {
    Write-Output $content.Matches[0].Groups[1].Value
} else {
    Get-Content $domOut -Head 40
}

Remove-Item -Path $htmlPath, $domOut, $errOut -Force -ErrorAction SilentlyContinue
