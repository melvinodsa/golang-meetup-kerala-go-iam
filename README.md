# My Invention - Full Stack Application

A full-stack application for managing inventions, built with Go (Fiber) backend and React (Vite + TypeScript) frontend.

## 🏗️ Project Structure

```
my-invention/
├── server/          # Go backend with Fiber framework
│   ├── main.go
│   ├── go.mod
│   ├── config/
│   ├── db/
│   ├── routes/
│   ├── services/
│   └── schema/      # Bruno API collection
└── ui/              # React frontend with TypeScript
    ├── src/
    ├── package.json
    └── vite.config.ts
```

## 🚀 Getting Started

### Prerequisites

- **Go** (version 1.19 or higher)
- **Node.js** (version 18 or higher)
- **pnpm** (recommended) or npm
- **MongoDB** (for data storage)
- **go-iam**

## 📋 Installation & Setup

### Step 1: Install Go

#### macOS (using Homebrew)

```bash
brew install go
```

#### Linux/Ubuntu

```bash
wget https://go.dev/dl/go1.21.0.linux-amd64.tar.gz
sudo tar -C /usr/local -xzf go1.21.0.linux-amd64.tar.gz
export PATH=$PATH:/usr/local/go/bin
```

#### Windows

Download and install from [https://golang.org/dl/](https://golang.org/dl/)

#### Verify Installation

```bash
go version
```

### Step 2: Setup Backend (Go Server)

1. **Navigate to server directory**:

   ```bash
   cd server
   ```

2. **Install dependencies**:

   ```bash
   go mod download
   ```

3. **Configure environment** (if needed):

   - Update MongoDB connection string in config files
   - Set any required environment variables

4. **Run the server**:
   ```bash
   go run main.go
   ```

The Go server will start on `http://localhost:8080`

### Step 3: Setup Frontend (React UI)

1. **Navigate to UI directory**:

   ```bash
   cd ui
   ```

2. **Install dependencies**:

   ```bash
   # Using pnpm (recommended)
   pnpm install

   # Or using npm
   npm install
   ```

3. **Start development server**:

   ```bash
   # Using pnpm
   pnpm dev

   # Or using npm
   npm run dev
   ```

The React frontend will start on `http://localhost:5174`.

## 🔧 Development Workflow

### Branch Structure

- **`main`** - Production-ready code
- **`step-1`** - Initial setup and basic structure
- **`step-2`** - Enhanced features and UI improvements

### Working with Branches

```bash
# Start with main
git checkout main

# Switch to step-1 branch
git checkout step-1

# Switch to step-2 branch
git checkout step-2
```

## 🧪 Testing the Application

1. **Start the backend server**:

   ```bash
   cd server
   go run main.go
   ```

2. **Start the frontend** (in a new terminal):

   ```bash
   cd ui
   pnpm dev
   ```

3. **Open your browser** and navigate to `http://localhost:5173`

4. **Test the features**:
   - Click "New Invention" to create an invention
   - Fill out the form and submit
   - View the created invention in the list
   - Click "View Details" to see full information

## 📝 API Testing with Bruno

The project includes Bruno API collection files in `server/schema/Inventions Demo/`:

- `Create Invention.bru` - POST request to create inventions
- `Get Invention.bru` - GET request to fetch specific invention
- `List Inventions.bru` - GET request to list all inventions

### Using Bruno

1. Install Bruno from [https://www.usebruno.com/](https://www.usebruno.com/)
2. Open the collection from `server/schema/Inventions Demo/`
3. Update the `Local.bru` environment if needed
4. Test the API endpoints

## 🏗️ Tech Stack

### Backend

- **Go** with Fiber framework
- **MongoDB** for data storage
- **RESTful API** design

### Frontend

- **React 19** with TypeScript
- **Vite** for fast development
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
