# Pixel Hoppers - Art Preview: writes list.json (the file list the page reads on a web host), without Node.
# Same content as build-list.mjs / server.ps1's GET /list. Run it before uploading the folder to a web host.
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$assets = Join-Path $root 'assets'
$colorDirs = @('Mau-Map-San-Co')
$epoch = [DateTime]::new(1970, 1, 1, 0, 0, 0, [DateTimeKind]::Utc)
$items = @()
if (Test-Path $assets) {
  foreach ($f in Get-ChildItem -Path $assets -Recurse -File -Filter '*.json') {
    $items += [ordered]@{ path = $f.FullName.Substring($assets.Length + 1).Replace('\', '/'); time = [long]($f.LastWriteTimeUtc - $epoch).TotalMilliseconds }
  }
}
foreach ($dir in $colorDirs) {
  $d = Join-Path $root $dir
  if (-not (Test-Path $d)) { continue }
  foreach ($f in Get-ChildItem -Path $d -File -Filter '*.json') {
    $items += [ordered]@{ path = $dir + '/' + $f.Name; time = [long]($f.LastWriteTimeUtc - $epoch).TotalMilliseconds; top = 1 }
  }
}
$items = @($items | Sort-Object { $_.path })
$json = if ($items.Count) { ConvertTo-Json -InputObject $items -Compress -Depth 3 } else { '[]' }
[IO.File]::WriteAllText((Join-Path $root 'list.json'), $json, (New-Object Text.UTF8Encoding $false))
Write-Host "list.json: $($items.Count) file"
