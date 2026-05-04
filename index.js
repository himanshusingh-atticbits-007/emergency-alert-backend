import express from 'express';
import cors from 'cors'
import admin from 'firebase-admin';

const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);

if(!admin.apps.lenght) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
} 

const app = express();
app.use(cors());
app.use(express.json());


app.post('/api/send-alert', async (req, res) => {
  const {message} = req.body;

  if(!message || !message.token) {
    return res.status(400).json({error: "Missing 'message' or 'token' in request body "});
  }


console.log(`Attempting to send alert to token: ${message.token.substring(0, 15)}...`);

  try {
    const response = await admin.messaging().send(message);
    console.log('SUCCESS! Message sent:', response );
    return res.status(200).json({
      success: true,
      messageId: response
    });
    
  } catch (error) {
    console.error('FAILED to send message:', error.message);
    return res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

export default app;

