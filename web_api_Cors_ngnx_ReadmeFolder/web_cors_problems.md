# About the project
a frontend that make a call to an API: the problem of CORS
![alt text](Cors_nginx_note.png) 

# example with code 
code and chat: https://chatgpt.com/share/6a3a2fe9-f2f4-83eb-b476-7465acfc896b

* nginx on vps configured  as http client as well.

* js code is dowloaded to the browser: proxy get the final response.


#  some goog questions about  CORS, headers,  API accessibility. 
I have an website that published on my vps with nginx,  where there is a call to a totally free API like weather api or  local time, , should we still have the CORS problem ? 

Yes.  

- *  
if headers is includes "Access-Control-Allow-Origin: *" does it means it allow eavery source, which means  even my website, and threfore thewould be no CORS issue?

Yes. 

# ? Headers

 ? 1- curl -I brings the header informations right?

2- where are the headers informations defined, in the nginx configures? ,

- ? https://www.google.com has no "access-control-allow-origin: *" but  https://api.adviceslip.com/advice has it i why? 