function doPost(e) {
  try {
    // ডাটা রিসিভ করা
    var data = JSON.parse(e.postData.contents);
    
    // শুধু 'sendEmail' রিকোয়েস্ট একসেপ্ট করবে
    if (data.action == "sendEmail") {
      
      var recipient = data.to;
      var subject = data.subject;
      var body = data.body;
      
      // ইমেইল পাঠানো হচ্ছে
      GmailApp.sendEmail(recipient, subject, "", {
        htmlBody: body,
        name: "App Support" // ইমেইলে যেই নাম দেখাবে
      });
      
      return ContentService.createTextOutput(JSON.stringify({
        "status": "success", 
        "message": "Email sent"
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    return ContentService.createTextOutput(JSON.stringify({
      "status": "error", 
      "message": "Wrong Action"
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      "status": "error", 
      "message": error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput("GAS is Active! Use Python to send data.");
}
