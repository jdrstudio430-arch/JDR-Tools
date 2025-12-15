# Amazon KDP Publishing AI Tool

A professional AI-powered tool designed to streamline the creation of low-content and coloring books for Amazon Kindle Direct Publishing (KDP). This application helps users generate high-converting titles, SEO-optimized descriptions, and compliant image prompts for AI art generators.

## Features

-   **Book Metadata Generation**: Automatically generates engaging titles, subtitles, and descriptions based on book type, audience, and theme.
-   **KDP-Compliant Image Prompts**: Generates 30-50 unique, print-ready image prompts that strictly adhere to KDP guidelines:
    -   Black and white line art
    -   No shading or grayscale
    -   300 DPI high resolution
    -   Centered composition and safe margins
-   **Publishing Tips**: Provides contextual advice on cover design, keywords, categories, and pricing.
-   **User-Friendly Interface**: Built with React and Tailwind CSS for a responsive and modern experience.
-   **One-Click Copy**: Easily copy prompts and metadata to the clipboard for fast workflow.

## Getting Started

### Prerequisites

-   Node.js (v18 or higher recommended)
-   npm (comes with Node.js)

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd kdp-publishing-ai-tool
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

4.  Open your browser and navigate to `http://localhost:5173`.

### Building for Production

To create a production-ready build:

```bash
npm run build
```

The output files will be located in the `dist` directory.

## Technologies Used

-   **React**: Frontend library for building the user interface.
-   **Vite**: Next-generation frontend tooling for fast development and building.
-   **Tailwind CSS**: Utility-first CSS framework for styling.
-   **ESLint**: Pluggable code analysis tool for identifying and reporting on patterns in JavaScript.

## License

[MIT](LICENSE)