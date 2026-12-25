# 🌤️ React Weather App

A responsive weather application built with React that allows users to search for a city and view its current weather information.

## 🚀 Live Demo

[View Live Application](https://react-weather-app-w8un.onrender.com/)

## ✨ Features

- Search weather information by city name.
- Display current temperature.
- Display humidity information.
- Show weather conditions using icons.
- Fetch real-time weather data from the OpenWeatherMap API.
- Dynamic UI updates using React state.
- Responsive and clean user interface.

## 🛠️ Technologies Used

- **React.js** – Building reusable UI components.
- **JavaScript (ES6+)** – Application logic and API handling.
- **Vite** – Development server and build tool.
- **Material UI** – UI components and icons.
- **Font Awesome** – Weather icons.
- **CSS** – Styling and layout.
- **OpenWeatherMap API** – Weather data.

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/Sujal-Raut/React-Weather-App.git
```

### 2. Navigate to the project directory

```bash
cd React-Weather-App
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add your OpenWeatherMap API key:

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

Get your API key from [OpenWeatherMap](https://openweathermap.org/api).

**Important:** Never commit your `.env` file to GitHub.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to use the application.

## 🔑 API Configuration

This project uses the OpenWeatherMap API to retrieve weather information.

The API key is configured through Vite environment variables:

```javascript
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
```

Make sure to configure the same environment variable in your deployment platform.

## 📦 Production Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 🌐 Deployment

The application can be deployed using platforms such as Render.

Configure the following environment variable in your deployment settings:

```text
VITE_WEATHER_API_KEY=your_api_key
```

## 👨‍💻 Author

**Sujal Raut**

- GitHub: [Sujal-Raut](https://github.com/Sujal-Raut)
- LinkedIn: [Sujal Raut](https://www.linkedin.com/in/sujal-raut-4676792b9)

---

If you find this project useful, feel free to explore the repository and share your feedback!

⭐ If you like this project, consider giving it a star.
