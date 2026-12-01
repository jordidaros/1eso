Get-ChildItem -Path js -Recurse -Filter '*.js' | Select-String -Pattern 'setTimeout' | ForEach-Object {
    Write-Output "$($_.Path):$($_.LineNumber): $($_.Line.Trim())"
}
