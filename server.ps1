param(
    [int]$Port = 8080,
    [switch]$NoBrowser
)

$ErrorActionPreference = "Stop"
$RootDir = $PSScriptRoot
$DataDir = Join-Path $RootDir "data"
$DbPath = Join-Path $DataDir "db.json"

if (-not (Test-Path $DataDir)) {
    New-Item -ItemType Directory -Path $DataDir -Force | Out-Null
}

function Get-Sha256Hash {
    param([string]$Text)
    $sha = [System.Security.Cryptography.SHA256]::Create()
    try {
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($Text)
        $hash = $sha.ComputeHash($bytes)
        return ([System.BitConverter]::ToString($hash) -replace '-', '').ToLowerInvariant()
    } finally {
        $sha.Dispose()
    }
}

function Get-DefaultProducts {
    return @(
        @{
            id = "hikvision-hd-cameras"
            name = "Hikvision HD Cameras"
            brand = "Hikvision"
            category = "cameras"
            categoryLabel = "CCTV Cameras"
            image = "images/real-hikvision-hd.jpg"
            description = "Turbo HD 2MP / 5MP indoor dome and outdoor bullet cameras with crisp night vision."
            specs = @("1080p / 5MP Full HD Clarity", "Smart IR Night Vision (20-40m)", "IP67 Weatherproof Housing")
        },
        @{
            id = "hikvision-ip-cameras"
            name = "Hikvision IP Cameras"
            brand = "Hikvision"
            category = "cameras"
            categoryLabel = "CCTV Cameras"
            image = "images/real-hikvision-ip.png"
            description = "High-definition PoE network cameras with ColorVu/AcuSense smart detection and mobile view."
            specs = @("Single-Cable PoE Installation", "H.265+ Storage Compression", "Built-in Mic & Motion Alerts")
        },
        @{
            id = "hikvision-dvr-nvr"
            name = "Hikvision DVR and NVR"
            brand = "Hikvision"
            category = "recorders"
            categoryLabel = "DVR & NVR"
            image = "images/real-hikvision-dvr.jpg"
            description = "4, 8, 16 & 32-channel Turbo HD DVRs and PoE NVRs with Hik-Connect smartphone access."
            specs = @("HDMI / VGA Dual Display", "Supports up to 10TB Surveillance HDD", "Instant Playback & Cloud P2P")
        },
        @{
            id = "crystal-pabx-apartments"
            name = "Crystal PABX System for Apartments"
            brand = "Crystal"
            category = "telecom"
            categoryLabel = "Intercom & Telecom"
            image = "images/real-crystal-pabx.jpg"
            description = "Multi-flat apartment intercom and security gate communication exchange (16 to 256+ lines)."
            specs = @("Flat-to-Flat & Guard Room Calling", "Caller ID & Flexible Flat Numbering", "Emergency & Maintenance Hotlines")
        },
        @{
            id = "crystal-epabx-offices"
            name = "Crystal EPABX System for Offices"
            brand = "Crystal"
            category = "telecom"
            categoryLabel = "Intercom & Telecom"
            image = "images/real-crystal-epabx.jpg"
            description = "Reliable commercial EPABX switchboard for offices, clinics, hotels and showrooms."
            specs = @("Auto Attendant & Call Transfer", "Multiple P&T / Trunk Line Support", "Conference & Call Forwarding")
        },
        @{
            id = "crystal-kts-systems"
            name = "Crystal KTS Systems"
            brand = "Crystal"
            category = "telecom"
            categoryLabel = "Intercom & Telecom"
            image = "images/real-crystal-kts.jpg"
            description = "Executive Key Telephone System and reception operator consoles with one-touch DSS keys."
            specs = @("Backlit LCD Caller Display", "Programmable Busy Lamp Keys", "Hands-free Speaker & Hold Music")
        },
        @{
            id = "essl-biometric-attendance"
            name = "eSSL Biometric System for Attendance"
            brand = "eSSL"
            category = "biometric"
            categoryLabel = "Biometric"
            image = "images/real-essl-biometric.jpg"
            description = "Fingerprint, Face Recognition and RFID card time-attendance and door access terminals."
            specs = @("Fast Fingerprint & Face Scan", "TCP/IP, Wi-Fi & USB Log Export", "eTimeTrackLite Payroll Reports")
        },
        @{
            id = "fct-fixed-cellular-terminals"
            name = "FCT (Fixed Cellular Terminals)"
            brand = "FCT"
            category = "telecom"
            categoryLabel = "Intercom & Telecom"
            image = "images/real-fct.jpg"
            description = "GSM/4G SIM-to-Landline and EPABX trunk gateways to route office calls via mobile SIMs."
            specs = @("Connects Directly to EPABX / Phone", "High-Gain External Magnetic Antenna", "Reduces Commercial Calling Costs")
        },
        @{
            id = "crystal-hd-cameras"
            name = "Crystal HD Cameras"
            brand = "Crystal"
            category = "cameras"
            categoryLabel = "CCTV Cameras"
            image = "images/real-crystal-hd.jpg"
            description = "Cost-effective HD analog dome and bullet cameras for homes, shops, and apartments."
            specs = @("Crystal-Clear Day & Night Video", "Wide-Angle Lens Coverage", "Low-Power Reliable Operation")
        },
        @{
            id = "crystal-ip-cameras"
            name = "Crystal IP Cameras"
            brand = "Crystal"
            category = "cameras"
            categoryLabel = "CCTV Cameras"
            image = "images/real-crystal-ip.jpg"
            description = "Network IP security cameras delivering sharp digital footage with PoE and ONVIF support."
            specs = @("2MP / 4MP / 5MP IP Resolution", "PoE & Remote Mobile App Support", "Durable Indoor/Outdoor Build")
        },
        @{
            id = "crystal-dvr-nvr"
            name = "Crystal DVR and NVR"
            brand = "Crystal"
            category = "recorders"
            categoryLabel = "DVR & NVR"
            image = "images/real-crystal-dvr.jpg"
            description = "Multi-channel Crystal digital and network video recorders for 24/7 continuous surveillance."
            specs = @("4 / 8 / 16 Channel Options", "Motion-Triggered Recording", "USB Backup & Remote Viewing")
        },
        @{
            id = "prama-ip-cameras"
            name = "Prama IP Cameras"
            brand = "Prama"
            category = "cameras"
            categoryLabel = "CCTV Cameras"
            image = "images/real-prama-ip.jpg"
            description = "Make-in-India Prama IP dome and bullet cameras built for reliable commercial security."
            specs = @("True WDR & IR Night Vision", "Smart Intrusion Detection", "Weather & Dust Resistant")
        },
        @{
            id = "prama-nvr"
            name = "Prama NVR"
            brand = "Prama"
            category = "recorders"
            categoryLabel = "DVR & NVR"
            image = "images/real-prama-nvr.jpg"
            description = "High-throughput Prama Network Video Recorders supporting multi-megapixel IP camera feeds."
            specs = @("4K HDMI Output & PoE Ports", "Multi-Channel Sync Playback", "Mobile & Desktop VMS Ready")
        },
        @{
            id = "essl-orcus-wifi-biometric"
            name = "eSSL Orcus WiFi Biometric, Proximity & Face Device"
            brand = "eSSL"
            category = "biometric"
            categoryLabel = "Biometric"
            image = "images/real-essl-orcus.jpg"
            description = "Compact Wi-Fi biometric terminal supporting face recognition, fingerprint, and proximity card attendance."
            specs = @("Face, Fingerprint & Proximity Card", "Built-in Wi-Fi, TCP/IP & USB", "Time Attendance & Door Access")
        },
        @{
            id = "kanwee-k20-walkie-talkie"
            name = "Kanwee K20 Walkie Talkie (License Free Two-Way Radio)"
            brand = "Kanwee"
            category = "telecom"
            categoryLabel = "Telecom & Radio"
            image = "images/real-kanwee-k20.jpg"
            description = "Thin, compact license-free PMR446MHz professional transceiver with 4500mAh lithium battery pack."
            specs = @("License Free PMR446MHz (WPC Approved)", "4500mAh Long-Life Lithium Battery", "Long-Range Two-Way Voice Clarity")
        }
    )
}

function Get-CategoryLabel {
    param([string]$Category)
    switch ($Category) {
        "cameras" { return "CCTV Cameras" }
        "recorders" { return "DVR & NVR" }
        "telecom" { return "Intercom & Telecom" }
        "biometric" { return "Biometric" }
        default { return "Security & Telecom" }
    }
}

function New-DefaultDb {
    return @{
        settings = @{
            companyName = "Sree Sai Tele Systems"
            adminPhone = "9849264872"
            adminEmail = "sreesaitelesystems@gmail.com"
            companyAddress = "# 4-262/1, 2nd Floor, Navajeevan Nagar, Balanagar, Hyderabad."
            businessHours = "Mon - Sat: 9:30 AM - 8:00 PM"
            adminPasswordHash = (Get-Sha256Hash "admin123")
            smtpEnabled = $false
            smtpHost = "smtp.gmail.com"
            smtpPort = 587
            smtpUser = "sreesaitelesystems@gmail.com"
            smtpPass = ""
        }
        products = (Get-DefaultProducts)
        users = @()
        sessions = @()
        quotes = @()
        notifications = @()
    }
}

function Read-Db {
    if (-not (Test-Path $DbPath)) {
        $db = New-DefaultDb
        Save-Db $db
        return $db
    }
    $raw = Get-Content -Path $DbPath -Raw -Encoding UTF8
    if ([string]::IsNullOrWhiteSpace($raw)) {
        $db = New-DefaultDb
        Save-Db $db
        return $db
    }
    $parsed = $raw | ConvertFrom-Json
    $products = @($parsed.products | Where-Object { $null -ne $_ })
    if ($products.Count -eq 0 -and -not $parsed.productsInitialized) {
        $products = Get-DefaultProducts
    }
    $db = @{
        productsInitialized = $true
        settings = @{
            companyName = if ($parsed.settings.companyName) { $parsed.settings.companyName } else { "Sree Sai Tele Systems" }
            adminPhone = if ($parsed.settings.adminPhone) { $parsed.settings.adminPhone } else { "9849264872" }
            adminEmail = if ($parsed.settings.adminEmail) { $parsed.settings.adminEmail } else { "sreesaitelesystems@gmail.com" }
            companyAddress = if ($null -ne $parsed.settings.companyAddress) { $parsed.settings.companyAddress } else { "# 4-262/1, 2nd Floor, Navajeevan Nagar, Balanagar, Hyderabad." }
            businessHours = if ($parsed.settings.businessHours) { $parsed.settings.businessHours } else { "Mon - Sat: 9:30 AM - 8:00 PM" }
            adminPasswordHash = if ($parsed.settings.adminPasswordHash) { $parsed.settings.adminPasswordHash } else { (Get-Sha256Hash "admin123") }
            smtpEnabled = [bool]$parsed.settings.smtpEnabled
            smtpHost = if ($parsed.settings.smtpHost) { $parsed.settings.smtpHost } else { "smtp.gmail.com" }
            smtpPort = if ($parsed.settings.smtpPort) { [int]$parsed.settings.smtpPort } else { 587 }
            smtpUser = if ($parsed.settings.smtpUser) { $parsed.settings.smtpUser } else { "sreesaitelesystems@gmail.com" }
            smtpPass = if ($parsed.settings.smtpPass) { $parsed.settings.smtpPass } else { "" }
        }
        products = $products
        users = @($parsed.users | Where-Object { $null -ne $_ })
        sessions = @($parsed.sessions | Where-Object { $null -ne $_ })
        quotes = @($parsed.quotes | Where-Object { $null -ne $_ })
        notifications = @($parsed.notifications | Where-Object { $null -ne $_ })
    }
    return $db
}

function Save-Db {
    param($Db)
    $Db.productsInitialized = $true
    $json = $Db | ConvertTo-Json -Depth 12
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($DbPath, $json, $utf8NoBom)
}

function Send-AdminEmail {
    param(
        $Settings,
        [string]$Subject,
        [string]$Body
    )
    if (-not $Settings.smtpEnabled -or [string]::IsNullOrWhiteSpace($Settings.smtpPass) -or [string]::IsNullOrWhiteSpace($Settings.smtpUser)) {
        return @{
            sent = $false
            channel = "in-app"
            detail = "SMTP not configured (in-app & browser alert delivered; add Gmail App Password in Admin Settings to send emails)"
        }
    }
    try {
        $mail = New-Object System.Net.Mail.MailMessage
        $mail.From = $Settings.smtpUser
        $mail.To.Add($Settings.adminEmail)
        $mail.Subject = $Subject
        $mail.Body = $Body
        $mail.IsBodyHtml = $false

        $smtp = New-Object System.Net.Mail.SmtpClient($Settings.smtpHost, [int]$Settings.smtpPort)
        $smtp.EnableSsl = $true
        $smtp.Credentials = New-Object System.Net.NetworkCredential($Settings.smtpUser, $Settings.smtpPass)
        $smtp.Timeout = 10000
        $smtp.Send($mail)
        $mail.Dispose()
        $smtp.Dispose()
        return @{
            sent = $true
            channel = "smtp+in-app"
            detail = "Email sent to $($Settings.adminEmail)"
        }
    } catch {
        return @{
            sent = $false
            channel = "in-app"
            detail = "Email delivery failed: $($_.Exception.Message)"
        }
    }
}

function Get-MimeType {
    param([string]$FilePath)
    switch ([System.IO.Path]::GetExtension($FilePath).ToLowerInvariant()) {
        ".html" { return "text/html; charset=utf-8" }
        ".css"  { return "text/css; charset=utf-8" }
        ".js"   { return "application/javascript; charset=utf-8" }
        ".json" { return "application/json; charset=utf-8" }
        ".png"  { return "image/png" }
        ".jpg"  { return "image/jpeg" }
        ".jpeg" { return "image/jpeg" }
        ".webp" { return "image/webp" }
        ".svg"  { return "image/svg+xml" }
        ".ico"  { return "image/x-icon" }
        default { return "application/octet-stream" }
    }
}

function Send-JsonResponse {
    param(
        $Response,
        [int]$StatusCode,
        $Data
    )
    $Response.StatusCode = $StatusCode
    $Response.ContentType = "application/json; charset=utf-8"
    $Response.Headers["Cache-Control"] = "no-store"
    $json = $Data | ConvertTo-Json -Depth 12
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
    $Response.ContentLength64 = $bytes.Length
    $Response.OutputStream.Write($bytes, 0, $bytes.Length)
    $Response.OutputStream.Close()
}

function Read-JsonBody {
    param($Request)
    $reader = New-Object System.IO.StreamReader($Request.InputStream, $Request.ContentEncoding)
    try {
        $text = $reader.ReadToEnd()
        if ([string]::IsNullOrWhiteSpace($text)) { return @{} }
        return ($text | ConvertFrom-Json)
    } finally {
        $reader.Dispose()
    }
}

function Get-Session {
    param($Request, $Db)
    $token = $Request.Headers["X-Auth-Token"]
    if ([string]::IsNullOrWhiteSpace($token)) { return $null }
    return ($Db.sessions | Where-Object { $_.token -eq $token } | Select-Object -First 1)
}

function Get-PublicSettings {
    param($Settings)
    return @{
        companyName = $Settings.companyName
        adminPhone = $Settings.adminPhone
        adminEmail = $Settings.adminEmail
        companyAddress = $Settings.companyAddress
        businessHours = $Settings.businessHours
    }
}

# Ensure DB exists on startup
$null = Read-Db

$Listener = New-Object System.Net.HttpListener
$Prefix = "http://localhost:$Port/"
$Listener.Prefixes.Add($Prefix)

try {
    $Listener.Start()
} catch {
    Write-Host "Could not bind $Prefix : $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

Write-Host "====================================================" -ForegroundColor Cyan
Write-Host " Sree Sai Tele Systems Server Running" -ForegroundColor Green
Write-Host " Open in browser: $Prefix" -ForegroundColor Yellow
Write-Host " Admin Email:     sreesaitelesystems@gmail.com"
Write-Host " Admin Phone:     9849264872"
Write-Host " Press Ctrl+C to stop the server."
Write-Host "====================================================" -ForegroundColor Cyan

if (-not $NoBrowser) {
    try {
        Start-Process $Prefix | Out-Null
    } catch {}
}

while ($Listener.IsListening) {
    $Context = $null
    try {
        $Context = $Listener.GetContext()
        $Request = $Context.Request
        $Response = $Context.Response
        $Method = $Request.HttpMethod.ToUpperInvariant()
        $Path = $Request.Url.AbsolutePath

        if ($Path -eq "/api/health" -and $Method -eq "GET") {
            Send-JsonResponse $Response 200 @{ ok = $true; mode = "server"; time = (Get-Date).ToString("o") }
            continue
        }

        if ($Path -eq "/api/products" -and $Method -eq "GET") {
            $db = Read-Db
            Send-JsonResponse $Response 200 @{ ok = $true; products = @($db.products) }
            continue
        }

        if ($Path -eq "/api/bootstrap" -and $Method -eq "GET") {
            $db = Read-Db
            $session = Get-Session $Request $db
            $currentUser = $null
            if ($session) {
                if ($session.role -eq "admin") {
                    $currentUser = @{
                        id = "admin"
                        role = "admin"
                        name = "Admin (Sree Sai Tele Systems)"
                        email = $db.settings.adminEmail
                        mobile = $db.settings.adminPhone
                    }
                } else {
                    $u = $db.users | Where-Object { $_.id -eq $session.userId } | Select-Object -First 1
                    if ($u) {
                        $currentUser = @{
                            id = $u.id
                            role = "user"
                            name = $u.name
                            mobile = $u.mobile
                            email = $u.email
                        }
                    }
                }
            }
            Send-JsonResponse $Response 200 @{
                ok = $true
                settings = (Get-PublicSettings $db.settings)
                products = @($db.products)
                user = $currentUser
            }
            continue
        }

        if ($Path -eq "/api/auth/register" -and $Method -eq "POST") {
            $body = Read-JsonBody $Request
            $name = ([string]$body.name).Trim()
            $mobile = (([string]$body.mobile) -replace '\s+', '').Trim()
            $email = ([string]$body.email).Trim().ToLowerInvariant()
            $password = [string]$body.password

            if ($name.Length -lt 2) {
                Send-JsonResponse $Response 400 @{ ok = $false; error = "Please enter your full name." }
                continue
            }
            if ($mobile -notmatch '^\+?\d{10,13}$') {
                Send-JsonResponse $Response 400 @{ ok = $false; error = "Please enter a valid 10-digit mobile number." }
                continue
            }
            if ($email -notmatch '^[^@\s]+@[^@\s]+\.[^@\s]+$') {
                Send-JsonResponse $Response 400 @{ ok = $false; error = "Please enter a valid email address." }
                continue
            }
            if ($password.Length -lt 4) {
                Send-JsonResponse $Response 400 @{ ok = $false; error = "Password must be at least 4 characters." }
                continue
            }

            $db = Read-Db
            $exists = $db.users | Where-Object { $_.email -eq $email -or $_.mobile -eq $mobile } | Select-Object -First 1
            if ($exists) {
                Send-JsonResponse $Response 409 @{ ok = $false; error = "An account with this email or mobile number already exists. Please log in." }
                continue
            }

            $userId = "USR-" + ([guid]::NewGuid().ToString("N").Substring(0, 8).ToUpperInvariant())
            $newUser = [PSCustomObject]@{
                id = $userId
                name = $name
                mobile = $mobile
                email = $email
                passwordHash = (Get-Sha256Hash $password)
                createdAt = (Get-Date).ToString("o")
            }
            $db.users = @($db.users) + @($newUser)

            $token = [guid]::NewGuid().ToString("N")
            $newSession = [PSCustomObject]@{
                token = $token
                role = "user"
                userId = $userId
                createdAt = (Get-Date).ToString("o")
            }
            $db.sessions = @($db.sessions) + @($newSession)
            Save-Db $db

            Send-JsonResponse $Response 201 @{
                ok = $true
                token = $token
                user = @{ id = $userId; role = "user"; name = $name; mobile = $mobile; email = $email }
            }
            continue
        }

        if ($Path -eq "/api/auth/login" -and $Method -eq "POST") {
            $body = Read-JsonBody $Request
            $identifier = ([string]$body.identifier).Trim().ToLowerInvariant()
            $password = [string]$body.password
            $passHash = Get-Sha256Hash $password

            $db = Read-Db
            $user = $db.users | Where-Object {
                ($_.email.ToLowerInvariant() -eq $identifier -or $_.mobile -eq $identifier) -and $_.passwordHash -eq $passHash
            } | Select-Object -First 1

            if (-not $user) {
                Send-JsonResponse $Response 401 @{ ok = $false; error = "Invalid email/mobile or password." }
                continue
            }

            $token = [guid]::NewGuid().ToString("N")
            $newSession = [PSCustomObject]@{
                token = $token
                role = "user"
                userId = $user.id
                createdAt = (Get-Date).ToString("o")
            }
            $db.sessions = @($db.sessions) + @($newSession)
            Save-Db $db

            Send-JsonResponse $Response 200 @{
                ok = $true
                token = $token
                user = @{ id = $user.id; role = "user"; name = $user.name; mobile = $user.mobile; email = $user.email }
            }
            continue
        }

        if ($Path -eq "/api/auth/admin-login" -and $Method -eq "POST") {
            $body = Read-JsonBody $Request
            $identifier = ([string]$body.identifier).Trim().ToLowerInvariant()
            $password = [string]$body.password
            $passHash = Get-Sha256Hash $password

            $db = Read-Db
            $validIdentifier = ($identifier -eq $db.settings.adminEmail.ToLowerInvariant() -or $identifier -eq $db.settings.adminPhone -or $identifier -eq "admin")
            if (-not $validIdentifier -or $passHash -ne $db.settings.adminPasswordHash) {
                Send-JsonResponse $Response 401 @{ ok = $false; error = "Invalid admin credentials." }
                continue
            }

            $token = [guid]::NewGuid().ToString("N")
            $newSession = [PSCustomObject]@{
                token = $token
                role = "admin"
                userId = "admin"
                createdAt = (Get-Date).ToString("o")
            }
            $db.sessions = @($db.sessions) + @($newSession)
            Save-Db $db

            Send-JsonResponse $Response 200 @{
                ok = $true
                token = $token
                user = @{
                    id = "admin"
                    role = "admin"
                    name = "Admin (Sree Sai Tele Systems)"
                    email = $db.settings.adminEmail
                    mobile = $db.settings.adminPhone
                }
            }
            continue
        }

        if ($Path -eq "/api/auth/logout" -and $Method -eq "POST") {
            $token = $Request.Headers["X-Auth-Token"]
            $db = Read-Db
            if ($token) {
                $db.sessions = @($db.sessions | Where-Object { $_.token -ne $token })
                Save-Db $db
            }
            Send-JsonResponse $Response 200 @{ ok = $true }
            continue
        }

        if ($Path -eq "/api/quotes" -and $Method -eq "GET") {
            $db = Read-Db
            $session = Get-Session $Request $db
            if (-not $session) {
                Send-JsonResponse $Response 401 @{ ok = $false; error = "Authentication required." }
                continue
            }
            if ($session.role -eq "admin") {
                $quotes = @($db.quotes | Sort-Object createdAt -Descending)
            } else {
                $quotes = @($db.quotes | Where-Object { $_.userId -eq $session.userId } | Sort-Object createdAt -Descending)
            }
            Send-JsonResponse $Response 200 @{ ok = $true; quotes = $quotes }
            continue
        }

        if ($Path -eq "/api/quotes" -and $Method -eq "POST") {
            $db = Read-Db
            $session = Get-Session $Request $db
            if (-not $session -or $session.role -ne "user") {
                Send-JsonResponse $Response 401 @{ ok = $false; error = "Please log in with a customer account to submit a quote request." }
                continue
            }
            $user = $db.users | Where-Object { $_.id -eq $session.userId } | Select-Object -First 1
            if (-not $user) {
                Send-JsonResponse $Response 401 @{ ok = $false; error = "Account not found. Please log in again." }
                continue
            }

            $body = Read-JsonBody $Request
            $items = @($body.items | Where-Object { $null -ne $_ })
            if ($items.Count -eq 0) {
                Send-JsonResponse $Response 400 @{ ok = $false; error = "Please select at least one item for your quote." }
                continue
            }

            $quoteNum = ($db.quotes.Count + 1).ToString().PadLeft(4, '0')
            $quoteId = "QT-" + (Get-Date).ToString("yyyy") + "-" + $quoteNum
            $now = (Get-Date).ToString("o")

            $quote = [PSCustomObject]@{
                id = $quoteId
                userId = $user.id
                customerName = $user.name
                customerMobile = $user.mobile
                customerEmail = $user.email
                items = $items
                siteType = if ($body.siteType) { [string]$body.siteType } else { "Residential / Apartment" }
                siteLocation = if ($body.siteLocation) { ([string]$body.siteLocation).Trim() } else { "" }
                preferredDate = if ($body.preferredDate) { [string]$body.preferredDate } else { "" }
                notes = if ($body.notes) { ([string]$body.notes).Trim() } else { "" }
                status = "New"
                estimatedAmount = ""
                adminNotes = ""
                createdAt = $now
                updatedAt = $now
            }

            $itemSummary = ($items | ForEach-Object { "$($_.quantity)x $($_.name)" }) -join ", "
            $emailBody = @"
New Quote Request Received - Sree Sai Tele Systems

Quote ID: $quoteId
Customer Name: $($user.name)
Mobile: $($user.mobile)
Email: $($user.email)
Site Type: $($quote.siteType)
Location: $($quote.siteLocation)
Items Requested: $itemSummary
Notes: $($quote.notes)
Submitted At: $now
"@
            $mailResult = Send-AdminEmail $db.settings "New Quote Request ($quoteId) from $($user.name)" $emailBody

            $notifId = "NTF-" + ([guid]::NewGuid().ToString("N").Substring(0, 8).ToUpperInvariant())
            $notification = [PSCustomObject]@{
                id = $notifId
                quoteId = $quoteId
                title = "New Quote Request from $($user.name)"
                message = "$itemSummary | Mobile: $($user.mobile) | Email: $($user.email)"
                customerName = $user.name
                customerMobile = $user.mobile
                customerEmail = $user.email
                channel = $mailResult.channel
                deliveryDetail = $mailResult.detail
                emailSent = $mailResult.sent
                read = $false
                createdAt = $now
            }

            $db.quotes = @($quote) + @($db.quotes)
            $db.notifications = @($notification) + @($db.notifications)
            Save-Db $db

            Send-JsonResponse $Response 201 @{
                ok = $true
                quote = $quote
                notification = $notification
            }
            continue
        }

        if ($Path -match '^/api/quotes/([^/]+)$' -and $Method -eq "PATCH") {
            $quoteId = $Matches[1]
            $db = Read-Db
            $session = Get-Session $Request $db
            if (-not $session -or $session.role -ne "admin") {
                Send-JsonResponse $Response 403 @{ ok = $false; error = "Admin authorization required." }
                continue
            }

            $body = Read-JsonBody $Request
            $found = $false
            foreach ($q in $db.quotes) {
                if ($q.id -eq $quoteId) {
                    if ($body.status) { $q.status = [string]$body.status }
                    if ($null -ne $body.estimatedAmount) { $q.estimatedAmount = [string]$body.estimatedAmount }
                    if ($null -ne $body.adminNotes) { $q.adminNotes = [string]$body.adminNotes }
                    $q.updatedAt = (Get-Date).ToString("o")
                    $found = $true
                    break
                }
            }
            if (-not $found) {
                Send-JsonResponse $Response 404 @{ ok = $false; error = "Quote not found." }
                continue
            }
            Save-Db $db
            $updated = $db.quotes | Where-Object { $_.id -eq $quoteId } | Select-Object -First 1
            Send-JsonResponse $Response 200 @{ ok = $true; quote = $updated }
            continue
        }

        if ($Path -eq "/api/admin/products" -and $Method -eq "POST") {
            $db = Read-Db
            $session = Get-Session $Request $db
            if (-not $session -or $session.role -ne "admin") {
                Send-JsonResponse $Response 403 @{ ok = $false; error = "Admin authorization required." }
                continue
            }
            $body = Read-JsonBody $Request
            $name = ([string]$body.name).Trim()
            $brand = ([string]$body.brand).Trim()
            $category = ([string]$body.category).Trim()
            if ($name.Length -lt 2 -or $brand.Length -lt 1) {
                Send-JsonResponse $Response 400 @{ ok = $false; error = "Product name and brand are required." }
                continue
            }
            $slug = (($name.ToLowerInvariant() -replace '[^a-z0-9]+', '-').Trim('-'))
            if ([string]::IsNullOrWhiteSpace($slug)) { $slug = "product" }
            $prodId = $slug + "-" + ([guid]::NewGuid().ToString("N").Substring(0, 4))
            $specs = @($body.specs | Where-Object { -not [string]::IsNullOrWhiteSpace([string]$_) } | ForEach-Object { ([string]$_).Trim() })
            $img = if ($body.image -and ([string]$body.image).Trim().Length -gt 0) { ([string]$body.image).Trim() } else { "images/real-hikvision-ip.png" }

            $newProd = [PSCustomObject]@{
                id = $prodId
                name = $name
                brand = $brand
                category = if ($category) { $category } else { "cameras" }
                categoryLabel = (Get-CategoryLabel $category)
                image = $img
                description = ([string]$body.description).Trim()
                specs = $specs
            }
            $db.products = @($db.products) + @($newProd)
            Save-Db $db
            Send-JsonResponse $Response 201 @{ ok = $true; product = $newProd; products = @($db.products) }
            continue
        }

        if ($Path -match '^/api/admin/products/([^/]+)$' -and $Method -eq "PATCH") {
            $prodId = $Matches[1]
            $db = Read-Db
            $session = Get-Session $Request $db
            if (-not $session -or $session.role -ne "admin") {
                Send-JsonResponse $Response 403 @{ ok = $false; error = "Admin authorization required." }
                continue
            }
            $body = Read-JsonBody $Request
            $found = $false
            foreach ($p in $db.products) {
                if ($p.id -eq $prodId) {
                    if ($body.name) { $p.name = ([string]$body.name).Trim() }
                    if ($body.brand) { $p.brand = ([string]$body.brand).Trim() }
                    if ($body.category) {
                        $p.category = ([string]$body.category).Trim()
                        $p.categoryLabel = Get-CategoryLabel $p.category
                    }
                    if ($null -ne $body.description) { $p.description = ([string]$body.description).Trim() }
                    if ($null -ne $body.image -and ([string]$body.image).Trim().Length -gt 0) { $p.image = ([string]$body.image).Trim() }
                    if ($null -ne $body.specs) {
                        $p.specs = @($body.specs | Where-Object { -not [string]::IsNullOrWhiteSpace([string]$_) } | ForEach-Object { ([string]$_).Trim() })
                    }
                    $found = $true
                    break
                }
            }
            if (-not $found) {
                Send-JsonResponse $Response 404 @{ ok = $false; error = "Product not found." }
                continue
            }
            Save-Db $db
            Send-JsonResponse $Response 200 @{ ok = $true; products = @($db.products) }
            continue
        }

        if ($Path -match '^/api/admin/products/([^/]+)$' -and $Method -eq "DELETE") {
            $prodId = $Matches[1]
            $db = Read-Db
            $session = Get-Session $Request $db
            if (-not $session -or $session.role -ne "admin") {
                Send-JsonResponse $Response 403 @{ ok = $false; error = "Admin authorization required." }
                continue
            }
            $db.products = @($db.products | Where-Object { $_.id -ne $prodId })
            Save-Db $db
            Send-JsonResponse $Response 200 @{ ok = $true; products = @($db.products) }
            continue
        }

        if ($Path -eq "/api/admin/overview" -and $Method -eq "GET") {
            $db = Read-Db
            $session = Get-Session $Request $db
            if (-not $session -or $session.role -ne "admin") {
                Send-JsonResponse $Response 403 @{ ok = $false; error = "Admin authorization required." }
                continue
            }
            $safeUsers = @($db.users | ForEach-Object {
                @{
                    id = $_.id
                    name = $_.name
                    mobile = $_.mobile
                    email = $_.email
                    createdAt = $_.createdAt
                }
            })
            $safeSettings = @{
                companyName = $db.settings.companyName
                adminPhone = $db.settings.adminPhone
                adminEmail = $db.settings.adminEmail
                companyAddress = $db.settings.companyAddress
                businessHours = $db.settings.businessHours
                smtpEnabled = $db.settings.smtpEnabled
                smtpHost = $db.settings.smtpHost
                smtpPort = $db.settings.smtpPort
                smtpUser = $db.settings.smtpUser
                hasSmtpPass = -not [string]::IsNullOrWhiteSpace($db.settings.smtpPass)
            }
            Send-JsonResponse $Response 200 @{
                ok = $true
                quotes = @($db.quotes)
                notifications = @($db.notifications)
                users = $safeUsers
                products = @($db.products)
                settings = $safeSettings
            }
            continue
        }

        if ($Path -eq "/api/admin/notifications/read" -and $Method -eq "POST") {
            $db = Read-Db
            $session = Get-Session $Request $db
            if (-not $session -or $session.role -ne "admin") {
                Send-JsonResponse $Response 403 @{ ok = $false; error = "Admin authorization required." }
                continue
            }
            $body = Read-JsonBody $Request
            $targetId = if ($body.id) { [string]$body.id } else { "" }
            foreach ($n in $db.notifications) {
                if ([string]::IsNullOrWhiteSpace($targetId) -or $n.id -eq $targetId) {
                    $n.read = $true
                }
            }
            Save-Db $db
            Send-JsonResponse $Response 200 @{ ok = $true }
            continue
        }

        if ($Path -eq "/api/admin/settings" -and $Method -eq "POST") {
            $db = Read-Db
            $session = Get-Session $Request $db
            if (-not $session -or $session.role -ne "admin") {
                Send-JsonResponse $Response 403 @{ ok = $false; error = "Admin authorization required." }
                continue
            }
            $body = Read-JsonBody $Request
            if ($null -ne $body.companyAddress) { $db.settings.companyAddress = [string]$body.companyAddress }
            if ($null -ne $body.businessHours) { $db.settings.businessHours = [string]$body.businessHours }
            if ($null -ne $body.smtpEnabled) { $db.settings.smtpEnabled = [bool]$body.smtpEnabled }
            if ($body.smtpHost) { $db.settings.smtpHost = [string]$body.smtpHost }
            if ($body.smtpPort) { $db.settings.smtpPort = [int]$body.smtpPort }
            if ($body.smtpUser) { $db.settings.smtpUser = [string]$body.smtpUser }
            if ($body.smtpPass -and ([string]$body.smtpPass).Trim().Length -gt 0) {
                $db.settings.smtpPass = ([string]$body.smtpPass).Trim()
            }
            if ($body.newAdminPassword -and ([string]$body.newAdminPassword).Length -ge 4) {
                $db.settings.adminPasswordHash = Get-Sha256Hash ([string]$body.newAdminPassword)
            }
            Save-Db $db
            Send-JsonResponse $Response 200 @{ ok = $true }
            continue
        }

        if ($Path -eq "/api/admin/test-email" -and $Method -eq "POST") {
            $db = Read-Db
            $session = Get-Session $Request $db
            if (-not $session -or $session.role -ne "admin") {
                Send-JsonResponse $Response 403 @{ ok = $false; error = "Admin authorization required." }
                continue
            }
            $res = Send-AdminEmail $db.settings "Test Notification - Sree Sai Tele Systems" "This is a test notification from your Sree Sai Tele Systems website."
            Send-JsonResponse $Response 200 @{ ok = $res.sent; detail = $res.detail }
            continue
        }

        # Static file serving
        $relPath = if ($Path -eq "/") { "index.html" } else { $Path.TrimStart('/') -replace '/', '\' }
        $fullPath = [System.IO.Path]::GetFullPath((Join-Path $RootDir $relPath))

        if (-not $fullPath.StartsWith($RootDir, [System.StringComparison]::OrdinalIgnoreCase) -or $relPath.StartsWith("data", [System.StringComparison]::OrdinalIgnoreCase)) {
            $Response.StatusCode = 403
            $Response.OutputStream.Close()
            continue
        }

        if (Test-Path $fullPath -PathType Leaf) {
            $bytes = [System.IO.File]::ReadAllBytes($fullPath)
            $Response.StatusCode = 200
            $Response.ContentType = Get-MimeType $fullPath
            $Response.ContentLength64 = $bytes.Length
            $Response.OutputStream.Write($bytes, 0, $bytes.Length)
            $Response.OutputStream.Close()
        } else {
            $Response.StatusCode = 404
            $msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
            $Response.OutputStream.Write($msg, 0, $msg.Length)
            $Response.OutputStream.Close()
        }
    } catch {
        if ($Context -and $Context.Response) {
            try {
                Send-JsonResponse $Context.Response 500 @{ ok = $false; error = $_.Exception.Message }
            } catch {}
        }
    }
}
