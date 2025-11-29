import AfricasTalking from 'africastalking';
import Twilio from 'twilio';

const africasTalkingApiKey = process.env.AFRICAS_TALKING_API_KEY;
const africasTalkingUsername = process.env.AFRICAS_TALKING_USERNAME;
const twilioSid = process.env.TWILIO_ACCOUNT_SID;
const twilioAuthToken = process.env.TWILIO_AUTH_TOKEN;

if (!africasTalkingApiKey || !africasTalkingUsername) {
  throw new Error('Africa\'s Talking API key or username missing in env variables');
}

if (!twilioSid || !twilioAuthToken) {
  throw new Error('Twilio SID or Auth Token missing in env variables');
}

const africasTalking = AfricasTalking({
  apiKey: africasTalkingApiKey,
  username: africasTalkingUsername,
});

const africasTalkingSms = africasTalking.SMS;

const twilio = Twilio(twilioSid, twilioAuthToken);

export { africasTalkingSms, twilio };
