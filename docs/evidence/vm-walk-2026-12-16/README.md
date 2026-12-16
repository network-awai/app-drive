# VM walk-through, 2026-12-16 (UTC)

Awai OS (Android 17 Cuttlefish, aosp_cf_x86_64_only_phone) on gad, 1920×1080. The debug APK was installed in a throwaway user with synthetic sample data only; afterwards the VM was switched back to user 0, the user was removed and the APKs were deleted. Driven by `test/vm/walk.mts` with `test/vm/hozon.walk.json` (real `adb shell input tap` taps; WebView DevTools only to find positions and type text). `walk.log` lists every step.

- `01-home-empty.png`
- `02-devices-sample.png`
- `03-home-recent.png`
- `04-home-search.png`
- `05-my-drive.png`
- `06-folder-documents.png`
- `07-file-detail.png`
- `08-share-who.png`
- `09-share-consent.png`
- `10-share-done.png`
- `11-file-comment.png`
- `12-shared-with-me.png`
- `13-starred.png`
- `14-trash.png`
- `15-vault-sync-screen.png`
- `16-back-to-drive.png`
- `17-cross-app-shashin.png`
