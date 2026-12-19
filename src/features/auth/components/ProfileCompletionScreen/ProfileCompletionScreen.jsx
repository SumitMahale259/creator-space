// import { useState } from 'react';
// import '../../styles/ProfileCompletionScreen.css';

// export default function ProfileCompletionScreen({ onSubmit }) {
//   const [firstName, setFirstName] = useState('');
//   const [lastName, setLastName] = useState('');
//   const [username, setUsername] = useState('');

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     await onSubmit({ firstName: firstName.trim(), lastName: lastName.trim(), username });
//   };

//   return (
//     <div className="profile-content">
//       <div className="profile-heading">
//         <h2>Complete your profile</h2>
//         <p>This is how fans will see you.</p>
//       </div>

//       <div className="profile-avatar-wrapper">
//         <div className="profile-avatar" aria-hidden="true">
//           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
//             <circle cx="12" cy="8" r="3.5" />
//             <path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" />
//           </svg>
//         </div>
//         <button
//           type="button"
//           className="profile-avatar-add"
//           aria-label="Add profile picture"
//           onClick={() => document.getElementById('profile-picture-input')?.click()}
//         >
//           +
//         </button>
//         <input id="profile-picture-input" type="file" accept="image/*" hidden />
//       </div>

//       <form className="profile-form" onSubmit={handleSubmit}>
//         <div className="profile-name-row">
//           <div className="profile-field">
//             <label htmlFor="profile-first-name">First Name</label>
//             <input
//               id="profile-first-name"
//               type="text"
//               placeholder="First name"
//               value={firstName}
//               onChange={(event) => setFirstName(event.target.value)}
//               required
//             />
//           </div>

//           <div className="profile-field">
//             <label htmlFor="profile-last-name">Last Name</label>
//             <input
//               id="profile-last-name"
//               type="text"
//               placeholder="Last name"
//               value={lastName}
//               onChange={(event) => setLastName(event.target.value)}
//               required
//             />
//           </div>
//         </div>

//         <div className="profile-field username-field">
//           <label htmlFor="profile-username">Username</label>
//           <input
//             id="profile-username"
//             type="text"
//             placeholder="Choose a username"
//             value={username}
//             onChange={(event) => setUsername(
//               event.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '')
//             )}
//             required
//           />
//           <p className="username-preview">creators.app/{username || 'username'}</p>
//         </div>

//         <button
//           type="submit"
//           className="continue-button profile-continue"
//           disabled={!firstName.trim() || !lastName.trim() || !username.trim()}
//         >
//           Continue
//         </button>
//       </form>
//     </div>
//   );
// }




import { useState } from 'react';
import Cropper from 'react-easy-crop';
import './ProfileCompletionScreen.css';

async function getCroppedImage(imageSrc, croppedAreaPixels) {
  const image = new Image();
  image.src = imageSrc;

  await new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = reject;
  });

  const canvas = document.createElement('canvas');
  canvas.width = croppedAreaPixels.width;
  canvas.height = croppedAreaPixels.height;

  const ctx = canvas.getContext('2d');

  ctx.drawImage(
    image,
    croppedAreaPixels.x,
    croppedAreaPixels.y,
    croppedAreaPixels.width,
    croppedAreaPixels.height,
    0,
    0,
    croppedAreaPixels.width,
    croppedAreaPixels.height
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error('Could not crop image'));
      }
    }, 'image/jpeg', 0.92);
  });
}

export default function ProfileCompletionScreen({ onSubmit }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');

  const [selectedImage, setSelectedImage] = useState(null);
  const [profileImage, setProfileImage] = useState(null);
  const [profilePicture, setProfilePicture] = useState(null);

  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const [isCropping, setIsCropping] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleImageSelect = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert('Please select an image smaller than 10MB.');
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setSelectedImage(imageUrl);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setIsCropping(true);

    // Allow selecting the same file again later.
    event.target.value = '';
  };

  const handleCropComplete = (_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  };

  const handleSavePhoto = async () => {
    if (!selectedImage || !croppedAreaPixels) return;

    try {
      setIsSaving(true);

      const croppedBlob = await getCroppedImage(
        selectedImage,
        croppedAreaPixels
      );

      const croppedFile = new File(
        [croppedBlob],
        'profile-photo.jpg',
        { type: 'image/jpeg' }
      );

      const previewUrl = URL.createObjectURL(croppedBlob);

      if (profileImage) {
        URL.revokeObjectURL(profileImage);
      }

      setProfileImage(previewUrl);
      setProfilePicture(croppedFile);
      setIsCropping(false);

      URL.revokeObjectURL(selectedImage);
      setSelectedImage(null);
    } catch (error) {
      console.error('Image cropping failed:', error);
      alert('Could not crop this image. Please try another one.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelCrop = () => {
    if (selectedImage) {
      URL.revokeObjectURL(selectedImage);
    }

    setSelectedImage(null);
    setIsCropping(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    await onSubmit({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: username.trim(),
      profilePicture,
    });
  };

  return (
    <div className="profile-content">
      <div className="profile-heading">
        <h2>Complete your profile</h2>
        <p>This is how fans will see you.</p>
      </div>

      <div className="profile-avatar-wrapper">
        {profileImage ? (
          <img
            src={profileImage}
            alt="Profile preview"
            className="profile-avatar-image"
          />
        ) : (
          <div className="dummy-profile-avatar" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" />
            </svg>
          </div>
        )}

        <button
          type="button"
          className="profile-avatar-add"
          aria-label="Add profile picture"
          onClick={() =>
            document.getElementById('profile-picture-input')?.click()
          }
        >
          +
        </button>

        <input
          id="profile-picture-input"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          hidden
          onChange={handleImageSelect}
        />
      </div>

      <form className="profile-form" onSubmit={handleSubmit}>
        <div className="profile-name-row">
          <div className="profile-field">
            <label htmlFor="profile-first-name">First Name</label>
            <input
              id="profile-first-name"
              type="text"
              placeholder="First name"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              required
            />
          </div>

          <div className="profile-field">
            <label htmlFor="profile-last-name">Last Name</label>
            <input
              id="profile-last-name"
              type="text"
              placeholder="Last name"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              required
            />
          </div>
        </div>

        <div className="profile-field username-field">
          <label htmlFor="profile-username">Username</label>
          <input
            id="profile-username"
            type="text"
            placeholder="Choose a username"
            value={username}
            onChange={(event) =>
              setUsername(
                event.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '')
              )
            }
            required
          />
          <p className="username-preview">
            creators.app/{username || 'username'}
          </p>
        </div>

        <button
          type="submit"
          className="continue-button profile-continue"
          disabled={!firstName.trim() || !lastName.trim() || !username.trim()}
        >
          Continue
        </button>
      </form>

      {/* Image Crop Modal */}
      {isCropping && selectedImage && (
        <div className="crop-modal-overlay">
          <div
            className="crop-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="crop-modal-title"
          >
            <h2 id="crop-modal-title">Crop your photo</h2>

            <p className="crop-description">
              For best results, use a PNG or JPG image at least 300 × 300px.
            </p>

            <div className="crop-container">
              <Cropper
                image={selectedImage}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={handleCropComplete}
              />
            </div>

            <div className="crop-zoom-control">
              <span>-</span>

              <input
                type="range"
                min={1}
                max={3}
                step={0.1}
                value={zoom}
                onChange={(event) => setZoom(Number(event.target.value))}
                aria-label="Zoom image"
              />

              <span>+</span>
            </div>

            <div className="crop-actions">
              <button
                type="button"
                className="crop-cancel-button"
                onClick={handleCancelCrop}
                disabled={isSaving}
              >
                Cancel
              </button>

              <button
                type="button"
                className="crop-save-button"
                onClick={handleSavePhoto}
                disabled={isSaving}
              >
                {isSaving ? 'Saving...' : 'Save Photo'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}