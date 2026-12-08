# ⚡ Accelerator

**A simple, lightweight, self-hosted Wisp proxy.**

Accelerator is a minimal proxy project built around the [Wisp Protocol](https://github.com/MercuryWorkshop/wisp-protocol). Its goal is to provide a straightforward way to connect to a Wisp server without the unnecessary complexity of larger proxy projects.

Simple. Lightweight. Self-hostable.

---

## ✨ Features

- **Wisp Support** – Uses the Wisp protocol for proxy connections.
- **Lightweight** – Focused on essential proxy functionality.
- **Self-Hosted** – Run your own instance.
- **Simple Configuration** – Minimal setup and configuration.
- **Open Source** – Free to modify and improve.

---

## 🚀 Getting Started

### Requirements

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/Accelerator.git
```

Navigate into the project:

```bash
cd Accelerator
```

Install dependencies:

```bash
npm install
```

Start the project:

```bash
npm start
```

If your project uses a different start script, adjust the command accordingly.

---

## ⚙️ Configuration

Accelerator uses a Wisp server endpoint to establish proxy connections.

Example Wisp endpoint:

```text
wss://your-wisp-server.com/
```

Replace the example endpoint with your own Wisp server address.

The Wisp server must be running and accessible for proxy connections to work.

---

## 🔌 How It Works

Accelerator uses the Wisp protocol to establish communication between the client and a Wisp server.

The general connection flow:

```text
User
  |
  v
Accelerator
  |
  v
Wisp Transport
  |
  v
Wisp Server
  |
  v
Destination
```

Wisp provides the transport layer for proxy connections. A compatible browser proxy runtime is needed to translate web browsing requests into Wisp connections.

---

## 🛠️ Development

Want to modify Accelerator?

1. Clone the repository.
2. Install the dependencies.
3. Configure your Wisp endpoint.
4. Start the development environment.
5. Make your changes.

Contributions and improvements are welcome!

---

## 📚 Resources

- [Wisp Protocol](https://github.com/MercuryWorkshop/wisp-protocol)
- [Epoxy Transport](https://github.com/MercuryWorkshop/Epoxy-Transport)
- [Scramjet](https://github.com/MercuryWorkshop/Scramjet)

---

## 📄 License

See [LICENSE](LICENSE) for licensing information.

---

**Accelerator** — Proxying, simplified. ⚡
