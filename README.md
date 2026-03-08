# AI-Powered Virtual Dressing Room

This project is a complete full-stack application scaffold for an AI-powered Virtual Dressing Room. It allows users to upload their photos, generate a 3D avatar (simulated), and try on different articles of clothing in a real-time 3D environment.

The core AI functionalities are mocked, providing a robust and scalable structure for a college-level AI/Computer Vision project. Students can use this scaffold to focus on implementing and integrating the complex AI models.

![Demo Screenshot](https://i.imgur.com/UPg7xAl.png) *<-- This is an illustrative example of the final UI.*

## Tech Stack

*   **Frontend:** Next.js (React), Three.js (@react-three/fiber), Tailwind CSS
*   **Backend:** Python, FastAPI
*   **AI Modules (to be implemented):** MediaPipe/OpenPose, DeepLabV3/Mask R-CNN, PIFuHD/SMPL, CP-VTON/HR-VITON

## Project Structure

```
virtual-dressing-room/
├── frontend/               # Next.js frontend application
│   ├── public/
│   │   └── models/         # **ACTION REQUIRED**: Place placeholder 3D models here
│   └── src/
│       ├── app/            # Main page and layout
│       └── components/     # React components (UI, 3D scene, controllers)
├── backend/                # FastAPI backend server
│   ├── main.py             # API endpoints and mock AI logic
│   └── requirements.txt    # Python dependencies
├── ai_models/              # Directory to store downloaded AI model weights
├── assets/                 # For clothing models, textures, etc.
└── datasets/               # For storing training datasets
```

---

## ⚠️ Critical Step: Add Placeholder 3D Models

This application requires placeholder `.glb` 3D models to function. The backend and frontend code expect these files to exist. **The application will not run correctly without them.**

1.  **Navigate to the frontend assets folder:**
    ```bash
    cd frontend/public/models
    ```

2.  **Create or download three `.glb` files with these exact names:**
    *   `avatar_default.glb`: A default humanoid avatar. This will be shown on startup.
    *   `avatar_with_shirt.glb`: The same avatar, but with a shirt model merged onto it. This is used to simulate the try-on feature.
    *   `clothing_shirt.glb`: A model of just a shirt.

You can find free, compatible models on sites like Sketchfab, or create your own using Blender. For the "dressed" model, you can simply combine the avatar and clothing models in Blender and export them as a single `.glb`.

---

## Installation and Running the Application

Follow these steps to get the application running on your local machine.

### 1. Backend Setup

First, set up and run the Python backend server.

```bash
# Navigate to the backend directory
cd backend/

# Create and activate a Python virtual environment
python3 -m venv venv
source venv/bin/activate
# On Windows, use: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The backend API should now be running at `http://localhost:8000`.

### 2. Frontend Setup

In a **new terminal**, set up and run the Next.js frontend.

```bash
# Navigate to the frontend directory
cd frontend/

# Install dependencies
npm install

# Run the development server
npm run dev
```

The frontend application should now be running at `http://localhost:3000`.

### 3. How to Use

1.  Open your browser and go to `http://localhost:3000`.
2.  In the "Create Your Avatar" panel, select 2-3 images of a person.
3.  Click **Upload**. The backend will confirm the upload.
4.  Click **Generate Avatar**. The 3D view will update with a "generated" avatar (which is the `avatar_default.glb` you provided).
5.  In the "Dress Your Avatar" panel, click on a clothing item. The 3D view will update with the corresponding "dressed" avatar model.

---

## AI Integration Guide

This project is a template. Your goal is to replace the mock logic in `backend/main.py` with functional AI models.

### 1. Avatar Generation (`/generate-avatar`)

*   **File to Modify:** `backend/main.py`
*   **Function to Replace:** `generate_avatar()`
*   **Task:** This function currently copies a default model. You need to implement a pipeline that takes the uploaded user images and generates a 3D model.
*   **Suggested Pipeline:**
    1.  **Pose Estimation:** Use a library like **MediaPipe** or **OpenPose** to extract 2D/3D keypoints of the person from the images.
    2.  **Human Segmentation:** Use a model like **DeepLabV3** or **Mask R-CNN** to create a clean silhouette of the person, removing the background.
    3.  **3D Reconstruction:** This is the hardest part. Use the keypoints and silhouettes as input to a 3D reconstruction model.
        *   **PIFuHD:** Excellent for high-fidelity reconstruction from a single or few images. (See [Project Page](https://shunsukesaito.github.io/PIFuHD/))
        *   **SMPL-based models:** Models like **SMPLify-X** can fit a parametric body model (SMPL) to the extracted keypoints. (See [Project Page](https://smpl-x.is.tue.mpg.de/))
*   **Output:** The pipeline must save a textured 3D model as a `.glb` or `.obj` file into the `backend/generated_assets` directory. The function should return the URL to this file.

### 2. Virtual Try-On (`/try-on`)

*   **File to Modify:** `backend/main.py`
*   **Function to Replace:** `try_on_clothing()`
*   **Task:** This function currently returns a pre-made "dressed" model. You need to implement a virtual try-on network.
*   **Suggested Pipeline:**
    1.  **Load Models:** Load the generated user avatar and the target clothing model.
    2.  **Warping:** Use a geometric deep learning model to deform the clothing mesh to fit the avatar's body shape and pose.
        *   **CP-VTON / HR-VITON:** These are state-of-the-art 2D try-on models that warp a clothing image onto a person. You can adapt these concepts to 3D. (See [HR-VITON GitHub](https://github.com/sangyun884/HR-VITON))
        *   **3D-aware methods:** Research papers on 3D garment draping and physics simulation may offer more advanced solutions.
*   **Output:** The function should produce a new 3D model of the avatar wearing the clothes and save it to `backend/generated_assets`.

### Datasets for Training

If you decide to train your own models, consider these standard datasets:
*   **DeepFashion:** ([Project Page](http://mmlab.ie.cuhk.edu.hk/projects/DeepFashion.html))
*   **VITON Dataset:** ([Project Page](https://vision.cs.illinois.edu/projects/virtual-try-on/))
*   **Fashion-MNIST:** A simpler dataset for demo clothing classification or generation.
