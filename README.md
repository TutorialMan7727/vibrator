# Custom Vibration

A React Native app with a custom Android native module that gives full control over device vibration — including **intensity**, **duration**, and **infinite looping**.

---

## Features

- Adjustable **intensity** (1–255)
- Custom **duration** (milliseconds)
- **Infinite vibration mode**
- Native Android implementation (Kotlin)
- Simple React Native UI with sliders

---

## 📦 Setup

### 1. Install dependencies

```bash
pnpm install
```

---

## Limitations

- Max intensity (`255`) is **hardware-limited**
- Some Android devices:
  - Ignore amplitude control
  - Cap vibration strength

- Infinite vibration is implemented via **looped waveform**
- Long vibrations may be throttled by the OS

---

## Development

Run the app:

```bash
pnpm android
```

---

## Notes

- For stronger _perceived_ vibration, use **pulse patterns** instead of constant vibration
- iOS is **not supported** (no public API for custom vibration intensity)
- Yes, I used ai to help

---

## License

MIT
