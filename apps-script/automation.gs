function getRowObject(headers, row) {
  var obj = {};
  headers.forEach(function (header, index) {
    obj[header] = row[index];
  });
  return obj;
}

function sendAutoReply(e) {
  if (!e || !e.namedValues) {
    console.log("No event object. Must be triggered by form submit.");
    return;
  }

  var emailArray = e.namedValues["Email id"];
  var nameArray = e.namedValues["Name"];

  if (!emailArray || emailArray.length === 0) {
    console.log("Email missing in form response.");
    return;
  }

  var email = emailArray[0];
  var name = nameArray && nameArray.length > 0 ? nameArray[0] : "there";

  var subject = "Thanks for contacting us";
  var message =
    "Hi " + name + ",\n\n" +
    "Thanks for reaching out. We’ve received your enquiry and will get back to you shortly.\n\n" +
    "– QuantumBay";

  MailApp.sendEmail(email, subject, message);
}

function followUpLeads() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var now = new Date();

  var statusCol = headers.indexOf("Status") + 1;
  var followUpCol = headers.indexOf("Last_Follow_Up") + 1;
  var processedCol = headers.indexOf("Processed") + 1;

  for (var i = 1; i < data.length; i++) {
    var row = getRowObject(headers, data[i]);

    if (!row["Email id"]) continue;
    if (!row["Timestamp"]) continue;
    if (row["Processed"] === "Yes") continue;
    if (row["Status"] !== "New") continue;

    var submittedAt = new Date(row["Timestamp"]);
    var hoursPassed = (now - submittedAt) / (1000 * 60 * 60);

    if (hoursPassed >= 0) {
      MailApp.sendEmail(
        row["Email id"],
        "Just following up",
        "Hi,\n\nJust checking in regarding your enquiry. Let us know if you need more details.\n\n– QuantumBay"
      );

      sheet.getRange(i + 1, statusCol).setValue("Followed-Up");
      sheet.getRange(i + 1, followUpCol).setValue(new Date());
      sheet.getRange(i + 1, processedCol).setValue("Yes");
    }
  }
}

