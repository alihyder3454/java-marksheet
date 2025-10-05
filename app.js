
// Student info
  let username = prompt("Enter Student Name:");
  let fname = prompt("Enter Father Name:");
  let roll = prompt("Enter Roll No:");
  let reg = prompt("Enter Register No:");
  let caste = prompt("Enter Caste:");
  let studentClass = prompt("Enter Class (9, 10, 11, or 12):");

  // Subjects
  let eng = +prompt("Enter English Marks (0-100):");
  let urdu = +prompt("Enter Urdu Marks (0-100):");
  let math = +prompt("Enter Math Marks (0-100):");
  let phy = +prompt("Enter Physics Marks (0-100):");
  let chem = +prompt("Enter Chemistry Marks (0-100):");
  let bio = +prompt("Enter Biology Marks (0-100):");

  let total = 600;
  let obtained = eng + urdu + math + phy + chem + bio;
  let percent = (obtained / total) * 100;
  let grade, status;

  if(percent >= 90){ grade = "A+"; status = "Pass"; }
  else if(percent >= 80){ grade = "A"; status = "Pass"; }
  else if(percent >= 70){ grade = "B"; status = "Pass"; }
  else if(percent >= 60){ grade = "C"; status = "Pass"; }
  else if(percent >= 50){ grade = "D"; status = "Pass"; }
  else { grade = "Fail"; status = "Fail"; }

  // Fill data in HTML
  document.getElementById("name").innerText = username;
  document.getElementById("fname").innerText = fname;
  document.getElementById("roll").innerText = roll;
  document.getElementById("reg").innerText = reg;
  document.getElementById("caste").innerText = caste;
  document.getElementById("class").innerText = studentClass;

  document.getElementById("eng").innerText = eng;
  document.getElementById("urdu").innerText = urdu;
  document.getElementById("math").innerText = math;
  document.getElementById("phy").innerText = phy;
  document.getElementById("chem").innerText = chem;
  document.getElementById("bio").innerText = bio;

  document.getElementById("total").innerText = total;
  document.getElementById("obtained").innerText = obtained;
  document.getElementById("percent").innerText = percent.toFixed(2);
  document.getElementById("grade").innerText = grade;
  document.getElementById("status").innerText = status;