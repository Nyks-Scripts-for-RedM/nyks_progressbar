local isProgressActive = false


function Progress(text, duration, callback)
    if isProgressActive then
        return
    end

    isProgressActive = true

    -- NUI'ye progress başlat mesajı gönder
    SendNUIMessage({
        action = 'startProgress',
        text = text,
        duration = duration
    })

    -- Player kontrollerini devre dışı bırak
    CreateThread(function()
        while isProgressActive do
            DisableAllControlActions(0)
            Wait(0)
        end
    end)

    -- Süre bitimini bekle
    SetTimeout(duration, function()
        isProgressActive = false
        
        -- NUI'yi kapat
        SendNUIMessage({
            action = 'stopProgress'
        })

        -- Callback varsa çağır
        if callback and type(callback) == 'function' then
            callback()
        end
    end)
end

-- Export
exports('Progress', Progress)



