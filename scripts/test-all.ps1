param([string]$Base='http://127.0.0.1:8080/api/v1',[string]$AdminEmail)
$ErrorActionPreference='Stop'
function Post($path,$body,$headers=@{}) { $params=@{Method='Post';Uri="$Base$path";Headers=$headers}; if($null -ne $body){$params.ContentType='application/json';$params.Body=($body|ConvertTo-Json)}; Invoke-RestMethod @params }
function Headers($session){@{Authorization="Bearer $($session.accessToken)"}}
function Assert($ok,$name){if(-not $ok){throw "Failed: $name"};Write-Host "PASS: $name"}
$tag=[DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
$pw='PilotTest@2026!'
$null=Invoke-RestMethod "$Base/health"
$b=Headers (Post '/auth/register/brand' @{email="brand.$tag@example.com";password=$pw;displayName='Pilot brand';companyName='Pilot'})
$cr=Headers (Post '/auth/register/creator' @{email="creator.$tag@example.com";password=$pw;displayName='Pilot creator'})
$c=Post '/campaigns' @{title='Pilot test';brief='Pilot workflow';currency='INR';budgetMinor=10000;rewardMinor=10000} $b
$id=$c.id
$d=Post "/campaigns/$id/deliverables" @{platform='Instagram';contentType='Reel';quantity=1;dueDate=(Get-Date).AddDays(30).ToString('yyyy-MM-dd')} $b
Assert ((Post "/campaigns/$id/submit" $null $b).status -eq 'AWAITING_FUNDING') 'Campaign submitted'
$blocked=$false
try{$null=Post "/campaigns/$id/publish" $null $b}catch{if($_.Exception.Response -and [int]$_.Exception.Response.StatusCode -eq 409){$blocked=$true}else{throw}}
Assert $blocked 'Unfunded publication blocked'
if(-not $AdminEmail){Write-Host 'Admin workflow skipped; supply -AdminEmail on an isolated test database.';return}
$secret=Read-Host 'Admin password' -AsSecureString
$plain=[System.Net.NetworkCredential]::new('', $secret).Password
$a=Headers (Post '/auth/login' @{email=$AdminEmail;password=$plain})
$plain=$null
Assert ((Post "/admin/campaigns/$id/funding" @{amountMinor=10000;reference="TEST-FUND-$tag"} $a).status -eq 'FUNDED') 'Manual funding recorded'
Assert ((Post "/campaigns/$id/publish" $null $b).status -eq 'PUBLISHED') 'Campaign published'
$p=(Post "/campaigns/$id/applications" $null $cr).id
$null=Post "/campaigns/$id/participations/$p/approve" $null $b
Assert ((Post "/campaigns/$id/participations/$p/accept" $null $cr).status -eq 'ACCEPTED') 'Agreement accepted'
$i=(Post "/participations/$p/content" @{deliverableId=$d.id;slot=1;url='https://example.com/draft'} $cr).id
$null=Post "/participations/$p/content/$i/review" @{approve=$true;note='Test'} $b
$null=Post "/participations/$p/content/$i/publish" @{url='https://example.com/post'} $cr
$null=Post "/participations/$p/content/$i/performance" @{views=100;clicks=10;conversions=1;evidence='Synthetic test evidence'} $cr
Assert ((Post "/admin/participations/$p/content/$i/verify" $null $a).status -eq 'VERIFIED') 'Performance verified'
Assert ((Post "/admin/participations/$p/earnings" $null $a).status -eq 'EARNED') 'Earnings recorded'
Assert ((Post "/admin/participations/$p/payout" @{reference="TEST-PAYOUT-$tag"} $a).status -eq 'PAID') 'Manual payout recorded'
Assert ((Post "/admin/campaigns/$id/complete" $null $a).status -eq 'COMPLETED') 'Campaign completed'
Write-Host 'Pilot smoke workflow passed (synthetic records only).'
