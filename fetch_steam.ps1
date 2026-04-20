$inventoryPath = ".\app.js"
$steamDataPath = ".\steam_data.json"

if (Test-Path $steamDataPath) {
    $steamData = Get-Content $steamDataPath -Raw -Encoding UTF8 | ConvertFrom-Json
} else {
    $steamData = @{}
}

$content = Get-Content $inventoryPath -Raw
$matches = [regex]::Matches($content, 'steamId:\s*(\d+)')

$newItems = 0

foreach ($match in $matches) {
    $steamId = $match.Groups[1].Value
    $exists = $steamData.PSObject.Properties.Name -contains $steamId
    if (-not $exists) {
        Write-Host "Fetching data for $steamId..."
        $url = "https://store.steampowered.com/api/appdetails?appids=$steamId&l=spanish"
        try {
            $response = Invoke-RestMethod -Uri $url
            if ($response.$steamId.success) {
                $data = $response.$steamId.data
                
                $desc = $data.short_description
                $desc = $desc -replace '<[^>]+>',''
                
                $screens = @()
                if ($data.screenshots) {
                    $limit = [math]::Min($data.screenshots.Count, 4)
                    for ($i = 0; $i -lt $limit; $i++) {
                        $screens += $data.screenshots[$i].path_full
                    }
                }
                
                $steamObj = [PSCustomObject]@{
                    screenshots = $screens
                    desc = $desc
                }
                
                $steamData | Add-Member -NotePropertyName $steamId -NotePropertyValue $steamObj
                $newItems++
                Write-Host "Success for $steamId"
            }
        } catch {
            Write-Host "Failed for $steamId"
        }
        Start-Sleep -Milliseconds 500
    }
}

if ($newItems -gt 0) {
    $steamData | ConvertTo-Json -Depth 10 | Set-Content $steamDataPath -Encoding UTF8
    Write-Host "Saved $newItems new items to steam_data.json"
} else {
    Write-Host "No new items to fetch."
}
