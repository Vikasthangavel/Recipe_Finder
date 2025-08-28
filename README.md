# Recipe Finder App

A modern Recipe Finder application built with React, TypeScript, and Tailwind CSS. This app allows users to search for recipes, view recipe details, and navigate through paginated results.

## Features

- 🔍 **Search Functionality**: Search recipes by name or category
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🏷️ **Recipe Categories**: Organized recipes by cuisine type
- 📖 **Detailed Recipe View**: Complete ingredients list and step-by-step instructions
- 📄 **Pagination**: Navigate through multiple pages of recipes
- ⚡ **Fast Loading**: Optimized performance with loading states
- 🛡️ **Error Handling**: Graceful error handling with retry options

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Mock API**: JSON Server
- **Build Tool**: Create React App

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development servers**:
   ```bash
   npm run dev
   ```
   This will start both the React development server (port 3000) and JSON server (port 3001) concurrently.

3. **Open your browser**:
   - React App: http://localhost:3000
   - JSON Server API: http://localhost:3001

## Troubleshooting

### Common Issues

**1. "Failed to fetch" or "ERR_CONNECTION_REFUSED" errors**
- **Problem**: The JSON server (port 3001) is not running
- **Solution**: 
  ```bash
  # Start the JSON server
  npm run server
  ```
  Or use the combined command:
  ```bash
  npm run dev
  ```

**2. Port already in use**
- **Problem**: Ports 3000 or 3001 are being used by other applications
- **Solution**: 
  - Stop other applications using these ports
  - Or change the port in package.json scripts

**3. Styling not loading**
- **Problem**: Tailwind CSS not compiling
- **Solution**: Make sure you're using Tailwind CSS v3.x (not v4+)

### Verification Steps
1. Check JSON server: Visit http://localhost:3001/recipes
2. Check React app: Visit http://localhost:3000
3. Both should be accessible for the app to work properly

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
