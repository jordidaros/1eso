Get-ChildItem -Path js, index.html -Recurse | Select-String -Pattern 'id=["'']tenda["'']' | ForEach-Object {
    Write-Output "$($_.Path):$($_.LineNumber)"
}
