# @brittek/bkos

> Brittek Operating System integration for Vue.js

## Overview

BKOS brings Vue.js reactivity and component model to native operating system development. Build desktop applications with direct system access, native performance, and Vue's familiar API.

## Features

- 🚀 **Native Performance**: Direct system calls without browser overhead
- 🔄 **Reactive System APIs**: File system, processes, and resources with Vue reactivity
- 🎨 **Native Components**: OS-native UI components as Vue components
- 🔌 **Plugin Ecosystem**: Extend with system-level plugins
- 🛠️ **Developer Tools**: Comprehensive debugging and profiling tools
- 🔒 **Security First**: Built-in sandboxing and permission system

## Installation

```bash
npm install @brittek/bkos
# or
pnpm add @brittek/bkos
# or
yarn add @brittek/bkos
```

## Quick Start

```javascript
import { createApp } from 'vue'
import { createBKOS } from '@brittek/bkos'
import App from './App.vue'

const app = createApp(App)
const bkos = createBKOS({
  permissions: ['filesystem', 'process', 'network']
})

app.use(bkos)
app.mount()
```

```vue
<template>
  <BKWindow title="My App" :width="800" :height="600">
    <div>
      <h1>Files: {{ files.length }}</h1>
      <BKFileExplorer 
        v-model:path="currentPath"
        @file-select="handleFileSelect" />
    </div>
  </BKWindow>
</template>

<script setup>
import { ref } from 'vue'
import { useFileSystem } from '@brittek/bkos'

const currentPath = ref('/home/user')
const fs = useFileSystem()
const files = fs.watch(currentPath)

const handleFileSelect = (file) => {
  console.log('Selected:', file.path)
}
</script>
```

## Core APIs

### Composables

- `useProcess()` - Process lifecycle management
- `useFileSystem()` - Reactive file system operations
- `useWindow()` - Native window control
- `useSystemResources()` - CPU, memory, and resource monitoring
- `useIPC()` - Inter-process communication

### Components

- `<BKWindow>` - Native OS window
- `<BKProcess>` - Process wrapper
- `<BKFileExplorer>` - File browser component
- `<BKSystemTray>` - System tray integration
- `<BKMenuBar>` - Native menu bar

## Documentation

- [Getting Started](./docs/getting-started.md)
- [API Reference](./docs/api-reference.md)
- [Examples](./examples/)
- [Architecture](./docs/architecture.md)

## Development Status

⚠️ **Alpha Release** - This package is in active development. APIs may change.

## Requirements

- Node.js >= 18.12.0
- Vue.js >= 3.4.0
- Supported OS: Linux, macOS, Windows

## Contributing

See [CONTRIBUTING.md](../../.github/contributing.md) for guidelines.

## License

[MIT](./LICENSE)

Copyright (c) 2026-present, Brittek
