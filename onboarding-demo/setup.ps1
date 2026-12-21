$ErrorActionPreference = 'Stop'
Push-Location -LiteralPath $PSScriptRoot
try {
function Get-VerifiedAsset($Url, $File, $Digest) {
    if ((Test-Path -LiteralPath $File) -and (Get-FileHash -LiteralPath $File).Hash -eq $Digest) { return }
    $temp = "$File.part"
    curl.exe --fail --location --silent --show-error --retry 3 --continue-at - $Url --output $temp
    if ($LASTEXITCODE -ne 0 -or (Get-FileHash -LiteralPath $temp).Hash -ne $Digest) {
        throw "Could not verify $File. Check your connection and retry."
    }
    Move-Item -LiteralPath $temp -Destination $File -Force
}
Write-Host 'Checking Qwen2.5-1.5B-Instruct (1.12 GB)...'
Get-VerifiedAsset 'https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF/resolve/main/qwen2.5-1.5b-instruct-q4_k_m.gguf' 'model.gguf' '6a1a2eb6d15622bf3c96857206351ba97e1af16c30d7a74ee38970e434e9407e'
Get-VerifiedAsset 'https://github.com/ggml-org/llama.cpp/releases/download/b13435/llama-b13435-bin-win-cpu-x64.zip' 'runtime.zip' '370cb8d2d0c1735a5fb83eec6d4a6916f39566b9fbb864baee9f0d409b47189c'
if (!(Test-Path -LiteralPath 'runtime\llama-server.exe')) {
    Expand-Archive -LiteralPath 'runtime.zip' -DestinationPath 'runtime' -Force
}
} finally {
    Pop-Location
}

