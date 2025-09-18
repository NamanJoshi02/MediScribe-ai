# MediScribe AI

## Project Summary

MediScribe AI is a modern, responsive web application designed for medical professionals to streamline patient record management. The core feature of the application is its AI-powered capability to automatically generate visit summaries and prescriptions from doctor-patient conversations. This significantly reduces administrative overhead, allowing healthcare providers to focus more on patient care. The application is built entirely on the frontend, utilizing the browser's local storage for data persistence, making it a secure and private tool for individual practitioners.

## Key Features

*   **Patient Management:** Easily add, search, and view patient records.
*   **Detailed Patient View:** Access comprehensive patient information including demographics, contact details, and medical history.
*   **AI-Powered Note Generation:** Record or paste a conversation transcript to instantly generate structured visit notes and prescriptions using the Google Gemini API.
*   **Speech-to-Text:** Utilizes the browser's Web Speech API for live transcription of conversations.
*   **Persistent Storage:** All patient data is securely stored in the browser's local storage, ensuring privacy and offline access.
*   **Responsive UI:** A clean, intuitive, and responsive interface built with Tailwind CSS, ensuring a seamless experience across devices.
*   **No Backend Required:** The application runs entirely in the browser, simplifying deployment and setup.

## Functionality Details

### Patient Management

*   **Patient List:** The main view displays a list of all patients. You can search this list in real-time by name, case number, mobile, or email.
*   **Add New Patient:** A modal form allows for the entry of new patient details, including name, date of birth, contact information, and basic medical data like blood type, height, and weight.
*   **Select Patient:** Clicking on a patient from the list opens their detailed view, which includes their personal information and a complete history of their visits.

### AI-Powered Visit Notes

This is the core feature of MediScribe AI.

1.  **Initiate a New Visit:** From a patient's detail page, a "New Visit" button opens a modal.
2.  **Record or Paste Transcript:**
    *   **Live Recording:** Click "Start Recording" to use the device's microphone. The application will transcribe the conversation in real-time.
    *   **Manual Entry:** Alternatively, a pre-existing transcript can be pasted directly into the text area.
3.  **Generate Notes:** After the transcript is available, clicking "Generate Notes & Prescription" sends the text to the Google Gemini API.
4.  **Receive Structured Output:** The AI processes the transcript and returns a structured JSON object containing:
    *   A concise `summary` of the visit (symptoms, diagnosis, treatment plan).
    *   A `prescription` list, with each item containing the medication, dosage, and instructions.
5.  **Save Visit:** The generated notes are automatically saved as a new entry in the patient's case history, timestamped with the current date and time.

## Tech Stack

*   **UI Framework:** [React](https://react.dev/) (v19) with JSX/TSX
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **AI Model:** [Google Gemini API](https://ai.google.dev/) (`gemini-2.5-flash`) via the `@google/genai` SDK.
*   **Speech Recognition:** [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
*   **Client-Side Storage:** Browser [Local Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
*   **Module Loading:** ES Modules with [Import Maps](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script/type/importmap) (No bundler like Webpack/Vite needed for this setup).

## Getting Started

Follow these steps to run the MediScribe AI application on your local machine.

### Prerequisites

*   A modern web browser that supports the Web Speech API (e.g., Google Chrome, Edge).
*   [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) (npm is included with Node.js) to run a local server.
*   A **Google Gemini API Key**. You can get one from [Google AI Studio](https://aistudio.google.com/app/apikey).

### Installation & Setup

1.  **Download the Project Files:**
    Download all the project files (`index.html`, `index.tsx`, `App.tsx`, etc.) and place them together in a single folder on your local machine.

2.  **Provide your API Key:**
    This project is configured to read the API key from environment variables. Because this project doesn't use a build tool, you need to manually replace the placeholder with your actual key for local testing.

    **IMPORTANT:** For security reasons, never hardcode your API key directly into the code if you plan to share it or commit it to version control. The following method is for **local testing only**.

    Open the `services/geminiService.ts` file and find this line:
    ```typescript
    const GEMINI_API_KEY = process.env.API_KEY;
    ```
    Replace it with your actual key:
    ```typescript
    const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY_HERE";
    ```
    *Make sure to replace `YOUR_GEMINI_API_KEY_HERE` with your key.*

3.  **Install a Local Server:**
    Since the application uses ES modules (`import`), you must serve the files from a local web server to prevent browser security errors (CORS issues). A simple way to do this is using the `serve` package. Open your terminal or command prompt and install it globally:
    ```bash
    npm install -g serve
    ```

4.  **Run the Application:**
    *   Navigate to the project folder in your terminal:
        ```bash
        cd path/to/your/project-folder
        ```
    *   Start the local server:
        ```bash
        serve -l 3000
        ```
        This command will start a server, usually on `http://localhost:3000`.

5.  **Access the App:**
    Open your web browser and navigate to **http://localhost:3000**. The MediScribe AI application should now be running. You may need to grant microphone permissions when you use the recording feature for the first time.

## Project Structure

```
.
├── components/
│   ├── icons/                  # SVG icon components
│   ├── AddPatientModal.tsx     # Modal for adding a new patient
│   ├── NewVisitModal.tsx       # Modal for adding a new visit and using AI
│   ├── PatientDetail.tsx       # Displays details for a selected patient
│   └── PatientList.tsx         # Displays the searchable list of patients
├── hooks/
│   └── useLocalStorage.ts      # Custom hook for persisting state to local storage
├── services/
│   └── geminiService.ts        # Handles all interactions with the Google Gemini API
├── App.tsx                     # Main application component, manages state and layout
├── index.html                  # The main HTML file, includes import maps
├── index.tsx                   # Entry point for the React application
├── metadata.json               # Application metadata
└── types.ts                    # TypeScript type definitions for the application
```
