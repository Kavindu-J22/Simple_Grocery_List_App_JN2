$baseUrl = "http://localhost:5000/api"
$token = ""

# 1. Signup
Write-Host "1. Testing Signup..." -ForegroundColor Cyan
$signupBody = @{
    name = "John Doe"
    email = "john@example.com"
    password = "password123"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "$baseUrl/auth/signup" -Method Post -Body $signupBody -ContentType "application/json"
    $token = $response.token
    Write-Host "Signup Success! Token received." -ForegroundColor Green
} catch {
    Write-Host "Signup Failed: $_" -ForegroundColor Red
}

# 2. Login
Write-Host "`n2. Testing Login..." -ForegroundColor Cyan
$loginBody = @{
    email = "john@example.com"
    password = "password123"
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "$baseUrl/auth/login" -Method Post -Body $loginBody -ContentType "application/json"
    $token = $response.token
    Write-Host "Login Success! Token received." -ForegroundColor Green
} catch {
    Write-Host "Login Failed: $_" -ForegroundColor Red
}

# 3. Create Grocery Item
Write-Host "`n3. Creating Grocery Item..." -ForegroundColor Cyan
$itemBody = @{
    name = "Apples"
    quantity = "1kg"
    category = "Fruit"
} | ConvertTo-Json

$headers = @{
    Authorization = "Bearer $token"
}

try {
    $response = Invoke-RestMethod -Uri "$baseUrl/grocery" -Method Post -Body $itemBody -ContentType "application/json" -Headers $headers
    $itemId = $response.data._id
    Write-Host "Item Created! ID: $itemId" -ForegroundColor Green
} catch {
    Write-Host "Create Item Failed: $_" -ForegroundColor Red
}

# 4. Get All Items
Write-Host "`n4. Getting All Items..." -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "$baseUrl/grocery" -Method Get -Headers $headers
    Write-Host "Found $($response.count) items." -ForegroundColor Green
    $response.data | ForEach-Object { Write-Host "- $($_.name) ($($_.quantity))" }
} catch {
    Write-Host "Get Items Failed: $_" -ForegroundColor Red
}

# 5. Update Item
Write-Host "`n5. Updating Item (Toggle Purchase)..." -ForegroundColor Cyan
$updateBody = @{
    isPurchased = $true
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "$baseUrl/grocery/$itemId" -Method Put -Body $updateBody -ContentType "application/json" -Headers $headers
    Write-Host "Item Updated! isPurchased: $($response.data.isPurchased)" -ForegroundColor Green
} catch {
    Write-Host "Update Item Failed: $_" -ForegroundColor Red
}

# 6. Delete Item
Write-Host "`n6. Deleting Item..." -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "$baseUrl/grocery/$itemId" -Method Delete -Headers $headers
    Write-Host "Item Deleted!" -ForegroundColor Green
} catch {
    Write-Host "Delete Item Failed: $_" -ForegroundColor Red
}
