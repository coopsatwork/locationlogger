# Privacy Statement

**Last updated:** 23 December 2026

## 1. Who We Are
This Location Check-In application is operated by **RescueStation, CIC** ("we", "us", or "our"). For the purposes of the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018, we are the data controller responsible for your personal data collected through this service.

If you have any questions about this privacy statement or wish to exercise your data protection rights, please contact us at **gdpr@rescuestation.org**.

---

## 2. What Personal Data We Collect
We only collect personal data when you actively sign in and submit a location check-in. Specifically, we collect:

* **Identity and Account Data:** Your verified Google account email address, obtained via Google Sign-In, to confirm you are on our list of authorised users and to attribute check-ins.
* **Location Data:** Your device's geographic coordinates (latitude and longitude) at the exact moment you press **"Log My Location"**, along with the corresponding nearest UK postcode.
* **Activity and Check-In Data:** The date and time (timestamp) of your submission and the reason you selected from the drop-down menu.
* **Technical Session Data:** A temporary Google authentication token stored locally in your web browser (`localStorage`) for up to one hour so you remain signed in while navigating between pages.

We do **not** track your location continuously in the background, nor do we use advertising or analytics cookies.

---

## 3. How and Why We Use Your Data (Lawful Basis)
Under UK GDPR, we process your personal data under the lawful basis of **Consent**.

We use your data strictly to:
1. Authenticate your identity and restrict access to pre-approved users.
2. Convert your GPS coordinates into a UK postcode and count check-ins by area.
3. Maintain an accurate audit log of check-ins, timestamps, and stated reasons.
4. Display check-in locations on an access-restricted map for authorised users.

---

## 4. Third-Party Services and Data Sharing
To operate this application, your data is processed by the following service providers:

* **Google Identity Services (Google LLC):** Handles user authentication when you click "Sign in with Google".
* **Postcodes.io:** When you log a location, your latitude and longitude coordinates (without your name or email address) are sent to the [Postcodes.io API](https://postcodes.io "Postcodes.io API") to look up the nearest UK postcode.
* **Google Apps Script & Google Sheets (Google LLC):** Stores your check-in records (timestamp, coordinates, postcode, email address, and reason) and our list of pre-approved user email addresses in a restricted-access Google Spreadsheet.
* **GitHub Pages & OpenStreetMap:** Hosts the web interface and provides map tiles for displaying check-in pins.

Because Google LLC operates global cloud infrastructure, your data may be transferred to and stored on servers outside the UK (including the United States) under recognised UK international data transfer safeguards, such as the UK Extension to the EU-US Data Privacy Framework or International Data Transfer Agreements (IDTAs).

---

## 5. Data Visibility and Security
* **Access Control:** Only pre-approved email addresses listed in our authorisation table can submit entries or view plotted pins on the map.
* **Visibility to Other Authorised Users:** Please note that any user granted access to the **Check-In Map** page can view all plotted check-ins, including the associated email address, postcode, timestamp, and check-in reason.
* **Transport Security:** All data transmitted between your browser, Postcodes.io, and Google servers is encrypted using HTTPS.

---

## 6. How Long We Keep Your Data
We retain your check-in logs in our Google Sheet for **the duration of the project**, after which records are securely deleted or anonymised. Your email address remains on the authorised user list for as long as you require access to the tool.

---

## 7. Your Rights Under UK GDPR
Under UK data protection law, you have the right to:
* **Access** the personal data we hold about you.
* **Rectify** inaccurate or incomplete personal data.
* **Erase** your personal data ("right to be forgotten") where there is no compelling reason for us to continue keeping it.
* **Restrict or object** to how we process your data.

To exercise any of these rights, please contact **gdpr@rescuestation.org**.

If you are unhappy with how we have handled your personal data, you also have the right to lodge a complaint with the UK's supervisory authority, the **Information Commissioner's Office (ICO)**, via the [ICO complaints portal](https://ico.org.uk "ICO complaints portal").

