# Backend Documentation

This directory contains the FastAPI backend for the Virtual Dressing Room application.

## Setup and Installation

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Create a Python virtual environment:**
    This isolates the project's dependencies from your system's Python installation.

    *   On macOS/Linux:
        ```bash
        python3 -m venv venv
        ```
    *   On Windows:
        ```bash
        python -m venv venv
        ```

3.  **Activate the virtual environment:**

    *   On macOS/Linux:
        ```bash
        source venv/bin/activate
        ```
    *   On Windows:
        ```bash
        .\venv\Scripts\activate
        ```
    Your terminal prompt should now be prefixed with `(venv)`.

4.  **Install the required packages:**
    ```bash
    pip install -r requirements.txt
    ```

## Running the Server

Once the setup is complete, you can start the development server:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

*   `--reload`: The server will automatically restart when you make changes to the code.
*   `--host 0.0.0.0`: Makes the server accessible from outside the container (necessary for the frontend to connect).
*   `--port 8000`: Runs the server on port 8000.

The API will now be running and accessible at `http://localhost:8000`. You can visit this URL in your browser to see the welcome message.
