bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.Yes)
    // 1. Turn on BLE UART service
    bluetooth.startUartService()
})
bluetooth.onBluetoothDisconnected(function () {
    basic.showIcon(IconNames.No)
})
let msg = ""
let hum = 0
let temp = 0
let counter = 0
basic.showIcon(IconNames.No)
basic.forever(function () {
    basic.pause(5000)
    // 2. Ask DHT11 on P0 for new data
    dht11_dht22.queryData(
    DHTtype.DHT22,
    DigitalPin.P0,
    true,
    true,
    true
    )
    // 3. Read temperature and humidity
    temp = dht11_dht22.readData(dataType.temperature)
    hum = dht11_dht22.readData(dataType.humidity)
    if ((0 as any) != (-999 as any) && temp != -999) {
    	
    } else {
        let prev_hum = 0
        let prev_temp = 0
        // 4. Build message like "23,45\n"
        msg = "" + Math.round(prev_temp) + Math.round(prev_hum)
    }
    // 5. Send message over BLE UART
    bluetooth.uartWriteString(msg)
    basic.showString(msg)
    basic.pause(2000)
})
