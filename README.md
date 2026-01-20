# Sihati Health Platform

A comprehensive bilingual (Arabic/French) healthtech platform for medication delivery and lab services in Algeria.

## Prerequisites

- Node.js (version 16 or higher)
- npm (Node Package Manager)

## Setup & Launch

1.  **Install Dependencies**
    Open your terminal in the project folder and run:
    ```bash
    npm install
    ```

2.  **Run Development Server**
    Start the local server:
    ```bash
    npm run dev
    ```
    
    The application will automatically open in your browser at `http://localhost:3000`.

## Features

- **Bilingual Support**: Toggle between French (LTR) and Arabic (RTL).
- **Geolocation**: Find nearby pharmacies (Mock/Browser API).
- **Cart & Checkout**: Prescription upload simulation and order summary.
- **Order Tracking**: Real-time status updates.
- **Lab Services**: Request home sampling or report delivery.

## Tech Stack

- React 18 + TypeScript
- Tailwind CSS (via CDN for rapid prototyping)
- Vite (Build tool)
- React Router DOM
- Lucide React (Icons)
