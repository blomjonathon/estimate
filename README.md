# Auto Damage Estimator

A simple, client-side web application for estimating auto repair costs based on damage location.

## Features

- **Interactive Damage Selection**: Click on checkboxes to select damaged areas
- **Instant Cost Calculation**: Real-time pricing updates as you select damage
- **Special Combination Pricing**: Discounted rates for common damage combinations
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **No Backend Required**: Pure HTML/CSS/JavaScript - runs entirely in the browser

## Pricing Structure

### Individual Parts
- **Front/Rear Bumper**: $1,200
- **Fender**: $1,300
- **Door**: $2,200
- **Rear Quarter Panel**: $1,800
- **Lift Gate**: $1,600

### Special Combinations
- **Bumper + Fender**: $2,500 (saves $100)
- **Bumper + Door**: $3,400 (saves $0)
- **Fender + Door**: $3,500 (saves $0)

## How to Use

1. **Open the App**: Simply open `index.html` in any modern web browser
2. **Select Damage**: Click on the checkboxes for all damaged areas
3. **View Estimate**: The total cost will automatically calculate and display
4. **Reset**: Click "Start New Estimate" to begin a new assessment

## File Structure

```
estimate/
├── index.html      # Main HTML file
├── styles.css      # CSS styling
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with JavaScript enabled

## No Installation Required

This app runs entirely in your web browser. No server setup, no database, no dependencies to install. Just open the HTML file and start estimating!

## Customization

To modify pricing or add new damage types:
1. Edit the `damagePrices` object in `script.js`
2. Update the HTML checkboxes in `index.html`
3. Modify the pricing guide in the HTML
4. Adjust the combination pricing logic as needed

## Example Usage

- **Single damage**: Select "Front Bumper" → $1,200
- **Combination**: Select "Front Bumper" + "Fender" → $2,500
- **Multiple parts**: Select "Door" + "Rear Quarter Panel" → $4,000
