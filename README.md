# LoggerFrontEnd
Front End to Google backend, which allows authenticated users to log timestamp, email address, location and uk postcode
All code provided by Google Gemini and my dogs, Ruby and Hobbes (actually, they are rubbish at typing, and only really provided inspirational input)
This is a UI for a Google Sheet and AppScript. Users of the app MUST have their own personal google accounts. This is used for Authorisation. (see AllowedUsers, below)
The sheet has 3 tabs: log, reasons and AllowedUsers
## Sheet and Tabs
### log Tab
The log tab contains all the data uploaded by this web application, one log event per row.
Columns are:
Timestamp - a time-date. Eg: 12/22/2026 17:42:48
Latitude - floating point number	
Longitude	- floating point number
Postcode	- the result of a postcode.io lookup of latlon to UK postcode
Email - the identity of the logging user

### reason Tab
The reason tab has a single 'reason' column. 
This is for you to play with. Each reason that you add is then available to somebody using the app.

### AllowedUsers Tab
The AllowedUsers Tab has a single 'Email' column.
This is a whitelist. Only the email addresses that you list in the column will be able to use the app.
Note also, that the email addresses must be google addresses. This is simply a consequence of the method of authentication. 

The AppScript code presents a simple API, which takes one post request, having an 'Action' which gives context to data passed up with it, and its response data.
The AppScript code is in this repo as Code.gs, for completeness.


