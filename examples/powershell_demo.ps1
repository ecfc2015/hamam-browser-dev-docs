# Hamam Browser v0.6 — Zero-Dependency PowerShell Quickstart (REST API + Native MCP)
# 1. Start Hamam Browser:
#    .\HamamBrowser.exe --headless --turbo --mcp --api-port=9229 --clean
# 2. Run this script:
#    powershell -ExecutionPolicy Bypass -File .\powershell_demo.ps1

$Base = "http://127.0.0.1:9229"

Write-Host "1. Checking Status..." -ForegroundColor Cyan
$status = Invoke-RestMethod -Uri "$Base/api/status" -Method Get
$status | ConvertTo-Json -Depth 4

Write-Host "`n2. Navigating with Turbo Mode (skips heavy media/fonts)..." -ForegroundColor Cyan
$navBody = @{ url = "https://example.com"; turbo = $true; waitMs = 800 } | ConvertTo-Json
$nav = Invoke-RestMethod -Uri "$Base/api/navigate" -Method Post -ContentType "application/json" -Body $navBody
$nav | ConvertTo-Json -Depth 4

Write-Host "`n3. Extracting clean LLM-Ready Markdown..." -ForegroundColor Cyan
$md = Invoke-RestMethod -Uri "$Base/api/markdown" -Method Get
Write-Host $md.markdown

Write-Host "`n4. Querying Native MCP (Model Context Protocol) tools/list..." -ForegroundColor Cyan
$mcpBody = @{ jsonrpc = "2.0"; id = 1; method = "tools/list" } | ConvertTo-Json
$mcp = Invoke-RestMethod -Uri "$Base/mcp" -Method Post -ContentType "application/json" -Body $mcpBody
$mcp.result.tools | Select-Object name, description | Format-Table -AutoSize
