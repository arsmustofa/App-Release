<div align="center">

<img src="app/src/main/res/drawable-nodpi/ic_fg.png" width="180" alt="MHW Line-4">

# MHW LINE-4 Integrated Apps

An Android app for MHW Line-4 packing reports: enter the numbers, get them calculated, copy the report.

![Android](https://img.shields.io/badge/Android-12+-3DDC84?logo=android&logoColor=white)
![Kotlin](https://img.shields.io/badge/Kotlin-Jetpack_Compose-7F52FF?logo=kotlin&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth_&_Firestore-FFCA28?logo=firebase&logoColor=black)

👇 <b>Tap to switch language</b>

[![ID](https://img.shields.io/badge/🇮🇩_Bahasa_Indonesia-select-555?style=for-the-badge)](README.md) [![EN](https://img.shields.io/badge/🇬🇧_English-ACTIVE-0E9AA7?style=for-the-badge)](README.en.md)

</div>

---

## ✨ Features

| Feature | Description |
|---|---|
| **📝 Automatic reports** | Calculates packing output, reject percentages and VP samples |
| **🕘 History** | Reports are saved automatically and removed after 30 days |
| **👥 Users** | Member cards in grid or list view |
| **✉️ Messages** | Private chat between a user and the admin |
| **🛡️ Admin panel** | Manage users, products, leader numbers and social links |
| **🤖 Telegram bot** | New sign-up alerts with approve or reject |
| **🌙 Theme** | Light and dark mode |
| **🌐 Language** | Indonesian and English (the report form stays Indonesian) |

## 🔄 How to Use

1. Register with name, WhatsApp number, email and password.
2. Wait for admin approval.
3. Pick the machine and product, then enter output, rejects and batch.
4. Tap **Generate Laporan**, then **Copy**.

## 🔐 Accounts & Security

- New accounts need admin approval.
- Automatic logout after 30 minutes of inactivity.
- One account works on one phone (admins excluded). The admin can reset it.
- Google sign-in is not active yet.

## 🛠️ Tech Stack

```mermaid
flowchart LR
  A["Android App"] --> B[("Firebase")]
  A --> C["Apps Script"]
  C <--> B
  C <--> D["Telegram Bot"]
```

Kotlin · Jetpack Compose · Firebase · Google Apps Script · GitHub Actions

## 🚀 Build the APK

1. Commit to the repository.
2. Open the **Actions** tab and wait for **Build APK** to turn green.
3. Download the **MHW-Line4-apk** artifact, unzip it and install (Android 12 or later).

<details>
<summary><b>⚙️ Server Setup</b></summary>

1. Create a Firebase project and enable Email/Password and Firestore.
2. Put `google-services.json` in the `app/` folder.
3. Publish `firestore.rules` under Firestore → Rules.
4. Paste `Code.gs` into Apps Script, set the Script Properties (`BOT_TOKEN`, `ADMIN_ID`, `SA_JSON`, `WEB_URL`), deploy as a web app, then run `pasang`.

</details>

> [!WARNING]
> Keep this repository **Private**. It contains the APK signing key (`app/mhw.p12`). Never upload the bot token or the service account file.

## 📁 Structure

```
app/                  # App UI and logic
server/firestore.rules  # Database access rules
server/Code.gs          # Telegram bot script
.github/workflows/      # Automated build
```

## 👨‍💻 Developer

<div align="center">

Made by **Aris Mustofa** · Jombang, Indonesia

</div>
