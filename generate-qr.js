// Generate QR code for the app URL
const QRCode = require('qrcode');
const fs = require('fs');

async function generateQR() {
  // URLs for different access methods
  const localUrl = 'http://10.78.221.88:3000';
  const localhostUrl = 'http://localhost:3000';
  
  // For Expo tunnel (works anywhere)
  const tunnelUrl = 'exp://192.168.1.x:8083';
  
  console.log('===========================================');
  console.log('   E-Commerce App QR Code Generator');
  console.log('===========================================\n');
  
  console.log('URL Options:');
  console.log('1. Local Network: ' + localUrl);
  console.log('2. Localhost: ' + localhostUrl);
  console.log('3. Expo Tunnel (run npx expo start --tunnel): ' + tunnelUrl);
  console.log('');
  
  // Generate QR for local URL
  const url = localUrl;
  
  console.log('Generating QR code for:', url);
  
  try {
    const qrDataUrl = await QRCode.toDataURL(url, {
      width: 300,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#ffffff'
      }
    });
    
    // Save QR code as HTML file
    const html = `
<!DOCTYPE html>
<html>
<head>
  <title>Scan to Open App</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    body {
      font-family: Arial, sans-serif;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      margin: 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .container {
      background: white;
      padding: 40px;
      border-radius: 20px;
      text-align: center;
      box-shadow: 0 10px 40px rgba(0,0,0,0.3);
    }
    h1 {
      color: #333;
      margin-bottom: 10px;
    }
    p {
      color: #666;
      margin-bottom: 30px;
    }
    img {
      max-width: 250px;
      border: 10px solid #fff;
      border-radius: 10px;
    }
    .url {
      background: #f5f5f5;
      padding: 15px;
      border-radius: 8px;
      margin-top: 20px;
      font-family: monospace;
      color: #007AFF;
      word-break: break-all;
    }
    .instructions {
      background: #fff3cd;
      padding: 15px;
      border-radius: 8px;
      margin-top: 20px;
      font-size: 14px;
      color: #856404;
    }
    .options {
      margin-top: 30px;
      padding: 20px;
      background: #f8f9fa;
      border-radius: 10px;
      text-align: left;
    }
    .options h3 {
      margin-top: 0;
      color: #333;
    }
    .options code {
      background: #e9ecef;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 12px;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>📱 Scan to Open App</h1>
    <p>Scan this QR code with your phone camera</p>
    <img src="${qrDataUrl}" alt="QR Code" />
    <div class="url">${url}</div>
    <div class="instructions">
      <strong>Instructions:</strong><br>
      • Make sure your phone is connected to the same WiFi network<br>
      • Open your phone's camera and point at the QR code<br>
      • Tap the link that appears to open the app
    </div>
    <div class="options">
      <h3>🔗 Alternative URLs:</h3>
      <p><strong>Localhost:</strong> ${localhostUrl}</p>
      <p><strong>For Mobile App:</strong></p>
      <code>npx expo start --tunnel</code>
      <p>Then scan the QR code from Expo Go app</p>
    </div>
  </div>
</body>
</html>
    `;
    
    fs.writeFileSync('qr-code.html', html);
    console.log('\n✅ QR code saved to qr-code.html');
    console.log('   Open this file in your browser to see the QR code!');
    console.log('\n📱 To open on mobile:');
    console.log('   1. Make sure your phone is on the same WiFi');
    console.log('   2. Open your camera and scan the QR code');
    console.log('   3. Tap the link that appears');
    console.log('\n🌐 For native mobile app (Expo Go):');
    console.log('   Run: npx expo start --tunnel');
    console.log('   Then scan the QR code from Expo Go app');
    
  } catch (error) {
    console.error('Error generating QR:', error);
  }
}

generateQR();
