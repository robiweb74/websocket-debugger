# WebSocket Debugger

A real-time WebSocket debugging application with a Next.js frontend and Rust backend. Monitor system metrics streaming through WebSocket connections with a beautiful, modern UI.

## Quick Start

```powershell
# Install dependencies
npm install
cd frontend && npm install && cd ..

# Run the app (both frontend and backend)
npm run dev
```

Then open `http://localhost:3000` in your browser and click "Connect"!

**Note:** On Windows, you'll need Visual Studio Build Tools. See [Prerequisites](#prerequisites) below.

## Screenshots

![WebSocket Debugger Interface]()
*Modern dark mode UI with real-time metrics streaming*

## Features

- **Real-time WebSocket Communication** - Live streaming of system metrics
- **Modern UI** - Built with Next.js 13+ App Router and shadcn/ui components
- **Dark Mode** - Automatic theme switching with next-themes
- **Auto-reconnect** - Configurable automatic reconnection with exponential backoff
- **Message History** - Keep track of the last 100 messages
- **Persistent Settings** - Connection settings saved to localStorage
- **Responsive Design** - Works on desktop and mobile devices
- **Rust Backend** - High-performance WebSocket server with axum
- **Concurrent Clients** - Support for multiple simultaneous connections

## Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **shadcn/ui** - Beautiful, accessible components
- **Tailwind CSS** - Utility-first styling
- **Radix UI** - Headless UI primitives
- **Lucide React** - Icon library

### Backend
- **Rust** - Systems programming language
- **axum** - Web framework with WebSocket support
- **tokio** - Async runtime
- **serde** - Serialization/deserialization
- **tower-http** - CORS middleware

## Project Structure

```
websocket-debugger/
├── frontend/          # Next.js frontend application
│   ├── src/
│   │   ├── app/       # Next.js App Router pages
│   │   ├── components/
│   │   │   ├── ui/    # shadcn/ui components
│   │   │   └── websocket/ # Custom WebSocket components
│   │   ├── hooks/     # Custom React hooks
│   │   ├── lib/       # Utility functions
│   │   └── types/     # TypeScript types
│   └── package.json
│
├── backend/           # Rust WebSocket server
│   ├── src/
│   │   ├── main.rs    # Server entry point
│   │   ├── websocket.rs # WebSocket handler
│   │   ├── metrics.rs   # Metrics generation
│   │   └── message.rs   # Message types
│   └── Cargo.toml
│
└── package.json       # Root package.json with scripts
```

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **Rust** (latest stable version)
- **Cargo** (comes with Rust)
- **Visual Studio Build Tools** (Windows only - required for Rust compilation)

#### Installing Prerequisites on Windows 11

**Install Visual Studio Build Tools:**
```powershell
winget install Microsoft.VisualStudio.2022.BuildTools --interactive
```

After installation, open the Visual Studio Installer and select:
- **"Desktop development with C++"** workload

**Install Rust:**
```powershell
winget install Rustlang.Rust.MSVC
```

**Restart your terminal** after installing these tools.

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd D:\development\test
   ```

2. **Install root dependencies:**
   ```bash
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Build backend (optional, will be done automatically on first run):**
   ```bash
   cd backend
   cargo build
   cd ..
   ```

### Running the Application

#### Run Both Services Simultaneously (Recommended)

**Option 1: Using npm script**
```bash
npm run dev
```

**Option 2: Using Windows batch file (Windows only)**
```powershell
.\run-dev.bat
```

This will start:
- **Backend** WebSocket server on `ws://localhost:8080/ws`
- **Frontend** Next.js app on `http://localhost:3000` (or next available port)

#### Run Services Separately

**Backend only:**
```bash
npm run dev:backend
# OR
cd backend
cargo run
```

**Frontend only:**
```bash
npm run dev:frontend
# OR
cd frontend
npm run dev
```

#### Stopping the Application

To stop both services, press `Ctrl+C` in the terminal where they're running.

If processes don't stop cleanly on Windows:
```powershell
# Stop backend
taskkill /F /IM websocket-backend.exe

# Stop frontend
taskkill /F /IM node.exe
```

## Usage

1. **Open your browser** and navigate to `http://localhost:3000`

2. **Configure connection settings:**
   - Default URL is `ws://localhost:8080/ws`
   - Toggle auto-reconnect on/off as needed

3. **Click "Connect"** to establish WebSocket connection

4. **Monitor real-time metrics:**
   - CPU usage (simulated, 10-95%)
   - Memory usage (simulated)
   - Server uptime
   - Message count and timestamps

5. **View message history** in the scrollable messages panel

## WebSocket Message Format

The backend sends JSON messages in the following format:

```json
{
  "type": "metrics",
  "timestamp": 1702491234567,
  "data": {
    "cpu_usage": 45.23,
    "memory_used": 2048.5,
    "memory_total": 8192.0,
    "memory_percent": 25.0,
    "uptime": 120
  },
  "message_id": "550e8400-e29b-41d4-a716-446655440000"
}
```

Messages are sent every **1.5 seconds** to all connected clients.

## Features in Detail

### Connection Settings
- **WebSocket URL**: Configurable server address
- **Auto-reconnect**: Automatically reconnect on disconnect with exponential backoff (1s → 2s → 4s → 8s → max 30s)
- **Connection status**: Visual indicators for connected, connecting, disconnected, and error states

### Status Bar
- **Live status indicator** with animations
- **Message counter** showing total messages received
- **Visual feedback** with color-coded badges

### Message Display
- **Scrollable history** of last 100 messages
- **Auto-scroll** to latest message
- **Detailed metrics** including CPU, memory, uptime
- **Message ID** for tracking individual messages
- **Timestamp** for each message

## Development

### Frontend Development

```bash
cd frontend
npm run dev    # Start dev server
npm run build  # Build for production
npm run lint   # Run ESLint
```

### Backend Development

```bash
cd backend
cargo run      # Run in development mode
cargo build    # Build debug version
cargo build --release  # Build optimized version
cargo test     # Run tests
```

## Building for Production

### Frontend
```bash
cd frontend
npm run build
npm run start
```

### Backend
```bash
cd backend
cargo build --release
./target/release/websocket-backend
```

## Troubleshooting

### Windows: Rust Linker Error

If you encounter a linker error on Windows:
```
link: extra operand 'D:\\development\\test\\backend\\target\\...'
```

**Solution:** Install Visual Studio Build Tools with the "Desktop development with C++" workload:
```powershell
winget install Microsoft.VisualStudio.2022.BuildTools --interactive
```

See `TROUBLESHOOTING.md` for more detailed solutions.

### Port Already in Use

If port 8080 or 3000 is already in use:

**Backend:** Edit `backend/src/main.rs` and change:
```rust
let listener = tokio::net::TcpListener::bind("0.0.0.0:8080")
```

**Frontend:** Next.js will automatically use the next available port, or you can specify:
```bash
PORT=3001 npm run dev
```

### Connection Refused

Make sure the backend server is running before trying to connect from the frontend.

### CORS Issues

CORS is configured to allow all origins. If you need to restrict it, edit `backend/src/main.rs`:
```rust
let cors = CorsLayer::new()
    .allow_origin("http://localhost:3000".parse::<HeaderValue>().unwrap())
    .allow_methods(Any)
    .allow_headers(Any);
```

## License

MIT

## Credits

Built with:
- [Next.js](https://nextjs.org/)
- [Rust](https://www.rust-lang.org/)
- [axum](https://github.com/tokio-rs/axum)
- [shadcn/ui](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)
