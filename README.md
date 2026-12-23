# LoggerFrontEnd
This is the Front End to a Google backend, which allows authenticated users to log timestamp, email address, location and uk postcode. 
All code is provided by Google Gemini and my friends, Ruby and Hobbes (actually, they are rubbish at typing, and only really provided inspirational input. They are dogs). I did nothing. I'm glad I still have a job. Anyway:
This is a UI for a Google Sheet and Apps Script. Users of the app MUST have their own personal google accounts. This is used for Authorisation. (see AllowedUsers, below)
The sheet has 3 tabs: log, reasons and AllowedUsers
## Sheet and Tabs
### log Tab
The log tab contains all the data uploaded by this web application, one log event per row.
Columns are:

* Timestamp - a time-date. Eg: 12/22/2026 17:42:48
* Latitude - floating point number	
* Longitude	- floating point number
* Postcode	- the result of a postcode.io lookup of latlon to UK postcode
* Email - the identity of the logging user

### reason Tab
The reason tab has a single 'reason' column.  
This is for you to play with. Each reason that you add is then available to somebody using the app. 

### AllowedUsers Tab
The AllowedUsers Tab has a single 'Email' column. 
This is a whitelist. Only the email addresses that you list in the column will be able to use the app.  
Note also, that the email addresses must be google addresses. This is simply a consequence of the method of authentication. 
  
The AppScript code presents a simple API, which takes one post request, having an 'Action' which gives context to data passed up with it, and its response data.
The AppScript code is in this repo as Code.gs, for completeness.   

## Deploying
This web app can be deployed free of charge from GitHub Pages.
The `config.js` contains 2 values, which are supplied as a result of the deployment process.
In order to use this project for your own purposes, you will need to fork it, and change these values.  
You can do all of this with a personal google account, and no costs. You will have to supply a credit card for google cloud console access, but use the free or trial tier. I notice that the account tells me that the credit card I supplied waaay back in 2022 has expired, so I guess this shows they really don't mind.  
So, here are the two values, and how to get them (Incidentally, the weird way in which they are constructed is as a result of Gemini's sanity checking during rendering: I left it as-is as a reminder that all is not yet lost)
```
WEB_APP_URL
CLIENT_ID
```
### WEB_APP_URL
This comes from your Google Sheet > Extensions > App Script. You should have created yourself a Code.gs file and populated it with the script in this repo. Once you have done this, you should see a big blue 'Deploy' button. Press this, and choose the 'New Deployment' option, if this is your first time, and 'Manage Deployments' if not.
You'll find the 'Web App' Section has a URL, which you can copy.
Other essential settings are:
* Execute As - set to 'Me'
* Who Has Access - set to 'Anyone'

### CLIENT_ID
To reliably authenticate consumer Gmail accounts and log their email addresses, we're using Google Identity Services (Sign In With Google). This gives users a standard "Sign in with Google" button, verifies their identity via a secure Google ID token, and passes their verified email address to the Google Sheet.

### Get a Free Google OAuth Client ID

To use the "Sign in with Google" button, you need a free Client ID from Google Cloud (apparently no billing or credit card required):
1. Go to the [Google Cloud Console](https://console.cloud.google.com/?googsrc=ai-uk) and sign in with your personal Gmail account.
2. Click the project dropdown at the top left and select New Project, name it (e.g., Location Logger), and click Create.
3. In the left menu, go to APIs & Services > OAuth consent screen.
	• Choose External and click Create.
	• Fill in the required fields (App name, User support email, and Developer contact email) and click Save and Continue through the remaining screens, then click Back to Dashboard and Publish App (so any Gmail user can sign in, not just test users).
4. In the left menu, go to APIs & Services > Credentials.
	• Click + Create Credentials > OAuth client ID.
	• Set Application type to Web application.
	• Under Authorized JavaScript origins, add https://google.com and the url of your google pages. For example I have https://coopsatwork.github.io
	• Click Create and copy your Client ID (it ends in .apps.googleusercontent.com).

That should be it...




