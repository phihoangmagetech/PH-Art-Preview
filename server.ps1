# Pixel Hoppers - Art Preview: a tiny local web server (Windows PowerShell, nothing to install).
# Serves this folder at http://localhost:8137/ and lists the .json files in assets/ (GET /list).
# Close this window to stop it.
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$port = 8137
$url = "http://localhost:$port/"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($url)
try { $listener.Start() } catch {
  Write-Host "Port $port is busy - the preview is probably running already. Opening it."
  Start-Process $url
  Start-Sleep -Seconds 3
  exit
}
Write-Host ""
Write-Host "  Pixel Hoppers - Art Preview"
Write-Host "  $url"
Write-Host "  Put the .json exports in: $root\assets\<Set>\"
Write-Host "  Close this window to stop."
Write-Host ""
Start-Process $url

$types = @{
  '.html' = 'text/html; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'; '.json' = 'application/json; charset=utf-8'
  '.css' = 'text/css; charset=utf-8'; '.md' = 'text/plain; charset=utf-8'; '.png' = 'image/png'; '.ico' = 'image/x-icon'
}
$assets = Join-Path $root 'assets'
$colorDirs = @('Mau-Map-San-Co')

while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $res = $ctx.Response
  try {
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
    $res.Headers.Add('Cache-Control', 'no-store')
    if ($path -eq '/list') {
      # every .json under assets/: its path (from assets/, with /) and when it last changed
      $items = @()
      if (Test-Path $assets) {
        foreach ($f in Get-ChildItem -Path $assets -Recurse -File -Filter '*.json') {
          $rel = $f.FullName.Substring($assets.Length + 1).Replace('\', '/').Replace('"', '\"')
          $items += '{"path":"' + $rel + '","time":' + $f.LastWriteTimeUtc.Ticks + '}'
        }
      }
      # the map colour folder (Mau-Map-San-Co): path from this folder, "top":1
      foreach ($dir in $colorDirs) {
        $d = Join-Path $root $dir
        if (-not (Test-Path $d)) { continue }
        foreach ($f in Get-ChildItem -Path $d -File -Filter '*.json') {
          $rel = ($dir + '/' + $f.Name).Replace('"', '\"')
          $items += '{"path":"' + $rel + '","time":' + $f.LastWriteTimeUtc.Ticks + ',"top":1}'
        }
      }
      $bytes = [Text.Encoding]::UTF8.GetBytes('[' + ($items -join ',') + ']')
      $res.ContentType = 'application/json; charset=utf-8'
    } else {
      if ($path -eq '/') { $path = '/index.html' }
      $full = [IO.Path]::GetFullPath((Join-Path $root $path.TrimStart('/')))
      if (-not $full.StartsWith($root, [StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $full -PathType Leaf)) {
        $res.StatusCode = 404
        $bytes = [Text.Encoding]::UTF8.GetBytes('Not found')
      } else {
        $bytes = [IO.File]::ReadAllBytes($full)
        $type = $types[[IO.Path]::GetExtension($full).ToLower()]
        if ($type) { $res.ContentType = $type } else { $res.ContentType = 'application/octet-stream' }
      }
    }
    $res.OutputStream.Write($bytes, 0, $bytes.Length)
  } catch {
    Write-Host "Error: $_"
  } finally {
    $res.Close()
  }
}
