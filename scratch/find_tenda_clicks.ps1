Get-ChildItem -Path js/components -Recurse -Filter '*.js' | Select-String -Pattern 'tenda' | ForEach-Object {
    Write-Output "$($_.Path):$($_.LineNumber): $($_.Line.Trim())"
}
