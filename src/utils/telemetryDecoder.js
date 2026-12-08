
// src/utils/telemetryDecoder.js

export function decodeTelemetry(rawData) {
    // Support JSON from mock-esp32.js
    if (typeof rawData === 'string') {
        return JSON.parse(rawData);
    }

    // Support binary data from the real ESP32
    if (!(rawData instanceof ArrayBuffer)) {
        return null;
    }

    const view = new DataView(rawData);

    // Status packets must be exactly 27 bytes
    if (view.byteLength !== 27) {
        return null;
    }

    // Check message type and protocol version
    const type = view.getUint8(0);
    const version = view.getUint8(1);

    if (type !== 1 || version !== 1) {
        return null;
    }

    return {
        tilt: view.getInt16(8, true) / 100,
        battery: view.getUint16(23, true) / 1000,
        charging: view.getUint8(25) !== 0
    };
}
