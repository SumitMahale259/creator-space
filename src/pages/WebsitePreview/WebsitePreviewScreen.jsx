import { useEffect, useState } from 'react';
import profileBannerImage from '../../assets/images/profile-banner-image.jpg';
import './WebsitePreviewScreen.css';

const colors = [
  { name: 'Purple', value: '#5830f5' },
  { name: 'Charcoal', value: '#171717' },
  { name: 'Orange', value: '#f4510b' },
  { name: 'Red', value: '#e52d25' },
];

const fonts = ['Geist', 'Figtree', 'DM Sans', 'Urbanist'];

export default function WebsitePreviewScreen({
  profile,
  onComplete,
  onSkip,
}) {
    const [selectedColor, setSelectedColor] = useState('#5830f5');
    const [selectedFont, setSelectedFont] = useState('Geist');

    const [profilePhotoUrl, setProfilePhotoUrl] = useState(null);

    useEffect(() => {
    if (!profile?.profilePicture) {
        setProfilePhotoUrl(null);
        return;
    }

    const url = URL.createObjectURL(profile.profilePicture);
    setProfilePhotoUrl(url);

    return () => URL.revokeObjectURL(url);
    }, [profile?.profilePicture]);

    return (
        <div className="website-setup" style={{ '--site-color': selectedColor }}>
            <header className="website-setup-heading">
                <h1>Here's your website</h1>
                <p>Preview and customize the look — you can always change this later.</p>
            </header>

            <div className="website-setup-layout">

                {/* Website preview */}
                <div className="website-browser">
                <div className="browser-topbar">
                    <div className="browser-dots">
                    <span />
                    <span />
                    <span />
                    </div>

                    <div className="browser-url">
                    creators.app/{profile?.username || 'username'}
                    </div>
                </div>

                <div
                    className="creator-website"
                    style={{
                    '--site-color': selectedColor,
                    '--site-font': selectedFont,
                    }}
                >
                    <nav className="preview-navbar">
                    <div className="preview-nav-links">
                        <span className="active">Home</span>
                        <span>Exclusive</span>
                    </div>

                    <div className="preview-nav-actions">
                        <span>Log In</span>
                        <button>Join</button>
                        <span>♡</span>
                    </div>
                    </nav>

                    <div className="preview-content">

                    {/* Creator profile column */}
                    <aside className="preview-sidebar">
                        <div className="preview-cover">
                            <div className="cover-placeholder">
                                <img src={profileBannerImage} alt="Creator" />
                                {/* <span>Creator Cover</span> */}
                            </div>
                        </div>

                        <div className="preview-profile">
                        <div className="preview-avatar">
                            {profilePhotoUrl ? (
                                <img src={profilePhotoUrl} alt="Creator" />
                            ) : (
                            <span>
                                {(profile?.firstName || 'C').charAt(0)}
                            </span>
                            )}
                        </div>

                        <h3>
                            {profile?.firstName || 'Creator'}{' '}
                            {profile?.lastName || ''}
                        </h3>

                        <p>
                            @{profile?.username || 'username'}
                        </p>

                        <p className="preview-bio">
                            Welcome to my creator community. Follow my journey
                            and get access to exclusive content.
                        </p>

                        <div className="preview-profile-buttons">
                            <button>Send Enquiry</button>
                            <button>Connect</button>
                        </div>
                        </div>

                        <div className="preview-highlights">
                        <strong>Highlights</strong>
                        <div>
                            <span>Yoga</span>
                            <span>Recipes</span>
                            <span>Studio</span>
                            <span>Q&A</span>
                        </div>
                        </div>
                    </aside>

                    {/* Posts column */}
                    <section className="preview-feed">
                        <div className="preview-filters">
                        <span className="selected">All</span>
                        <span>Members Only</span>
                        <span>Public</span>
                        </div>

                        <h4>Recent</h4>

                        <div className="preview-post-grid">
                            <div className="post-placeholder large">▧</div>
                            <div className="post-placeholder">▧</div>
                            <div className="post-placeholder">▧</div>
                            <div className="post-placeholder">▧</div>
                            <div className="post-placeholder">+3</div>
                        </div>

                        <p>Sunday market haul + what's in my studio bag this week</p>

                        <div className="preview-post-grid second">
                            <div className="post-placeholder large">▧</div>
                            <div className="post-placeholder">▧</div>
                            <div className="post-placeholder">▧</div>
                        </div>

                        <p>Studio shoot</p>
                    </section>

                    {/* Right preview column */}
                    <aside className="preview-right">
                        <div className="preview-event">
                        <span>UPCOMING EVENT</span>
                        <h3>Live Q&A: Building a Slow Morning Routine</h3>
                        <p>Sun, Aug 24</p>
                        <button>Set Reminder</button>
                        </div>

                        <h4>Subscriptions</h4>

                        <div className="preview-subscription">
                            <strong>Community</strong>
                            <h3>₹199<small>/mo</small></h3>
                            <p>Community posts & Lives</p>
                            <button>Subscribe</button>
                        </div>

                        <div className="preview-subscription">
                            <strong>Inner Circle</strong>
                            <h3>₹599<small>/mo</small></h3>
                            <p>Everything + 1:1 access</p>
                            <button>Subscribe</button>
                        </div>
                    </aside>

                    </div>
                </div>
                </div>

                {/* Customization panel */}
                <div className="website-customization">

                <div className="customization-card">
                    <h2>Make it yours</h2>
                    <p>Pick a look for your site. You can change this anytime.</p>

                    <label>Color</label>

                    <div className="color-options">
                    {colors.map((color) => (
                        <button
                        type="button"
                        key={color.value}
                        className="color-option"
                        onClick={() => setSelectedColor(color.value)}
                        aria-label={color.name}
                        aria-pressed={selectedColor === color.value}
                        >
                        <span
                            className={
                            selectedColor === color.value
                                ? 'color-circle active'
                                : 'color-circle'
                            }
                            style={{ backgroundColor: color.value }}
                        />

                        <small>{color.name}</small>
                        </button>
                    ))}
                    </div>

                    <label className="font-label">Font</label>

                    <div className="font-options">
                    {fonts.map((font) => (
                        <button
                        type="button"
                        key={font}
                        className={
                            selectedFont === font
                            ? 'font-option selected'
                            : 'font-option'
                        }
                        onClick={() => setSelectedFont(font)}
                        style={{ fontFamily: font }}
                        aria-pressed={selectedFont === font}
                        >
                        <span>Aa</span>
                        {font}
                        </button>
                    ))}
                    </div>
                </div>

                <div className="customization-benefits">
                    <p>▧ &nbsp; Post exclusive content for your subscribers</p>
                    <p>▤ &nbsp; Sell memberships & one-off unlocks</p>
                    <p>♧ &nbsp; Replace every other bio link with this one</p>
                </div>
                </div>
            </div>

            {/* Bottom actions */}
            <div className="website-setup-actions">
                <button
                type="button"
                className="complete-website-button"
                onClick={() =>
                    onComplete?.({
                    color: selectedColor,
                    font: selectedFont,
                    })
                }
                >
                Complete Building the Website
                </button>

                <button
                type="button"
                className="skip-dashboard-button"
                onClick={onSkip}
                >
                Skip to Dashboard
                </button>
            </div>
        </div>
    );
}
