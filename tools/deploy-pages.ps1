$root = Split-Path -Parent $PSScriptRoot
$wt = Join-Path $env:TEMP 'Presentacion-gh-pages'
$src = Join-Path $root 'dist'

Set-Location $root

if (Test-Path $wt) {
  git worktree remove --force $wt
}
git worktree prune
git worktree add -B gh-pages $wt main | Out-Null

Set-Location $wt
git rm -rf --cached . | Out-Null
Get-ChildItem -Force | Where-Object { $_.Name -ne '.git' } | Remove-Item -Recurse -Force
Copy-Item -Path (Join-Path $src '*') -Destination $wt -Recurse -Force

git add -A
git commit -m "Publicar sitio Slidev en GitHub Pages"
git push -u origin gh-pages --force

Set-Location $root
git worktree remove --force $wt
Write-Host "Sitio publicado en https://pr-al.github.io/Presentacion/"
