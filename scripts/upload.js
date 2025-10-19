// scripts/upload.js

// IMPORTANT: Paste your own Firebase config object here from Step 1
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const storage = firebase.storage();

// Get form elements
const uploadForm = document.getElementById('upload-form');
const submitBtn = document.getElementById('submit-btn');
const statusMessage = document.getElementById('status-message');

uploadForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get form values
    const title = document.getElementById('title').value;
    const category = document.getElementById('category').value;
    const date = document.getElementById('date').value;
    const imageFile = document.getElementById('image').files[0];

    if (!imageFile) {
        statusMessage.textContent = 'Please select an image file.';
        return;
    }

    // Disable button and show loading message
    submitBtn.disabled = true;
    submitBtn.textContent = 'Uploading...';
    statusMessage.textContent = 'Uploading image, please wait...';

    try {
        // 1. Upload image to Firebase Storage
        const storageRef = storage.ref(`achievements/${Date.now()}_${imageFile.name}`);
        const uploadTask = await storageRef.put(imageFile);

        // 2. Get the public URL of the uploaded image
        const imageUrl = await uploadTask.ref.getDownloadURL();
        statusMessage.textContent = 'Image uploaded. Saving data...';

        // 3. Save achievement data to Firestore
        await db.collection('achievements').add({
            title: title,
            category: category,
            date: date, // Storing date as a string
            imageUrl: imageUrl,
            createdAt: firebase.firestore.FieldValue.serverTimestamp() // For sorting
        });

        // Success!
        statusMessage.textContent = 'Achievement uploaded successfully!';
        statusMessage.style.color = 'green';
        uploadForm.reset();

    } catch (error) {
        console.error("Error uploading achievement: ", error);
        statusMessage.textContent = `Error: ${error.message}`;
        statusMessage.style.color = 'red';
    } finally {
        // Re-enable button
        submitBtn.disabled = false;
        submitBtn.textContent = 'Upload Achievement';
    }
});