# CHARVI Activation Website

এই static website `CHARVI Master Admin API`-এর সাথে যুক্ত হবে।

## Deploy
- Render Static Site / Netlify / অন্য static host-এ এই ZIP extract করে ফাইলগুলো publish করুন।
- Website খুলে **Master Admin API URL** ঘরে Render backend URL দিন, যেমন `https://your-service.onrender.com`।
- Device ID ও Activation Password দিন।
- Android app activate করার জন্য app-এর ভেতরের Activate screen ব্যবহার করুন; website-এর browser-generated ID Android app-এর ID নয়।

## গুরুত্বপূর্ণ
- Backend API-তে `CORS_ORIGINS`-এ এই website-এর সম্পূর্ণ HTTPS origin যোগ করতে হবে, যেমন `https://your-site.netlify.app`।
- API URL ও activation code ছাড়া website নিজে থেকে activation সম্পন্ন করতে পারবে না।
